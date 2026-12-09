import Container from "@/components/Container";
import DisclaimerNote from "@/components/DisclaimerNote";
import { AI_DISCLAIMER } from "@/lib/disclaimer";
import Markdown from "@/components/Markdown";
import BidUploader from "@/components/member/BidUploader";
import DeleteButton from "@/components/member/DeleteButton";
import Upsell from "@/components/member/Upsell";
import PrintButton from "@/components/PrintButton";
import { card, Eyebrow } from "@/components/ui";
import { requireMember } from "@/lib/member-page";
import { pageMeta } from "@/lib/meta";
import { createClient } from "@/lib/supabase/server";

export const metadata = pageMeta({
  title: "Compare builder bids",
  description: "Upload 2 or 3 builder quotes and see them compared line by line: missing items, low allowances and terms.",
  path: "/bids",
});

function day(value) {
  return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default async function BidsPage() {
  const { viewer, paid } = await requireMember("/bids");
  let rows = [];
  if (paid) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("bid_comparisons")
      .select("id, title, files, status, result, created_at")
      .eq("user_id", viewer.user.id)
      .order("created_at", { ascending: false })
      .limit(20);
    rows = data ?? [];
  }

  return (
    <Container className="py-10 sm:py-12">
      <Eyebrow>Before you sign</Eyebrow>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Compare builder bids</h1>
      <p className="mt-2 max-w-2xl text-cream-dim">
        A lower bid is often a smaller scope. Upload each builder&apos;s quote and see the totals, every trade side by side,
        what each one leaves out, which allowances look low, and what to ask before you sign.
      </p>
      <div className="mt-8 space-y-8">
        {!paid ? (
          <Upsell title="See what each bid leaves out" text="Upload 2–3 quotes and get a line-by-line comparison with missing items, low allowances and questions for each builder. Included in every paid plan." />
        ) : (
          <>
            <BidUploader userId={viewer.user.id} />
            {rows.map((row) => (
              <article key={row.id} className={`${card} p-5 sm:p-6`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-bold text-cream">{row.title}</h2>
                    <p className="mt-1 text-xs text-cream-dim">
                      {day(row.created_at)} · {(row.files || []).map((file) => file.name).join(" · ")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {row.status === "done" ? <PrintButton className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-cream-dim hover:bg-panel" label="PDF" /> : null}
                    <DeleteButton url={`/api/bids?id=${row.id}`} confirmText="Delete this comparison and its files?" />
                  </div>
                </div>
                {row.status === "done" ? (
                  <>
                    <Markdown text={row.result} className="mt-2" />
                    <DisclaimerNote text={AI_DISCLAIMER} className="mt-4 border-t border-line pt-3" />
                  </>
                ) : row.status === "error" ? (
                  <p className="mt-3 text-sm text-[#b91c1c]">This comparison did not finish: {row.result || "unknown error"}. Delete it and try again.</p>
                ) : (
                  <p className="mt-3 text-sm text-cream-dim">Still comparing… refresh in a minute.</p>
                )}
              </article>
            ))}
          </>
        )}
      </div>
    </Container>
  );
}
