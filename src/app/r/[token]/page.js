import { notFound } from "next/navigation";
import Container from "@/components/Container";
import ReportView from "@/components/member/ReportView";
import PrintButton from "@/components/PrintButton";
import { btnSecondary, Eyebrow } from "@/components/ui";
import { projectLine } from "@/lib/project-options";
import { loadReport } from "@/lib/report-data";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Shared build report · Constructions.homes",
  robots: { index: false, follow: false },
};

/** Read-only report opened from a share link. No login needed; the token is the key. */
export default async function SharedReportPage({ params }) {
  const { token } = await params;
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(token)) notFound();
  const admin = createAdminClient();
  if (!admin) notFound();
  const { data: share } = await admin.from("report_shares").select("user_id, label, revoked").eq("token", token).maybeSingle();
  if (!share || share.revoked) notFound();
  const data = await loadReport(admin, share.user_id);
  const project = data.project;

  return (
    <Container className="py-10 sm:py-12">
      <div className="no-print mb-6 rounded-lg border border-gold/30 bg-gold/5 px-4 py-3 text-sm text-cream">
        Read-only build report shared from Constructions.homes{share.label ? ` for ${share.label}` : ""}.
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Build report</Eyebrow>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">
            {project?.name || "Custom home build"}
          </h1>
          {project ? <p className="mt-2 text-cream-dim">{projectLine(project)}</p> : null}
        </div>
        <PrintButton className={btnSecondary} label="Download PDF" />
      </div>
      <ReportView data={data} />
    </Container>
  );
}
