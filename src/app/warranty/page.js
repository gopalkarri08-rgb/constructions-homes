import Link from "next/link";
import Container from "@/components/Container";
import MoveInForm from "@/components/member/MoveInForm";
import PrintButton from "@/components/PrintButton";
import { btnSecondary, Eyebrow } from "@/components/ui";
import { WARRANTY_CHECKLIST } from "@/content/warranty";
import { warrantyDates } from "@/lib/email/warranty";
import { requireMember } from "@/lib/member-page";
import { pageMeta } from "@/lib/meta";
import { getProject } from "@/lib/project";

export const metadata = pageMeta({
  title: "Warranty walkthrough",
  description: "Before your one-year builder warranty ends, walk the house with this checklist and send the builder one written list.",
  path: "/warranty",
});

function nice(iso) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export default async function WarrantyPage() {
  const { viewer, ready } = await requireMember("/warranty");
  const { project } = ready ? await getProject(viewer.user.id) : { project: null };
  const dates = warrantyDates(project?.move_in_date);
  const today = new Date().toISOString().slice(0, 10);

  return (
    <Container className="py-10 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>After you move in</Eyebrow>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">Warranty walkthrough</h1>
          <p className="mt-2 max-w-2xl text-cream-dim">
            Most builders cover workmanship for one year. Around month 11, walk the whole house, list every problem, and
            send the list to the builder in writing before the year ends. Small cracks and sticking doors after the
            first heating and cooling seasons are normal; fixing them is the builder&apos;s job only while the warranty
            lasts.
          </p>
        </div>
        <PrintButton className={btnSecondary} label="Print checklist" />
      </div>

      <div className="no-print mt-8 rounded-xl border border-line bg-ink-soft p-5 sm:p-6">
        {project ? (
          <>
            <MoveInForm initial={project.move_in_date || ""} />
            <p className="mt-3 text-sm text-cream-dim">We send one reminder email so you can book the walkthrough in time.</p>
          </>
        ) : (
          <p className="text-sm text-cream-dim">
            <Link href="/project" className="font-semibold text-gold">Add your house</Link> to get a reminder before the
            warranty ends.
          </p>
        )}
      </div>

      {dates ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Walkthrough (month 11)", dates.walkthrough],
            ["Workmanship, usually 1 year", dates.oneYear],
            ["Systems, usually 2 years", dates.twoYear],
            ["Structural, usually 10 years", dates.tenYear],
          ].map(([label, iso]) => (
            <div key={label} className="rounded-xl border border-line bg-ink-soft p-4">
              <p className="text-sm text-cream-dim">{label}</p>
              <p className={`mt-1 font-display text-lg font-bold ${iso < today ? "text-cream-dim line-through" : "text-cream"}`}>{nice(iso)}</p>
            </div>
          ))}
          <p className="text-xs text-cream-dim sm:col-span-2 lg:col-span-4">
            Typical terms. Your warranty document sets the real dates and how a claim must be sent (often in writing,
            by a set date).
          </p>
        </div>
      ) : null}

      <div className="mt-10 space-y-8">
        {WARRANTY_CHECKLIST.map((group) => (
          <section key={group.area} className="break-inside-avoid">
            <h2 className="font-display text-xl font-bold text-cream">{group.area}</h2>
            <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-ink-soft">
              {group.items.map((item) => (
                <li key={item} className="flex gap-3 p-4 text-sm leading-6 text-cream">
                  <span aria-hidden className="mt-1 h-4 w-4 shrink-0 rounded border border-cream-dim" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-10 rounded-xl border border-line bg-ink-soft p-5 text-sm leading-6 text-cream-dim sm:p-6">
        <p className="font-semibold text-cream">How to send the list</p>
        <p className="mt-1">
          One numbered list, with a photo of each item and the room. Send it by email or the method your warranty names,
          and keep a copy. Ask for a date for each repair. Your <Link href="/diary?view=room" className="font-semibold text-gold">photos by room</Link>{" "}
          show what is behind each wall if a repair needs it.
        </p>
      </div>
    </Container>
  );
}
