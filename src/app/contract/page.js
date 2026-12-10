import Container from "@/components/Container";
import DisclaimerNote from "@/components/DisclaimerNote";
import { CONTRACT_AI_DISCLAIMER } from "@/lib/disclaimer";
import Markdown from "@/components/Markdown";
import BidUploader from "@/components/member/BidUploader";
import BuilderCheck from "@/components/member/BuilderCheck";
import { getProject } from "@/lib/project";
import DeleteButton from "@/components/member/DeleteButton";
import Upsell from "@/components/member/Upsell";
import PrintButton from "@/components/PrintButton";
import { card, Eyebrow } from "@/components/ui";
import { requireMember } from "@/lib/member-page";
import { pageMeta } from "@/lib/meta";
import { createClient } from "@/lib/supabase/server";

export const metadata = pageMeta({
  title: "Review your contract",
  description: "Check the builder's license and insurance, then upload the contract and see missing terms, risky payments and low allowances.",
  path: "/contract",
});

function day(value) {
  return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default async function ContractPage() {
  const { viewer, paid } = await requireMember("/contract");
  const { project } = await getProject(viewer.user.id);
  let rows = [];
  if (paid) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("contract_reviews")
      .select("id, title, files, status, result, created_at, compared_with")
      .eq("user_id", viewer.user.id)
      .order("created_at", { ascending: false })
      .limit(20);
    rows = data ?? [];
  }

  return (
    <Container className="py-10 sm:py-12">
      <Eyebrow>Before you sign</Eyebrow>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Review your contract</h1>
      <p className="mt-2 max-w-2xl text-cream-dim">
        Most expensive mistakes are signed, not built. Check the builder first, then upload the contract and its
        attachments to see the payment schedule against typical stage costs, low allowances, and missing terms such as
        lien waivers, change orders and warranty.
      </p>
      <p className="mt-2 text-sm text-cream-dim">
        Still choosing a builder? <a href="/bids" className="font-semibold text-gold">Compare 2–3 bids</a> first.
      </p>
      <div className="mt-8 space-y-8">
        {!paid ? (
          <Upsell title="Find the problems before you sign" text="Upload your builder contract and get a plain-language review: payment schedule, allowances, missing terms, red flags and questions to ask. Included in every paid plan." />
        ) : (
          <>
            <BuilderCheck initial={project?.builder_check || {}} state={project?.state || ""} />
            <BidUploader
              userId={viewer.user.id}
              endpoint="/api/contract"
              minFiles={1}
              maxFiles={3}
              heading="Upload the contract"
              sub="The contract plus any specifications, allowance or payment schedule (PDF or photos), up to 3 files."
              namePlaceholder="Name this review, e.g. Smith Homes contract v2"
              fileLabel="File"
              addLabel="Add a file"
              submitLabel="Review the contract"
              workingText="Reading the contract… this can take up to two minutes."
              footer="Files are stored privately in your account. This review explains terms in plain language; it is not legal advice. Have a construction attorney in your state review the contract before you sign."
              earlier={rows
                .filter((r) => r.status === "done")
                .map((r) => ({ id: r.id, title: r.title, date: new Date(r.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" }) }))}
            />
            {rows.map((row) => (
              <article key={row.id} className={`${card} p-5 sm:p-6`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-bold text-cream">{row.title}</h2>
                    <p className="mt-1 text-xs text-cream-dim">
                      {day(row.created_at)} · {(row.files || []).map((file) => file.name).join(" · ")}
                    </p>
                    {row.compared_with ? (
                      <p className="mt-1 text-xs font-semibold text-gold">
                        Revised version, compared with “{rows.find((r) => r.id === row.compared_with)?.title || "an earlier review"}”
                      </p>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-2">
                    {row.status === "done" ? <PrintButton className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-cream-dim hover:bg-panel" label="PDF" /> : null}
                    <DeleteButton url={`/api/contract?id=${row.id}`} confirmText="Delete this review and its files?" />
                  </div>
                </div>
                {row.status === "done" ? (
                  <>
                    <Markdown text={row.result} className="mt-2" />
                    <DisclaimerNote text={CONTRACT_AI_DISCLAIMER} className="mt-4 border-t border-line pt-3" />
                  </>
                ) : row.status === "error" ? (
                  <p className="mt-3 text-sm text-[#b91c1c]">This review did not finish: {row.result || "unknown error"}. Delete it and try again.</p>
                ) : (
                  <p className="mt-3 text-sm text-cream-dim">Still reading… refresh in a minute.</p>
                )}
              </article>
            ))}
          </>
        )}
      </div>
    </Container>
  );
}
