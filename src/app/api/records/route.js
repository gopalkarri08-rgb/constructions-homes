import { NextResponse } from "next/server";
import { isStageSlug, publicStages } from "@/data/stages-public";
import { NON_STAGE_COST, STAGE_COST } from "@/content/costs";
import { defaultStages } from "@/lib/build-profile";
import { hasPaidAccess } from "@/lib/access";
import { getViewer } from "@/lib/session";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

const DRAW_STATUS = new Set(["planned", "paid", "on_hold"]);
const WAIVER_STATUS = new Set(["none", "conditional", "unconditional", "not_needed"]);
const CO_STATUS = new Set(["proposed", "approved", "rejected"]);
const SEL_STATUS = new Set(["to_choose", "chosen", "ordered", "installed"]);
const RESULTS = new Set(["not_scheduled", "scheduled", "passed", "failed", "partial"]);

function text(value, max) {
  const out = String(value ?? "").trim().slice(0, max);
  return out || null;
}
function date(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(value ?? "")) ? value : null;
}
function money(value) {
  if (value === "" || value === null || value === undefined) return null;
  const n = Number(String(value).replace(/[$,\s]/g, ""));
  return Number.isFinite(n) && n >= 0 && n < 1e10 ? Math.round(n * 100) / 100 : null;
}

/** Create, update and delete payment draws and inspections for the signed-in member. */
export async function POST(request) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Accounts are not connected yet." }, { status: 503 });
  const viewer = await getViewer();
  if (!viewer.user) return NextResponse.json({ error: "Log in first." }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const supabase = await createClient();
  const userId = viewer.user.id;

  // House settings that every account can change, including after a plan ends.
  if (body.kind === "move_in") {
    const { error } = await supabase
      .from("projects")
      .update({ move_in_date: date(body.move_in_date), warranty_reminder_sent_at: null })
      .eq("user_id", userId);
    return error ? NextResponse.json({ error: "Could not save." }, { status: 503 }) : NextResponse.json({ ok: true });
  }
  if (body.kind === "stage_override") {
    if (!isStageSlug(body.stage_slug)) return NextResponse.json({ error: "Unknown stage." }, { status: 400 });
    const { data: project } = await supabase.from("projects").select("stage_overrides, construction_type, scope, addition_type").eq("user_id", userId).maybeSingle();
    if (!project) return NextResponse.json({ error: "Add your house first." }, { status: 400 });
    const overrides = { ...(project.stage_overrides || {}) };
    const auto = defaultStages(project).has(body.stage_slug);
    // Store only changes from the default, so a later scope change still moves the rest.
    if (Boolean(body.included) === auto) delete overrides[body.stage_slug];
    else overrides[body.stage_slug] = Boolean(body.included);
    const { error } = await supabase.from("projects").update({ stage_overrides: overrides }).eq("user_id", userId);
    return error ? NextResponse.json({ error: "Could not save." }, { status: 503 }) : NextResponse.json({ ok: true });
  }

  if (!hasPaidAccess(viewer.memberships)) {
    return NextResponse.json({ error: "Trackers come with a paid plan." }, { status: 403 });
  }

  if (body.kind === "selection") {
    if (body.action === "delete") {
      const { error } = await supabase.from("selections").delete().eq("id", body.id).eq("user_id", userId);
      return error ? NextResponse.json({ error: "Could not delete." }, { status: 503 }) : NextResponse.json({ ok: true });
    }
    if (body.action === "template") {
      const rows = (Array.isArray(body.rows) ? body.rows : []).slice(0, 40).map((r) => ({
        user_id: userId,
        category: text(r.category, 60) || "Other",
        item: text(r.item, 120) || "Selection",
        stage_slug: isStageSlug(r.stage_slug) ? r.stage_slug : null,
        allowance_usd: money(r.allowance_usd),
        status: "to_choose",
      }));
      if (!rows.length) return NextResponse.json({ error: "Nothing to add." }, { status: 400 });
      const { error } = await supabase.from("selections").insert(rows);
      return error ? NextResponse.json({ error: "Could not save." }, { status: 503 }) : NextResponse.json({ ok: true });
    }
    const row = {
      category: text(body.category, 60) || "Other",
      item: text(body.item, 120),
      stage_slug: isStageSlug(body.stage_slug) ? body.stage_slug : null,
      allowance_usd: money(body.allowance_usd),
      actual_usd: money(body.actual_usd),
      due_on: date(body.due_on),
      status: SEL_STATUS.has(body.status) ? body.status : "to_choose",
      note: text(body.note, 500),
    };
    if (!row.item) return NextResponse.json({ error: "Name the selection." }, { status: 400 });
    const query =
      body.action === "update"
        ? supabase.from("selections").update(row).eq("id", body.id).eq("user_id", userId)
        : supabase.from("selections").insert({ ...row, user_id: userId });
    const { error } = await query;
    return error ? NextResponse.json({ error: "Could not save." }, { status: 503 }) : NextResponse.json({ ok: true });
  }

  if (body.kind === "schedule") {
    const rows = (Array.isArray(body.rows) ? body.rows : [body]).slice(0, 20).filter((r) => isStageSlug(r.stage_slug));
    if (!rows.length) return NextResponse.json({ error: "Unknown stage." }, { status: 400 });
    const clean = rows.map((r) => ({
      user_id: userId,
      stage_slug: r.stage_slug,
      planned_start: date(r.planned_start),
      planned_end: date(r.planned_end),
      actual_start: date(r.actual_start),
      actual_end: date(r.actual_end),
      updated_at: new Date().toISOString(),
    }));
    const { error } = await supabase.from("stage_schedule").upsert(clean, { onConflict: "user_id,stage_slug" });
    return error ? NextResponse.json({ error: "Could not save." }, { status: 503 }) : NextResponse.json({ ok: true });
  }

  if (body.kind === "builder_check") {
    const input = body.data && typeof body.data === "object" ? body.data : {};
    const clean = {};
    for (const [key, value] of Object.entries(input).slice(0, 20)) {
      if (typeof value === "boolean") clean[key] = value;
      else if (typeof value === "string") clean[key] = value.slice(0, 120);
    }
    const { error } = await supabase.from("projects").update({ builder_check: clean }).eq("user_id", userId);
    return error ? NextResponse.json({ error: "Could not save." }, { status: 503 }) : NextResponse.json({ ok: true });
  }

  if (body.kind === "draw_template") {
    const total = money(body.total);
    if (!total || total < 10000) return NextResponse.json({ error: "Enter the contract price first." }, { status: 400 });
    const row = (label, slug, share, note) => ({
      user_id: userId,
      label,
      stage_slug: slug,
      amount_usd: Math.round((total * share) / 100),
      status: "planned",
      note,
    });
    const rows = [
      row(`Deposit: ${NON_STAGE_COST[0].title.toLowerCase()}`, null, NON_STAGE_COST[0].share, `Typical share: ${NON_STAGE_COST[0].share}% (NAHB 2024). ${NON_STAGE_COST[0].note}`),
      ...publicStages.map((stage) =>
        row(`${stage.title} draw`, stage.slug, STAGE_COST[stage.slug].share + (stage.slug === "exterior-handover" ? NON_STAGE_COST[1].share : 0), `Typical share: ${STAGE_COST[stage.slug].share}%${stage.slug === "exterior-handover" ? ` plus ${NON_STAGE_COST[1].share}% other costs` : ""} (NAHB 2024). Change it to match your contract.`),
      ),
    ];
    const { error } = await supabase.from("draws").insert(rows);
    return error ? NextResponse.json({ error: "Could not save." }, { status: 503 }) : NextResponse.json({ ok: true });
  }

  if (body.kind === "draw") {
    if (body.action === "delete") {
      const { error } = await supabase.from("draws").delete().eq("id", body.id).eq("user_id", userId);
      return error ? NextResponse.json({ error: "Could not delete." }, { status: 503 }) : NextResponse.json({ ok: true });
    }
    const row = {
      label: text(body.label, 120),
      stage_slug: isStageSlug(body.stage_slug) ? body.stage_slug : null,
      amount_usd: money(body.amount_usd),
      status: DRAW_STATUS.has(body.status) ? body.status : "planned",
      paid_on: date(body.paid_on),
      note: text(body.note, 500),
      waiver_status: WAIVER_STATUS.has(body.waiver_status) ? body.waiver_status : "none",
      waiver_note: text(body.waiver_note, 300),
    };
    if (!row.label) return NextResponse.json({ error: "Give the payment a name." }, { status: 400 });
    const query =
      body.action === "update"
        ? supabase.from("draws").update(row).eq("id", body.id).eq("user_id", userId)
        : supabase.from("draws").insert({ ...row, user_id: userId });
    const { error } = await query;
    return error ? NextResponse.json({ error: "Could not save." }, { status: 503 }) : NextResponse.json({ ok: true });
  }

  if (body.kind === "inspection") {
    if (!isStageSlug(body.stage_slug)) return NextResponse.json({ error: "Unknown stage." }, { status: 400 });
    const row = {
      user_id: userId,
      stage_slug: body.stage_slug,
      name: text(body.name, 160) || "Inspection",
      scheduled_on: date(body.scheduled_on),
      result: RESULTS.has(body.result) ? body.result : "not_scheduled",
      note: text(body.note, 500),
      updated_at: new Date().toISOString(),
    };
    const { error } = await supabase.from("inspections").upsert(row, { onConflict: "user_id,stage_slug" });
    return error ? NextResponse.json({ error: "Could not save." }, { status: 503 }) : NextResponse.json({ ok: true });
  }

  if (body.kind === "change_order") {
    if (body.action === "delete") {
      const { error } = await supabase.from("change_orders").delete().eq("id", body.id).eq("user_id", userId);
      return error ? NextResponse.json({ error: "Could not delete." }, { status: 503 }) : NextResponse.json({ ok: true });
    }
    const row = {
      title: text(body.title, 160),
      stage_slug: isStageSlug(body.stage_slug) ? body.stage_slug : null,
      amount_usd: money(body.amount_usd) ?? 0,
      status: CO_STATUS.has(body.status) ? body.status : "proposed",
      requested_on: date(body.requested_on),
      note: text(body.note, 500),
    };
    if (!row.title) return NextResponse.json({ error: "Describe the change." }, { status: 400 });
    const query =
      body.action === "update"
        ? supabase.from("change_orders").update(row).eq("id", body.id).eq("user_id", userId)
        : supabase.from("change_orders").insert({ ...row, user_id: userId });
    const { error } = await query;
    return error ? NextResponse.json({ error: "Could not save." }, { status: 503 }) : NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown request." }, { status: 400 });
}
