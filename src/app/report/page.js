import Container from "@/components/Container";
import ReportView from "@/components/member/ReportView";
import ShareLinks from "@/components/member/ShareLinks";
import Upsell from "@/components/member/Upsell";
import PrintButton from "@/components/PrintButton";
import { btnPrimary, Eyebrow } from "@/components/ui";
import { requireMember } from "@/lib/member-page";
import { pageMeta } from "@/lib/meta";
import { projectLine } from "@/lib/project-options";
import { loadReport } from "@/lib/report-data";
import { createClient } from "@/lib/supabase/server";

export const metadata = pageMeta({
  title: "Handover report",
  description: "One report of your build: checks, open items, inspections, payments, change orders and photos.",
  path: "/report",
});

export default async function ReportPage() {
  const { viewer, paid } = await requireMember("/report");
  if (!paid) {
    return (
      <Container className="py-12">
        <Upsell title="Your build, in one report" text="Every check, open item, inspection, payment, change order and photo in one document to keep, share or hand over. Included in every paid plan." />
      </Container>
    );
  }
  const supabase = await createClient();
  const [data, shares] = await Promise.all([
    loadReport(supabase, viewer.user.id),
    supabase.from("report_shares").select("token, label, revoked, created_at").eq("user_id", viewer.user.id).order("created_at", { ascending: false }),
  ]);
  const project = data.project;

  return (
    <Container className="py-10 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Records</Eyebrow>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Handover report</h1>
          <p className="mt-2 text-cream-dim">
            {project ? `${project.name} · ${projectLine(project)}` : "Your build"} · Prepared{" "}
            {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </p>
        </div>
        <PrintButton className={btnPrimary} label="Download report (PDF)" />
      </div>
      <ShareLinks shares={(shares.data ?? []).filter((share) => !share.revoked)} />
      <ReportView data={data} />
    </Container>
  );
}
