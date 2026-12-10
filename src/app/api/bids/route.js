import { NextResponse } from "next/server";
import { hasPaidAccess } from "@/lib/access";
import { projectContext, stateContext } from "@/lib/assist/context";
import { assist, assistConfigured } from "@/lib/assist/provider";
import { checkAiLimit, recordAiUsage } from "@/lib/assist/usage";
import { getProject } from "@/lib/project";
import { getViewer } from "@/lib/session";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export const maxDuration = 180;

const BUCKET = "bids";
const TYPES = new Set(["application/pdf", "image/jpeg", "image/png", "image/webp"]);

const PROMPT = `Compare these builder bids for the same house. Each file is one builder's quote (a file may have several pages).

Write the comparison in Markdown with these sections:
## At a glance
A table: Builder (name from the quote, or Bid 1/2/3) | Total price | Price per sq ft (if house size is known) | Contract type (fixed price / cost-plus / unclear) | Stated timeline.
## Line-by-line
A table by trade or stage. For a whole new house use: site work, foundation, framing, roofing, windows and doors, plumbing, electrical, HVAC, insulation, drywall, interior finishes, exterior finishes, landscaping and driveway, permits and fees, builder fee/overhead. For a renovation or addition, list only the trades that appear in the bids or that the stated scope needs (always keep permits and fees, and builder fee/overhead). Show each bid's amount, or "not listed".
## Missing or excluded
For each bid, items the others include that it leaves out or excludes. These are the main reason a bid looks cheaper.
## Allowances
Compare allowances (cabinets, countertops, flooring, lighting, plumbing fixtures, appliances, tile). Flag allowances that look low for the house and budget, and explain why.
## Terms
Deposit, payment schedule, retainage, change-order markup, warranty, insurance, who pulls permits. Note what each bid does not state.
## Red flags
Anything unusual: prices far from the others, vague wording ("as needed", "standard"), large unexplained lump sums, missing exclusions list.
## Questions to ask each builder
Specific questions, grouped by builder.

Rules: quote amounts exactly as written. If a page is unreadable or a figure is unclear, say so instead of guessing. Do not tell the homeowner which builder to choose. Remind them in one line at the end to have a construction attorney review the final contract.`;

export async function POST(request) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Accounts are not connected yet." }, { status: 503 });
  const viewer = await getViewer();
  if (!viewer.user) return NextResponse.json({ error: "Log in first." }, { status: 401 });
  if (!hasPaidAccess(viewer.memberships)) {
    return NextResponse.json({ error: "Bid comparison comes with a paid plan." }, { status: 403 });
  }
  if (!assistConfigured()) return NextResponse.json({ error: "AI is not switched on yet." }, { status: 503 });

  const body = await request.json().catch(() => ({}));
  const title = String(body.title || "").trim().slice(0, 120) || "Bid comparison";
  const files = Array.isArray(body.files) ? body.files.slice(0, 3) : [];
  const prefix = `${viewer.user.id}/`;
  if (files.length < 2) return NextResponse.json({ error: "Add at least two quotes to compare." }, { status: 400 });
  if (files.some((file) => typeof file?.path !== "string" || !file.path.startsWith(prefix) || !TYPES.has(file.type))) {
    return NextResponse.json({ error: "One of the files is not valid." }, { status: 400 });
  }

  const limit = await checkAiLimit(viewer.user.id, "bid_compare");
  if (!limit.ok) return NextResponse.json({ error: limit.message }, { status: 429 });

  const supabase = await createClient();
  const { data: row, error } = await supabase
    .from("bid_comparisons")
    .insert({ user_id: viewer.user.id, title, files: files.map(({ path, name, type }) => ({ path, name, type })) })
    .select("id")
    .single();
  if (error) return NextResponse.json({ error: "Could not start the comparison." }, { status: 503 });

  const attachments = [];
  for (const file of files) {
    const { data: blob, error: downloadError } = await supabase.storage.from(BUCKET).download(file.path);
    if (downloadError || !blob) {
      await supabase.from("bid_comparisons").update({ status: "error", result: "A file could not be opened." }).eq("id", row.id);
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
    kind: "bid_compare",
    context: [projectContext(project) || "The homeowner has not entered house details.", await stateContext(project?.state)].filter(Boolean).join("\n\n"),
    message: `${PROMPT}\n\nFiles in order: ${files.map((file, index) => `Bid ${index + 1}: ${file.name}`).join("; ")}.`,
    files: attachments,
  });

  if (!result.reply) {
    await supabase.from("bid_comparisons").update({ status: "error", result: result.error }).eq("id", row.id);
    return NextResponse.json({ error: result.error || "The comparison did not finish." }, { status: 503 });
  }
  await recordAiUsage(viewer.user.id, "bid_compare", result.model);
  await supabase.from("bid_comparisons").update({ status: "done", result: result.reply }).eq("id", row.id);
  return NextResponse.json({ ok: true, id: row.id });
}

export async function DELETE(request) {
  const id = new URL(request.url).searchParams.get("id");
  const viewer = await getViewer();
  if (!viewer.user) return NextResponse.json({ error: "Log in first." }, { status: 401 });
  const supabase = await createClient();
  const { data: row } = await supabase
    .from("bid_comparisons")
    .select("id, files")
    .eq("id", id)
    .eq("user_id", viewer.user.id)
    .maybeSingle();
  if (!row) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const paths = (row.files || []).map((file) => file.path).filter(Boolean);
  if (paths.length) await supabase.storage.from(BUCKET).remove(paths);
  await supabase.from("bid_comparisons").delete().eq("id", row.id);
  return NextResponse.json({ ok: true });
}
