import Link from "next/link";
import DisclaimerNote from "@/components/DisclaimerNote";
import TickTitle from "@/components/guide/TickTitle";
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  HardHat,
  MessageSquare,
  Ruler,
} from "lucide-react";
import ItemTick from "@/components/guide/ItemTick";
import ProductOptions from "@/components/guide/ProductOptions";
import SkipStep from "@/components/guide/SkipStep";
import Container from "@/components/Container";
import AssistantWidget from "@/components/member/AssistantWidget";
import ItemPhotos from "@/components/member/ItemPhotos";
import { BudgetPicks, HouseFitNote, InspectionNotice, InsulationTargets } from "@/components/member/HouseFit";
import { Badge, card, Eyebrow } from "@/components/ui";
import { publicStages } from "@/data/stages-public";
import { hasPaidAccess } from "@/lib/access";
import { checkKey } from "@/lib/check-key";
import { progressFor } from "@/lib/checks";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";
import { projectLine, scopeLabels } from "@/lib/project-options";
import { projectStages, workProfile } from "@/lib/build-profile";
import StageToggle from "@/components/member/StageToggle";
import ReportProblem from "@/components/member/ReportProblem";
import { getPhotos, photosByKey } from "@/lib/records";
import { createClient } from "@/lib/supabase/server";

function Bar({ done, total }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="flex items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-panel" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-[#15803d] transition-all" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-sm font-semibold tabular-nums text-cream">{done}/{total}</span>
    </div>
  );
}

/** The measurable numbers for a check or a stage, with the source in small print. */
function Numbers({ rows, title = "The numbers", footnote = null }) {
  if (!rows?.length) return null;
  return (
    <div className="rounded-lg border border-line bg-ink-soft">
      <p className="flex items-center gap-2 border-b border-line px-4 py-2.5 text-sm font-semibold text-cream">
        <Ruler className="h-4 w-4 text-gold" aria-hidden /> {title}
      </p>
      <dl className="divide-y divide-line">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-0.5 px-4 py-2.5 sm:grid-cols-[13rem_1fr] sm:gap-4">
            <dt className="text-sm text-cream-dim">{row.label}</dt>
            <dd>
              <span className="text-sm font-semibold text-cream">{row.value}</span>
              {row.note ? <span className="mt-0.5 block text-xs text-cream-dim">{row.note}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
      {footnote ? <p className="border-t border-line px-4 py-2.5 text-xs leading-5 text-cream-dim">{footnote}</p> : null}
    </div>
  );
}

function ItemRow({ stageSlug, step, item, checked, project, photos, paid }) {
  return (
    <li id={`item-${item.slug}`} className="scroll-mt-32 flex gap-2 py-1">
      <ItemTick
        stageSlug={stageSlug}
        subStageSlug={step.slug}
        itemSlug={item.slug}
        initial={checked}
        label={`Mark "${item.title}" as checked`}
      />
      <details className="group/item min-w-0 flex-1 rounded-lg sm:open:bg-ink sm:open:ring-1 sm:open:ring-line">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-3 py-2 hover:bg-panel/60">
          <TickTitle stageSlug={stageSlug} subStageSlug={step.slug} itemSlug={item.slug} initial={checked}>
            {item.title}
          </TickTitle>
          {photos.length ? (
            <span className="inline-flex shrink-0 items-center gap-1 text-xs text-cream-dim">
              <Camera className="h-3.5 w-3.5" aria-hidden /> {photos.length}
            </span>
          ) : null}
          <ChevronRight className="h-4 w-4 shrink-0 text-cream-dim transition-transform group-open/item:rotate-90" aria-hidden />
        </summary>
        <div className="-ml-[3.25rem] space-y-5 pb-5 pl-1 pr-1 pt-1 sm:ml-0 sm:px-3">
          <p className="text-[0.95rem] leading-7 text-cream">{item.what}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-[#15803d]/25 bg-[#15803d]/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#15803d]">Best practice</p>
              <p className="mt-1.5 text-sm leading-6 text-cream">{item.best}</p>
            </div>
            <div className="rounded-lg border border-[#b45309]/25 bg-[#b45309]/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#b45309]">Minimum to accept</p>
              <p className="mt-1.5 text-sm leading-6 text-cream">{item.minimum}</p>
            </div>
          </div>
          <Numbers rows={item.numbers} />
          <div>
            <p className="text-sm font-semibold text-cream">How to check</p>
            <ul className="mt-2 space-y-1.5">
              {item.howToCheck.map((line) => (
                <li key={line} className="flex gap-2.5 text-sm leading-6 text-cream">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" aria-hidden /> {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg bg-[#b91c1c]/5 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#b91c1c]">
              <AlertTriangle className="h-4 w-4" aria-hidden /> Red flags
            </p>
            <ul className="mt-2 space-y-1.5">
              {item.redFlags.map((line) => (
                <li key={line} className="text-sm leading-6 text-cream">• {line}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-cream">
              <MessageSquare className="h-4 w-4 text-[#1d4ed8]" aria-hidden /> Ask your builder
            </p>
            <ul className="mt-2 space-y-1.5">
              {item.questions.map((line) => (
                <li key={line} className="rounded-md bg-[#1d4ed8]/5 px-3 py-2 text-sm leading-6 text-cream">“{line}”</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-line p-4">
            <ItemPhotos
              stageSlug={stageSlug}
              subStageSlug={step.slug}
              itemSlug={item.slug}
              photos={photos}
              allowed={paid}
              label="Photo review"
            />
          </div>
          <ProductOptions itemSlug={item.slug} project={project} />
          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
            <ItemTick
              stageSlug={stageSlug}
              subStageSlug={step.slug}
              itemSlug={item.slug}
              initial={checked}
              variant="button"
              label={`Mark "${item.title}" as checked`}
            />
            <ReportProblem stageSlug={stageSlug} itemSlug={item.slug} itemTitle={item.title} />
          </div>
        </div>
      </details>
    </li>
  );
}

export default async function StageWorkspace({ guide }) {
  const { preview: stage, tree, checks, skips, project, viewer } = guide;
  const brief = tree.brief;
  const progress = progressFor(tree.subStages, checks.keys, skips.slugs);
  const index = publicStages.findIndex((entry) => entry.slug === stage.slug);
  const previous = publicStages[index - 1] ?? null;
  const next = publicStages[index + 1] ?? null;
  const paid = hasPaidAccess(viewer.memberships);
  const photoMap = photosByKey(paid ? await getPhotos(viewer.user.id, { stageSlug: stage.slug }) : []);
  let stateEnergyCode = null;
  let codeNote = null;
  if (project?.state) {
    const supabase = await createClient();
    const { data } = await supabase.from("state_rules").select("energy_code, residential_code").eq("state", project.state).maybeSingle();
    stateEnergyCode = data?.energy_code ?? null;
    if (data?.residential_code) {
      codeNote = `Section numbers are from the 2021 IRC, the model code most states adopt. Code in ${project.state}: ${data.residential_code.replace(/\.$/, "")}. Section numbers often match; your building department has the final word on local changes.`;
    }
  }

  let nextItem = null;
  for (const step of tree.subStages) {
    if (step.optional && skips.slugs.has(step.slug)) continue;
    const found = step.items.find((item) => !checks.keys.has(checkKey(step.slug, item.slug)));
    if (found) {
      nextItem = { step, item: found };
      break;
    }
  }

  return (
    <>
      <section className="border-b border-line bg-ink-soft">
        <Container className="py-8 sm:py-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-cream-dim">
            <Link href="/dashboard" className="hover:text-cream">{workProfile(project).build === "new" ? "My build" : "My project"}</Link>
            <span aria-hidden>/</span>
            <span className="text-cream">Stage {stage.id}</span>
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Eyebrow>Stage {stage.id} of {publicStages.length}</Eyebrow>
            {stage.free && !paid ? <Badge tone="free">Free stage</Badge> : null}
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">{stage.title}</h1>
          {project ? <p className="mt-2 text-sm text-cream-dim">{projectLine(project)}</p> : null}
          {project ? (() => {
            const entry = projectStages(project).find((candidate) => candidate.slug === stage.slug);
            if (!entry) return null;
            return entry.included ? (
              workProfile(project).build !== "new" ? (
                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-cream-dim">
                  <span>Not part of your work?</span>
                  <StageToggle slug={stage.slug} included />
                </div>
              ) : null
            ) : (
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-line bg-panel px-4 py-3 text-sm text-cream">
                <span className="min-w-0 flex-1">
                  {entry.changed
                    ? "You took this stage out of your project, so it is hidden from your list and your progress."
                    : workProfile(project).build === "renovation"
                      ? `Your renovation covers ${scopeLabels(project.scope).join(", ").toLowerCase() || "other work"}, which does not usually need this stage, so it is hidden from your list and progress.`
                      : "This kind of addition does not usually need this stage, so it is hidden from your list and progress."}{" "}
                  Add it if your work turns out to need it.{" "}
                  <Link href="/project" className="font-semibold text-gold">Change what your project covers</Link>
                </span>
                <StageToggle slug={stage.slug} included={false} />
              </div>
            );
          })() : null}
          <p className="mt-3 text-xs leading-5 text-cream-dim">
            General information to help you ask the right questions, not an inspection or professional advice.{" "}
            <a href="/disclaimer" className="underline underline-offset-2 hover:text-cream">Disclaimer</a>
          </p>
          <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <Bar done={progress.done} total={progress.total} />
            {nextItem ? (
              <a href={`#item-${nextItem.item.slug}`} className="inline-flex items-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-sm font-semibold text-white hover:bg-gold-bright">
                Next: {nextItem.item.title} <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            ) : (
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803d]">
                <CheckCircle2 className="h-4 w-4" aria-hidden /> Every check in this stage is done
              </p>
            )}
          </div>
          {!checks.ready ? (
            <p className="mt-3 text-xs text-cream-dim">Ticks are saved on this device until your account database is connected.</p>
          ) : null}
        </Container>
      </section>

      <Container className="grid grid-cols-1 gap-8 pb-24 pt-8 lg:grid-cols-[17rem_1fr] lg:pt-10">
        {/* Step list */}
        <aside className="min-w-0 lg:sticky lg:top-20 lg:self-start">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-cream-dim">Steps</p>
          <ol className="flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0">
            <li className="shrink-0">
              <a href="#overview" className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-cream-dim hover:bg-panel hover:text-cream">
                <Circle className="h-4 w-4" aria-hidden /> Stage overview
              </a>
            </li>
            {tree.subStages.map((step, stepIndex) => {
              const sp = progress.bySub[step.slug];
              const complete = !sp.skipped && sp.done === sp.total;
              return (
                <li key={step.slug} className="shrink-0">
                  <a href={`#${step.slug}`} className="flex items-start gap-2.5 whitespace-nowrap rounded-md px-3 py-2 text-sm hover:bg-panel lg:whitespace-normal">
                    {complete ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" aria-hidden />
                    ) : (
                      <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-panel text-[0.6rem] font-bold tabular-nums text-cream-dim">{stepIndex + 1}</span>
                    )}
                    <span className={`leading-5 ${sp.skipped ? "text-cream-dim line-through" : "text-cream"}`}>{step.title}</span>
                    <span className="ml-auto pl-2 text-xs tabular-nums text-cream-dim">{sp.skipped ? "—" : `${sp.done}/${sp.total}`}</span>
                  </a>
                </li>
              );
            })}

          </ol>
        </aside>

        <div className="min-w-0 space-y-6">
          {/* Overview */}
          <section id="overview" className={`${card} scroll-mt-32 p-6`}>
            <h2 className="font-display text-xl font-bold text-cream">What this stage is for</h2>
            <p className="mt-2 text-[0.95rem] leading-7 text-cream">{brief.happens}</p>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <div className="rounded-lg border border-[#15803d]/25 bg-[#15803d]/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#15803d]">Aim for</p>
                <p className="mt-1.5 text-sm leading-6 text-cream">{brief.best}</p>
              </div>
              <div className="rounded-lg border border-[#b45309]/25 bg-[#b45309]/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#b45309]">Do not accept less than</p>
                <p className="mt-1.5 text-sm leading-6 text-cream">{brief.minimum}</p>
              </div>
            </div>
            {tree.keyNumbers?.length ? (
              <div className="mt-5">
                <Numbers rows={tree.keyNumbers} title="Key numbers for this stage" footnote={codeNote} />
                <p className="mt-2 text-xs leading-5 text-cream-dim">
                  Code minimums from the 2021 IRC and IECC, which most states build to. Your plans, engineer or local code can ask for more, never less.
                </p>
              </div>
            ) : null}
            <details className="group/more mt-4">
              <summary className="flex cursor-pointer list-none items-center gap-1 text-sm font-semibold text-gold">
                <ChevronRight className="h-4 w-4 transition-transform group-open/more:rotate-90" aria-hidden />
                Timing, inspection and materials
              </summary>
              <div className="mt-3 space-y-3 text-sm leading-6 text-cream">
                <p className="flex gap-2"><HardHat className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden /> {stage.inspection}</p>
                <p>{brief.duration}</p>
                <ul className="space-y-2">
                  {brief.materials.map((line) => (
                    <li key={line} className="text-cream-dim">• {line}</li>
                  ))}
                </ul>
              </div>
            </details>
          </section>

          <HouseFitNote tree={tree} />
          <InspectionNotice profile={tree.profile} />
          {stage.slug === "insulation-air-sealing" ? <InsulationTargets profile={tree.profile} energyCode={stateEnergyCode} /> : null}

          {/* Steps: each one folds; finished or skipped steps start folded */}
          {tree.subStages.map((step, stepIndex) => {
            const sp = progress.bySub[step.slug];
            const complete = !sp.skipped && sp.total > 0 && sp.done === sp.total;
            return (
              <details
                key={step.slug}
                id={step.slug}
                open={!complete && !sp.skipped}
                className={`group/step ${card} scroll-mt-32 ${sp.skipped ? "opacity-70" : ""}`}
              >
                <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-4 sm:p-6">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold tabular-nums text-white ${
                      complete ? "bg-[#15803d]" : "bg-cream"
                    }`}
                  >
                    {complete ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : stepIndex + 1}
                  </span>
                  <h2 className="min-w-0 flex-1 font-display text-lg font-bold text-cream sm:text-xl">
                    {step.title}
                    {step.optional ? <span className="ml-2 align-middle"><Badge>Optional</Badge></span> : null}
                  </h2>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-cream-dim">
                    {sp.skipped ? "Skipped" : `${sp.done}/${sp.total}`}
                  </span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-cream-dim transition-transform group-open/step:rotate-90" aria-hidden />
                </summary>
                <div className="px-3 pb-5 sm:px-6 sm:pb-6 sm:pl-[4.25rem]">
                  <p className="text-sm leading-6 text-cream-dim">{step.summary}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {step.timeHint ? (
                      <p className="flex items-center gap-1.5 text-xs text-cream-dim">
                        <Clock className="h-3.5 w-3.5" aria-hidden /> {step.timeHint}
                      </p>
                    ) : null}
                    {step.optional ? <SkipStep stageSlug={stage.slug} subStageSlug={step.slug} initial={sp.skipped} /> : null}
                  </div>
                  {step.why?.length ? (
                    <details className="group/why mt-3">
                      <summary className="flex cursor-pointer list-none items-center gap-1 text-sm font-medium text-gold">
                        <ChevronRight className="h-4 w-4 transition-transform group-open/why:rotate-90" aria-hidden />
                        Why this step matters
                      </summary>
                      <ul className="mt-2 space-y-1.5">
                        {step.why.map((line) => (
                          <li key={line} className="text-sm leading-6 text-cream-dim">• {line}</li>
                        ))}
                      </ul>
                    </details>
                  ) : null}
                  {sp.skipped ? null : (
                    <ul className="mt-4 divide-y divide-line border-t border-line">
                      {step.items.map((item) => (
                        <ItemRow
                          key={item.slug}
                          stageSlug={stage.slug}
                          step={step}
                          item={item}
                          checked={checks.keys.has(checkKey(step.slug, item.slug))}
                          project={project}
                          photos={photoMap.get(`${step.slug}/${item.slug}`) ?? []}
                          paid={paid}
                        />
                      ))}
                    </ul>
                  )}
                </div>
              </details>
            );
          })}

          <BudgetPicks tree={tree} project={project} />

          {/* Photos for the stage that are not tied to one check */}
          <section className={`${card} p-6`}>
            <ItemPhotos
              stageSlug={stage.slug}
              photos={photoMap.get("__stage__") ?? []}
              allowed={paid}
              label="Other photos for this stage"
            />
          </section>

          {/* Stage-level red flags and questions */}
          <section className="grid gap-4 md:grid-cols-2">
            <div className={`${card} p-6`}>
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#b91c1c]">
                <AlertTriangle className="h-5 w-5" aria-hidden /> Pause the next payment if…
              </h2>
              <ul className="mt-3 space-y-2">
                {brief.redFlags.map((line) => (
                  <li key={line} className="text-sm leading-6 text-cream">• {line}</li>
                ))}
              </ul>
            </div>
            <div className={`${card} p-6`}>
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-cream">
                <MessageSquare className="h-5 w-5 text-[#1d4ed8]" aria-hidden /> Questions for your builder
              </h2>
              <ul className="mt-3 space-y-2">
                {brief.questions.map((line) => (
                  <li key={line} className="rounded-md bg-[#1d4ed8]/5 px-3 py-2 text-sm leading-6 text-cream">“{line}”</li>
                ))}
              </ul>
            </div>
          </section>

          <DisclaimerNote text={EDUCATIONAL_DISCLAIMER} />

          <nav className="grid gap-3 sm:grid-cols-2" aria-label="Other stages">
            {previous ? (
              <Link href={`/stage/${previous.slug}`} className={`${card} flex items-center gap-3 p-4 hover:border-cream/30`}>
                <ArrowLeft className="h-4 w-4 text-gold" aria-hidden />
                <span>
                  <span className="block text-xs text-cream-dim">Previous stage</span>
                  <span className="font-semibold text-cream">{previous.title}</span>
                </span>
              </Link>
            ) : <span />}
            {next ? (
              <Link href={`/stage/${next.slug}`} className={`${card} flex items-center justify-end gap-3 p-4 text-right hover:border-cream/30`}>
                <span>
                  <span className="block text-xs text-cream-dim">Next stage</span>
                  <span className="font-semibold text-cream">{next.title}</span>
                </span>
                <ArrowRight className="h-4 w-4 text-gold" aria-hidden />
              </Link>
            ) : null}
          </nav>
        </div>
      </Container>
      <AssistantWidget stageSlug={stage.slug} stageTitle={stage.title} paid={paid} />
    </>
  );
}
