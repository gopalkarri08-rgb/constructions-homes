import { NextResponse } from "next/server";
import { hasPaidAccess } from "@/lib/access";
import { projectContext, stateContext } from "@/lib/assist/context";
import { assist, assistConfigured } from "@/lib/assist/provider";
import { checkAiLimit, recordAiUsage } from "@/lib/assist/usage";
import { getProject } from "@/lib/project";
import { formatUsd } from "@/lib/project-options";
import { getViewer } from "@/lib/session";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export const maxDuration = 180;

const BUCKET = "bids";
const TYPES = new Set(["application/pdf", "image/jpeg", "image/png", "image/webp"]);

const PROMPT = `Review this construction contract for a new house or major renovation. The files are the contract and any attachments (specifications, allowance schedule, payment schedule).

Write the review in Markdown with these sections:
## Summary
Contract type (fixed price, cost-plus, cost-plus with a cap, unclear), price, start and completion dates, and the three most important things to fix before signing.
## Payment schedule
List every payment as written. Compare each with the typical share of construction cost for that stage (permits, design and site fees about 8%, foundation about 11%, framing about 17%, dry-in about 8%, mechanical rough-ins about 19%, insulation and drywall about 5%, interior finishes about 19%, exterior finishes and final steps about 12%, other about 2%; NAHB 2024). Flag a deposit over about 10%, payments due by date instead of by completed work, and payments that run ahead of the work. Say whether retainage (5–10% held to the end) is included.
## Allowances
Each allowance with its amount. Flag ones that look low for the house size and budget level, and say that overages are paid by the owner.
## Missing or weak terms
Check for each and say Present, Weak, or Missing, quoting the clause when present:
- Plans and specifications named and attached
- Change-order process (written, priced, signed before work) and markup on changes
- Lien waivers from the builder, subcontractors and suppliers with each payment
- Builder's license number, general liability insurance, workers' compensation
- Who obtains permits and pays fees; required inspections before payments
- Schedule, delay terms and any penalty or incentive
- Definition of substantial completion, final walkthrough and punch list
- Warranty: workmanship (often 1 year), systems (often 2 years), structural (often 10 years)
- Dispute resolution, termination, and what happens to deposits
- Site cleanup, utilities, and who carries builder's risk insurance
## Red flags
Anything one-sided or unusual: large deposits, cash payments, "time and materials" with no cap, the builder can change products without approval, vague words like "standard" or "builder grade" without a model, owner responsible for code issues.
## Questions to ask the builder
Specific questions, numbered.

Rules: quote amounts and clauses exactly. If a page is unreadable, say so. Do not give legal advice or say the contract is safe to sign. End with one line: have a construction attorney licensed in your state review the contract before you sign.`;

const COMPARE_PROMPT = `These files are a REVISED version of a construction contract. An earlier review of the previous version is below.

Write in Markdown with these sections:
## What changed
The changes you can see compared with what the earlier review describes: price, payment schedule, allowances, dates, and clauses. Quote amounts and clauses exactly.
## Fixed since last time
Each issue the earlier review raised that this version fixes, and how.
## Still open
Each earlier issue that is still there, weakened, or only partly fixed.
## New problems
Anything new that is one-sided, missing or risky.
## Questions to ask the builder
Numbered, specific.

Rules: you only have the earlier review, not the earlier files, so say "not mentioned in the earlier review" where you cannot tell. Do not give legal advice or say the contract is safe to sign. End with one line: have a construction attorney licensed in your state review the contract before you sign.`;

export async function POST(request) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Accounts are not connected yet." }, { status: 503 });
  const viewer = await getViewer();
  if (!viewer.user) return NextResponse.json({ error: "Log in first." }, { status: 401 });
  if (!hasPaidAccess(viewer.memberships)) {
    return NextResponse.json({ error: "Contract review comes with a paid plan." }, { status: 403 });
  }
  if (!assistConfigured()) return NextResponse.json({ error: "AI is not switched on yet." }, { status: 503 });

  const body = await request.json().catch(() => ({}));
  const title = String(body.title || "").trim().slice(0, 120) || "Contract review";
  const files = Array.isArray(body.files) ? body.files.slice(0, 3) : [];
  const prefix = `${viewer.user.id}/`;
  if (files.length < 1) return NextResponse.json({ error: "Add the contract first." }, { status: 400 });
  if (files.some((file) => typeof file?.path !== "string" || !file.path.startsWith(prefix) || !TYPES.has(file.type))) {
    return NextResponse.json({ error: "One of the files is not valid." }, { status: 400 });
  }

  const limit = await checkAiLimit(viewer.user.id, "contract_review");
  if (!limit.ok) return NextResponse.json({ error: limit.message }, { status: 429 });

  const supabase = await createClient();
  // Optional: this is a revised contract; compare it with an earlier review of the same user.
  let earlier = null;
  if (body.compareWith) {
    if (!/^[0-9a-f-]{36}$/.test(String(body.compareWith))) return NextResponse.json({ error: "Choose an earlier review." }, { status: 400 });
    const { data } = await supabase.from("contract_reviews").select("id, title, created_at, result, status").eq("id", body.compareWith).eq("user_id", viewer.user.id).maybeSingle();
    if (!data || data.status !== "done") return NextResponse.json({ error: "That earlier review is not available." }, { status: 400 });
    earlier = data;
  }
  const { data: row, error } = await supabase
    .from("contract_reviews")
    .insert({ user_id: viewer.user.id, title, files: files.map(({ path, name, type }) => ({ path, name, type })), compared_with: earlier?.id ?? null })
    .select("id")
    .single();
  if (error) return NextResponse.json({ error: "Could not start the review." }, { status: 503 });

  const attachments = [];
  for (const file of files) {
    const { data: blob, error: downloadError } = await supabase.storage.from(BUCKET).download(file.path);
    if (downloadError || !blob) {
      await supabase.from("contract_reviews").update({ status: "error", result: "A file could not be opened." }).eq("id", row.id);
      return NextResponse.json({ error: "A file could not be opened. Upload it again." }, { status: 503 });
    }
    attachments.push({
      base64: Buffer.from(await blob.arrayBuffer()).toString("base64"),
      mediaType: file.type,
      name: file.name,
    });
  }

  const { project } = await getProject(viewer.user.id);
  const result = await assist({
    language: viewer.profile?.language,
    kind: "contract_review",
    context: [
      projectContext(project) || "The homeowner has not entered house details.",
      project?.budget_usd ? `Budget entered by the owner: ${formatUsd(project.budget_usd)}.` : "",
      await stateContext(project?.state),
    ]
      .filter(Boolean)
      .join("\n\n"),
    message: `${earlier ? COMPARE_PROMPT : PROMPT}\n\nFiles in order: ${files.map((file, index) => `File ${index + 1}: ${file.name}`).join("; ")}.${
      earlier ? `\n\nEarlier review (${new Date(earlier.created_at).toDateString()}, "${earlier.title}"):\n${String(earlier.result || "").slice(0, 12000)}` : ""
    }`,
    files: attachments,
  });

  if (!result.reply) {
    await supabase.from("contract_reviews").update({ status: "error", result: result.error }).eq("id", row.id);
    return NextResponse.json({ error: result.error || "The review did not finish." }, { status: 503 });
  }
  await recordAiUsage(viewer.user.id, "contract_review", result.model);
  await supabase.from("contract_reviews").update({ status: "done", result: result.reply }).eq("id", row.id);
  return NextResponse.json({ ok: true, id: row.id });
}

export async function DELETE(request) {
  const id = new URL(request.url).searchParams.get("id");
  const viewer = await getViewer();
  if (!viewer.user) return NextResponse.json({ error: "Log in first." }, { status: 401 });
  const supabase = await createClient();
  const { data: row } = await supabase
    .from("contract_reviews")
    .select("id, files")
    .eq("id", id)
    .eq("user_id", viewer.user.id)
    .maybeSingle();
  if (!row) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const paths = (row.files || []).map((file) => file.path).filter(Boolean);
  if (paths.length) await supabase.storage.from(BUCKET).remove(paths);
  await supabase.from("contract_reviews").delete().eq("id", row.id);
  return NextResponse.json({ ok: true });
}
