import Link from "next/link";
import DisclaimerNote from "@/components/DisclaimerNote";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";
import { requireCurrentTerms } from "@/lib/terms-gate";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ArrowRight, CalendarDays, Camera, CheckCircle2, ClipboardCheck, ClipboardList, FileSignature, ScrollText, FileText, Home, ListChecks, Lock, Palette, Receipt, Scale, ShieldCheck, Wallet } from "lucide-react";
import Container from "@/components/Container";
import HouseSummary from "@/components/HouseSummary";
import { Badge, btnPrimary, card, Eyebrow } from "@/components/ui";
import { stageFor } from "@/content";
import { describeRegionCost, NATIONAL, regionCost } from "@/content/costs";
import { publicStages } from "@/data/stages-public";
import { hasPaidAccess, membershipCoversStage, planName } from "@/lib/access";
import { checkKey } from "@/lib/check-key";
import { aiUsageSummary } from "@/lib/assist/usage";
import { getAllProgressData, progressFor } from "@/lib/checks";
import { pageMeta } from "@/lib/meta";
import { formatMoney, formatWhen, PLANS, quote, REFUND_SHORT } from "@/lib/plans";
import { getProject } from "@/lib/project";
import { getViewer } from "@/lib/session";
import { projectStages, workProfile } from "@/lib/build-profile";
import StageToggle from "@/components/member/StageToggle";
import ProjectOverview from "@/components/member/ProjectOverview";
import { changeOrderTotals, getChangeOrders, getDraws, getInspections, getSchedule, getSelections, selectionTotals } from "@/lib/records";
import { warrantyDates } from "@/lib/email/warranty";
import { createClient } from "@/lib/supabase/server";

export const metadata = pageMeta({
  title: "My project",
  description: "Your house, your progress through each stage, and what to check next.",
  path: "/dashboard",
});

function MiniBar({ done, total }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-panel" aria-hidden>
      <div className="h-full rounded-full bg-[#15803d]" style={{ width: `${pct}%` }} />
    </div>
  );
}

export default async function DashboardPage({ searchParams }) {
  const viewer = await getViewer();
  if (!viewer.configured) {
    return (
      <Container className="py-16">
        <h1 className="font-display text-3xl font-bold text-cream">My build</h1>
        <p className="mt-4 max-w-lg text-cream-dim">Accounts are not connected yet. Add the Supabase keys to open this page.</p>
      </Container>
    );
  }
  if (!viewer.user) redirect("/login?next=/dashboard");
  requireCurrentTerms(viewer, "/dashboard");

  const params = await searchParams;
  const [{ ready, project }, data] = await Promise.all([getProject(viewer.user.id), getAllProgressData(viewer.user.id)]);
  const skippedHouse = params.later === "1" || (await cookies()).get("skip_house")?.value === "1";
  if (ready && !project && !skippedHouse) redirect("/project");

  const paid = hasPaidAccess(viewer.memberships);
  const usage = paid ? await aiUsageSummary(viewer.user.id) : null;
  let stateRules = null;
  if (project?.state) {
    const supabase = await createClient();
    const { data: rules } = await supabase
      .from("state_rules")
      .select("state, residential_code, energy_code, climate_zones, notes, source_url")
      .eq("state", project.state)
      .maybeSingle();
    stateRules = rules;
  }
  const activePlan = (viewer.memberships ?? []).find((m) => m.status === "active" || m.status === "cancelled");

  const work = workProfile(project);
  const inProject = Object.fromEntries(projectStages(project).map((entry) => [entry.slug, entry]));
  const stages = publicStages.map((stage) => {
    const included = project ? inProject[stage.slug].included : true;
    const open = membershipCoversStage(viewer.memberships, stage.slug);
    const tree = stageFor(stage.slug, project);
    const keys = data.checks.get(stage.slug) ?? new Set();
    const skipped = data.skips.get(stage.slug) ?? new Set();
    const progress = progressFor(tree.subStages, keys, skipped);
    let nextItem = null;
    if (open) {
      for (const step of tree.subStages) {
        if (step.optional && skipped.has(step.slug)) continue;
        const item = step.items.find((entry) => !keys.has(checkKey(step.slug, entry.slug)));
        if (item) {
          nextItem = item;
          break;
        }
      }
    }
    return { ...stage, included, open, progress, nextItem, complete: progress.total > 0 && progress.done === progress.total };
  });

  const yours = stages.filter((stage) => stage.included);
  const left = stages.filter((stage) => !stage.included);
  const current =
    yours.find((stage) => stage.slug === project?.current_stage_slug && stage.open) ??
    yours.find((stage) => stage.open && !stage.complete) ??
    yours.find((stage) => stage.open) ??
    yours[0] ??
    stages[0];
  const pageLabel = work.build === "new" ? "My build" : "My project";
  // What All stages costs this member now (less any single stages they have open).
  const fitPass = "full_pass";
  const fitQuote = quote(fitPass, viewer.memberships);
  const openStages = (viewer.memberships ?? []).filter((m) => m.plan === "stage" && membershipCoversStage([m], m.stage_slug)).length;

  // One view of the whole project: progress, money, what is due and what needs attention.
  let overview = null;
  if (paid && project) {
    const [draws, changeRows, selectionRows, schedule, inspections] = await Promise.all([
      getDraws(viewer.user.id),
      getChangeOrders(viewer.user.id),
      getSelections(viewer.user.id),
      getSchedule(viewer.user.id),
      getInspections(viewer.user.id),
    ]);
    const today = new Date().toISOString().slice(0, 10);
    const DAY = 86_400_000;
    const days = (a, b) => Math.round((Date.parse(`${a}T12:00:00Z`) - Date.parse(`${b}T12:00:00Z`)) / DAY);
    const titleOf = Object.fromEntries(publicStages.map((s) => [s.slug, s.title]));
    const progressOf = Object.fromEntries(stages.map((s) => [s.slug, s.progress]));
    const attention = [];
    const upcoming = [];
    const usdShort = (v) => `$${Math.round(Number(v || 0)).toLocaleString("en-US")}`;

    let paidSum = 0;
    let toPay = 0;
    let nextDraw = null;
    for (const draw of draws) {
      if (draw.status === "paid") {
        paidSum += Number(draw.amount_usd || 0);
        if ((draw.waiver_status ?? "none") === "none") attention.push({ text: `“${draw.label}” was paid with no lien waiver. Ask for one.`, href: "/payments" });
      } else {
        toPay += Number(draw.amount_usd || 0);
        if (!nextDraw) nextDraw = draw;
      }
    }
    if (nextDraw) {
      const p = nextDraw.stage_slug ? progressOf[nextDraw.stage_slug] : null;
      const start = nextDraw.stage_slug ? schedule[nextDraw.stage_slug]?.planned_end : null;
      upcoming.push({ date: start, text: `Payment: ${nextDraw.label} (${usdShort(nextDraw.amount_usd)})`, href: "/payments" });
      if (p && p.done < p.total && nextDraw.status !== "on_hold") {
        attention.push({ text: `Before paying “${nextDraw.label}”: ${p.total - p.done} checks in ${titleOf[nextDraw.stage_slug]} are still open.`, href: `/stage/${nextDraw.stage_slug}` });
      }
    }

    const changes = changeOrderTotals(changeRows);
    const proposedCount = changeRows.filter((row) => row.status === "proposed").length;
    if (proposedCount) attention.push({ text: `${proposedCount} change order${proposedCount > 1 ? "s" : ""} waiting for your answer.`, href: "/changes" });
    const sel = selectionTotals(selectionRows);
    for (const row of selectionRows) {
      if (row.status !== "to_choose") continue;
      const due = row.due_on || (row.stage_slug ? schedule[row.stage_slug]?.planned_start : null);
      if (due && due < today) attention.push({ text: `Choose ${row.item.toLowerCase()}: the decide-by date has passed.`, href: "/selections" });
      else if (due) upcoming.push({ date: due, text: `Decide: ${row.item}`, href: "/selections" });
    }

    for (const row of inspections) {
      if (row.result === "failed" || row.result === "partial") attention.push({ text: `${row.name} ${row.result === "failed" ? "failed" : "partly passed"}. Get the list of fixes and a re-inspection date.`, href: "/inspections" });
      if (row.result === "scheduled" && row.scheduled_on && row.scheduled_on >= today) upcoming.push({ date: row.scheduled_on, text: `Inspection: ${row.name}`, href: "/inspections" });
    }

    let behindDays = null;
    for (const stage of yours) {
      const r = schedule[stage.slug];
      if (!r?.planned_start) continue;
      behindDays = Math.max(behindDays ?? 0, 0);
      if (r.actual_end && r.planned_end) behindDays = Math.max(behindDays, days(r.actual_end, r.planned_end));
      else if (r.actual_start && r.planned_end && today > r.planned_end) {
        behindDays = Math.max(behindDays, days(today, r.planned_end));
        attention.push({ text: `${stage.title} is ${days(today, r.planned_end)} days past its planned finish. Ask the builder for an updated schedule.`, href: "/schedule" });
      } else if (!r.actual_start && today > r.planned_start) {
        behindDays = Math.max(behindDays, days(today, r.planned_start));
      } else if (!r.actual_start && r.planned_start >= today) {
        upcoming.push({ date: r.planned_start, text: `${stage.title} starts`, href: "/schedule" });
      }
    }

    const builderDone = Object.values(project.builder_check || {}).filter((v) => v === true).length;
    const checksDone = yours.reduce((sum, s) => sum + s.progress.done, 0);
    const checksTotal = yours.reduce((sum, s) => sum + s.progress.total, 0);
    if (!checksDone && builderDone < 7 && !work.production) {
      attention.push({ text: `Builder check: ${builderDone} of 7 done. Finish it before you sign.`, href: "/contract" });
    }
    const warranty = warrantyDates(project.move_in_date);
    if (warranty && warranty.walkthrough >= today) upcoming.push({ date: warranty.walkthrough, text: "11-month warranty walkthrough", href: "/warranty" });

    upcoming.sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));
    overview = {
      checksDone,
      checksTotal,
      budget: Number(project.budget_usd) || 0,
      paid: paidSum,
      toPay,
      changes,
      overage: sel.over,
      attention,
      upcoming,
      behindDays,
    };
  }

  const name = viewer.profile?.name?.split(" ")[0];

  return (
    <>
      <section className="border-b border-line bg-ink-soft">
        <Container className="py-8 sm:py-10">
          <Eyebrow>{pageLabel}</Eyebrow>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-cream sm:text-4xl">
            {name ? `Welcome back, ${name}.` : "Welcome back."}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-cream-dim">
            {paid && activePlan ? (
              <Badge tone="accent">
                {planName(activePlan.plan)}
                {activePlan.expires_at ? ` · until ${formatWhen(activePlan.expires_at)}` : ""}
              </Badge>
            ) : (
              <>
                <Badge>Free account</Badge>
                <span>Framing is open.</span>
                <Link href="/checkout?plan=stage" className="font-semibold text-gold">
                  One stage {formatMoney(PLANS.stage.price)}
                </Link>
                <Link href={`/checkout?plan=${fitPass}`} className="font-semibold text-gold">
                  All stages {formatMoney(PLANS[fitPass].price)}
                </Link>
              </>
            )}
          </div>
          {paid && openStages && fitQuote.ok ? (
            <p className="mt-4 rounded-lg border border-gold/40 bg-panel px-4 py-3 text-sm text-cream">
              You have {openStages === 1 ? "one stage" : `${openStages} stages`} open. When you reach the next one,{" "}
              <Link href="/checkout?plan=stage" className="font-semibold text-gold">buy it for {formatMoney(PLANS.stage.price)}</Link>, or{" "}
              <Link href={`/checkout?plan=${fitPass}`} className="font-semibold text-gold">
                open every stage for {formatMoney(fitQuote.amount)}
              </Link>{" "}
              (the stages you have come off the price).
            </p>
          ) : null}
          {!project ? (
            <p className="mt-4 rounded-lg border border-gold/40 bg-panel px-4 py-3 text-sm text-cream">
              Add your house when you are ready and the stages, checks and budget tips follow your project.{" "}
              <Link href="/project" className="font-semibold text-gold">Add your house</Link>
            </p>
          ) : null}
          {params.paid ? (
            <p className="mt-4 rounded-lg border border-[#15803d]/30 bg-[#15803d]/5 px-4 py-3 text-sm text-cream">
              {paid
                ? "Payment confirmed. Your access is on."
                : "Payment received. Access turns on within a minute; refresh this page if it has not."}
            </p>
          ) : null}
        </Container>
      </section>

      {overview ? (
        <Container className="pt-8 lg:pt-10">
          <ProjectOverview data={overview} />
        </Container>
      ) : null}
      <Container className="grid gap-8 py-8 lg:grid-cols-[1fr_20rem] lg:py-10">
        <div className="min-w-0 space-y-8">
          {/* You are here */}
          <section className={`${card} overflow-hidden`}>
            <div className="border-b border-line bg-panel/50 px-6 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-cream-dim">You are here</p>
            </div>
            <div className="p-6">
              <p className="text-sm font-semibold text-gold">Stage {current.id}</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-cream">{current.title}</h2>
              {current.open ? (
                <>
                  <div className="mt-4 flex items-center gap-3">
                    <MiniBar done={current.progress.done} total={current.progress.total} />
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-cream">
                      {current.progress.done}/{current.progress.total} checks
                    </span>
                  </div>
                  {current.nextItem ? (
                    <p className="mt-4 text-sm text-cream-dim">
                      Next check: <span className="font-medium text-cream">{current.nextItem.title}</span>
                    </p>
                  ) : null}
                  <Link
                    href={current.nextItem ? `/stage/${current.slug}#item-${current.nextItem.slug}` : `/stage/${current.slug}`}
                    className={`${btnPrimary} mt-5`}
                  >
                    {current.progress.done ? "Continue" : "Start this stage"}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </>
              ) : (
                <>
                  <p className="mt-2 text-sm text-cream-dim">This stage is not in your plan yet.</p>
                  <Link href={`/stage/${current.slug}`} className={`${btnPrimary} mt-5`}>
                    See what it covers <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </>
              )}
            </div>
          </section>

          {/* All stages */}
          <section>
            <h2 className="font-display text-xl font-bold text-cream">{left.length ? "Your stages" : "All stages"}</h2>
            {left.length ? (
              <p className="mt-1 text-sm text-cream-dim">
                {yours.length} of 8 stages are in your project. Open a stage and choose &ldquo;Not in my project&rdquo; to hide it, or add one back below.
              </p>
            ) : null}
            <ol className={`${card} mt-4 divide-y divide-line`}>

              {yours.map((stage) => (
                <li key={stage.slug}>
                  <Link href={`/stage/${stage.slug}`} className="flex items-center gap-4 p-4 hover:bg-panel/40">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold tabular-nums ${
                        stage.complete ? "bg-[#15803d] text-white" : stage.open ? "bg-cream text-white" : "bg-panel text-cream-dim"
                      }`}
                    >
                      {stage.complete ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : stage.id}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block font-semibold ${stage.open ? "text-cream" : "text-cream-dim"}`}>{stage.title}</span>
                      {stage.open ? (
                        <span className="mt-1.5 flex items-center gap-3">
                          <MiniBar done={stage.progress.done} total={stage.progress.total} />
                          <span className="shrink-0 text-xs tabular-nums text-cream-dim">
                            {stage.progress.done}/{stage.progress.total}
                          </span>
                        </span>
                      ) : (
                        <span className="text-sm text-cream-dim">Overview free</span>
                      )}
                    </span>
                    {stage.open ? (
                      stage.free && !paid ? <Badge tone="free">Free</Badge> : null
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-cream-dim">
                        <Lock className="h-3.5 w-3.5" aria-hidden /> Locked
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ol>
            {left.length ? (
              <details className="mt-4 rounded-xl border border-line bg-ink-soft">
                <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-cream">
                  Not in your project ({left.length}): {left.map((stage) => stage.title).join(", ")}
                </summary>
                <ul className="divide-y divide-line border-t border-line">
                  {left.map((stage) => (
                    <li key={stage.slug} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                      <Link href={`/stage/${stage.slug}`} className="text-sm text-cream-dim hover:text-cream">
                        {stage.id}. {stage.title}
                      </Link>
                      <StageToggle slug={stage.slug} included={false} />
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
          </section>
        </div>

        <aside className="space-y-6">
          <HouseSummary project={project} />
          {project?.state ? (() => {
            const region = regionCost(project.state);
            const size = Number(project.home_size_sqft) || 0;
            const budget = Number(project.budget_usd) || 0;
            const perSqft = size && budget ? Math.round(budget / size) : null;
            if (work.build === "renovation") {
              return (
                <div className={`${card} p-5`}>
                  <p className="font-display text-lg font-bold text-cream">Budget check</p>
                  <dl className="mt-3 space-y-2 text-sm">
                    <div>
                      <dt className="text-xs text-cream-dim">Your budget</dt>
                      <dd className="text-cream">{budget ? `$${budget.toLocaleString("en-US")}` : <Link href="/project" className="font-semibold text-gold">Add your budget</Link>}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-cream-dim">Keep a contingency</dt>
                      <dd className="text-cream">
                        {budget
                          ? `Many owners set aside 10 to 20 percent for what is found inside the walls: about $${Math.round(budget * 0.1).toLocaleString("en-US")} to $${Math.round(budget * 0.2).toLocaleString("en-US")}.`
                          : "Many owners set aside 10 to 20 percent for what is found inside the walls."}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-cream-dim">Fair price</dt>
                      <dd className="text-cream">Renovation costs depend on the scope too much for a fair average. Compare 2 or 3 bids on the same written scope.</dd>
                    </div>
                  </dl>
                  <Link href="/bids" className="mt-3 inline-block text-sm font-semibold text-gold">Compare bids</Link>
                </div>
              );
            }
            if (work.production) {
              return (
                <div className={`${card} p-5`}>
                  <p className="font-display text-lg font-bold text-cream">Budget check</p>
                  <dl className="mt-3 space-y-2 text-sm">
                    <div>
                      <dt className="text-xs text-cream-dim">Your price</dt>
                      <dd className="text-cream">{budget ? `$${budget.toLocaleString("en-US")}` : <Link href="/project" className="font-semibold text-gold">Add your price</Link>}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-cream-dim">Upgrades</dt>
                      <dd className="text-cream">Design-center upgrades are added to the base price. List each one with its price on the Selections page so the total is never a surprise.</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-cream-dim">Completion date</dt>
                      <dd className="text-cream">Ask the builder for the estimated completion date in writing, and what happens if it slips.</dd>
                    </div>
                  </dl>
                  <Link href="/selections" className="mt-3 inline-block text-sm font-semibold text-gold">Track upgrades</Link>
                </div>
              );
            }
            const isAddition = work.build === "addition";
            return (
              <div className={`${card} p-5`}>
                <p className="font-display text-lg font-bold text-cream">Budget check</p>
                <dl className="mt-3 space-y-2 text-sm">
                  <div>
                    <dt className="text-xs text-cream-dim">New custom homes in the {region.division} region</dt>
                    <dd className="text-cream">{describeRegionCost(region)} per sq ft, not counting the land</dd>
                  </div>
                  {perSqft ? (
                    <div>
                      <dt className="text-xs text-cream-dim">Your budget</dt>
                      <dd className="text-cream">
                        ${perSqft.toLocaleString("en-US")} per sq ft
                        {isAddition && project?.addition_type === "garage"
                          ? ". A garage conversion reuses the walls, roof and slab, so it often costs less per foot than a new house. Compare 2 or 3 bids on the same written scope."
                          : isAddition
                          ? perSqft < region.value
                            ? ". That is below what a new house costs per foot here; additions usually cost more, because of the work to join and match the house. Check what the bids leave out."
                            : ". Additions usually cost more per foot than a new house, because of the work to join and match the existing one, so this is in a normal range."
                          : perSqft < region.value * 0.85
                            ? ". That is well below the regional median: check what the bids leave out."
                            : perSqft > region.value * 1.5
                              ? ". Comfortably above the median, if the budget is for the build only."
                              : ". Close to the regional median."}
                      </dd>
                    </div>
                  ) : (
                    <div>
                      <dt className="text-xs text-cream-dim">Your budget</dt>
                      <dd className="text-cream">
                        <Link href="/project" className="font-semibold text-gold">Add the size and budget</Link> to compare.
                      </dd>
                    </div>
                  )}
                  {isAddition ? (
                    <div>
                      <dt className="text-xs text-cream-dim">Keep a contingency</dt>
                      <dd className="text-cream">Opening the existing house can uncover extra work. Many owners hold back 10 to 20 percent.</dd>
                    </div>
                  ) : (
                    <div>
                      <dt className="text-xs text-cream-dim">Typical time</dt>
                      <dd className="text-cream">About {NATIONAL.customMonths} months from permit to move-in for a custom home</dd>
                    </div>
                  )}
                </dl>
                <p className="mt-3 text-xs leading-5 text-cream-dim">
                  Medians for contractor-built new homes started in 2024 (NAHB analysis of Census data). Half cost more, half less.{" "}
                  <Link href="/payments" className="font-semibold text-gold">See a typical payment schedule</Link>
                </p>
              </div>
            );
          })() : null}
          {stateRules ? (
            <div className={`${card} p-5`}>
              <p className="font-display text-lg font-bold text-cream">Building in {stateRules.state}</p>
              <dl className="mt-3 space-y-2 text-sm">
                {project?.county_name ? (
                  <>
                    <div>
                      <dt className="text-xs text-cream-dim">Your county</dt>
                      <dd className="text-cream">{project.county_name}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-cream-dim">Climate zone</dt>
                      <dd className="text-cream">Zone {project.climate_zone} (from your ZIP)</dd>
                    </div>
                    {project.radon_zone ? (
                      <div>
                        <dt className="text-xs text-cream-dim">Radon</dt>
                        <dd className="text-cream">
                          EPA zone {project.radon_zone}:{" "}
                          {project.radon_zone === 1 ? (work.existing ? "highest risk. Test the house; a radon fan system can be added while walls are open." : project.foundation_type === "crawlspace" ? "highest risk. Ask for a radon pipe under the crawlspace ground cover." : "highest risk. Ask for a radon pipe under the slab.") : project.radon_zone === 2 ? "moderate risk. Test after move-in." : "lower risk. A test after move-in is still cheap."}
                        </dd>
                      </div>
                    ) : null}
                    {project.seismic_sdc ? (
                      <div>
                        <dt className="text-xs text-cream-dim">Earthquake</dt>
                        <dd className="text-cream">
                          Design category {project.seismic_sdc}
                          {/^[DE]/.test(project.seismic_sdc) ? ": extra hold-downs and straps are required." : ": no special earthquake hardware."}
                        </dd>
                      </div>
                    ) : null}
                    {project.wildfire_risk >= 4 ? (
                      <div>
                        <dt className="text-xs text-cream-dim">Wildfire</dt>
                        <dd className="text-cream">FEMA rates your county&apos;s wildfire risk as {project.wildfire_risk === 5 ? "very high" : "relatively high"}.</dd>
                      </div>
                    ) : null}
                  </>
                ) : (
                  <div>
                    <dt className="text-xs text-cream-dim">Climate zones</dt>
                    <dd className="text-cream">
                      {stateRules.climate_zones}.{" "}
                      <Link href="/project" className="font-semibold text-gold">Add your ZIP</Link> to get yours.
                    </dd>
                  </div>
                )}
                {stateRules.residential_code ? (
                  <div>
                    <dt className="text-xs text-cream-dim">Building code</dt>
                    <dd className="text-cream">{stateRules.residential_code}</dd>
                  </div>
                ) : null}
                {stateRules.energy_code ? (
                  <div>
                    <dt className="text-xs text-cream-dim">Energy code</dt>
                    <dd className="text-cream">{stateRules.energy_code}</dd>
                  </div>
                ) : null}
                {project?.zip ? (
                  <div>
                    <dt className="text-xs text-cream-dim">Flood zone</dt>
                    <dd className="text-cream">
                      Depends on the exact lot.{" "}
                      <a href={`https://msc.fema.gov/portal/search?AddressQuery=${encodeURIComponent(project.zip)}`} target="_blank" rel="noreferrer" className="font-semibold text-gold">
                        Check it on FEMA&apos;s flood map
                      </a>
                    </dd>
                  </div>
                ) : null}
                {stateRules.notes ? (
                  <div>
                    <dt className="text-xs text-cream-dim">{work.build === "renovation" ? "Watch for (mostly for new building)" : "Watch for"}</dt>
                    <dd className="text-cream">{stateRules.notes}</dd>
                  </div>
                ) : null}
              </dl>
              <p className="mt-3 text-xs leading-5 text-cream-dim">
                Your city or county decides which code applies. Confirm with your local building department.{" "}
                {stateRules.source_url ? (
                  <a href={stateRules.source_url} target="_blank" rel="noreferrer" className="font-semibold text-gold">State energy code status</a>
                ) : null}{" "}
                <Link href={`/build-in/${stateRules.state.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="font-semibold text-gold">
                  More on building in {stateRules.state}
                </Link>
              </p>
            </div>
          ) : null}
          <div className={`${card} p-5`}>
            <p className="font-display text-lg font-bold text-cream">Your records</p>
            <ul className="mt-3 divide-y divide-line">
              {[
                ...(work.production ? [] : [{ href: "/bids", icon: Scale, label: "Compare bids", text: "Upload 2–3 quotes, see the differences" }]),
                work.production
                  ? { href: "/contract", icon: ScrollText, label: "Purchase agreement and builder check", text: "License, warranty, and an AI read of the agreement" }
                  : { href: "/contract", icon: ScrollText, label: "Contract and builder check", text: "License, insurance, and an AI read of the contract" },
                { href: "/schedule", icon: CalendarDays, label: "Schedule", text: "Planned vs actual dates, late flags" },
                { href: "/selections", icon: Palette, label: "Selections", text: "Finishes to choose, allowance vs actual" },
                { href: "/changes", icon: Receipt, label: work.production ? "Upgrades and changes" : "Change orders", text: "Running total against your budget" },
                { href: "/diary", icon: Camera, label: "Photo diary", text: "Site photos with AI review" },
                { href: "/payments", icon: Wallet, label: "Payments", text: work.production ? "Deposits, upgrade payments and closing" : "Draws tied to each stage" },
                { href: "/inspections", icon: ClipboardCheck, label: "Inspections", text: "Dates and results" },
                { href: "/walkthrough", icon: ListChecks, label: "Walkthrough lists", text: "Pre-drywall and final, on your phone" },
                { href: "/punch-list", icon: ClipboardList, label: "Punch list", text: "Send your builder one link to fix and confirm" },
                { href: "/lien-waivers", icon: FileSignature, label: "Lien waivers", text: `Rules and forms${project?.state ? ` in ${project.state}` : " by state"}`, free: true },
                { href: "/report", icon: FileText, label: "Handover report", text: "One PDF, or a link to share" },
                { href: "/warranty", icon: ShieldCheck, label: "Warranty walkthrough", text: "11-month checklist and reminder", free: true },
              ].map((entry) => {
                const Icon = entry.icon;
                return (
                  <li key={entry.href}>
                    <Link href={entry.href} className="flex items-center gap-3 py-3 hover:text-gold">
                      <Icon className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-cream">{entry.label}</span>
                        <span className="block text-xs text-cream-dim">{entry.text}</span>
                      </span>
                      {paid || entry.free ? null : <Lock className="h-3.5 w-3.5 text-cream-dim" aria-hidden />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          {!paid ? (
            <div className={`${card} p-5`}>
              <p className="font-display text-lg font-bold text-cream">Open the full checklists</p>
              <p className="mt-2 text-sm leading-6 text-cream">
                <span className="font-semibold">One stage, {formatMoney(PLANS.stage.price)}</span> for {PLANS.stage.cadence}: the stage you are in now.
              </p>
              <p className="mt-1 text-sm leading-6 text-cream">
                <span className="font-semibold">All stages, {formatMoney(PLANS[fitPass].price)}</span> for {PLANS[fitPass].cadence}: everything, start to handover.
              </p>
              <p className="mt-2 text-xs leading-5 text-cream-dim">One-time payments. {REFUND_SHORT} (conditions apply).</p>
              <Link href={`/checkout?plan=${fitPass}`} className={`${btnPrimary} mt-4 w-full`}>Get All stages</Link>
              <Link href="/checkout?plan=stage" className="mt-2 block text-center text-sm font-semibold text-gold">Or buy one stage</Link>
            </div>
          ) : null}
          {usage ? (
            <div className={`${card} p-5`}>
              <p className="font-display text-lg font-bold text-cream">AI included in your plan</p>
              <ul className="mt-3 space-y-3">
                {usage.map((row) => (
                  <li key={row.kind}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="capitalize text-cream">{row.label}</span>
                      <span className="tabular-nums text-cream-dim">{row.used} of {row.month}</span>
                    </div>
                    <MiniBar done={Math.min(row.used, row.month)} total={row.month} />
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-5 text-cream-dim">Counted from the day your plan started. Daily caps: 30 photo reviews, 60 questions, 5 second opinions, 3 bid comparisons, 3 contract reviews.</p>
            </div>
          ) : null}
          <div className={`${card} p-5`}>
            <p className="flex items-center gap-2 font-semibold text-cream">
              <Home className="h-4 w-4 text-gold" aria-hidden /> How to use this
            </p>
            <ol className="mt-3 space-y-2 text-sm leading-6 text-cream-dim">
              <li>1. Open the stage your builder is working on.</li>
              <li>2. Walk the site, tick each check and add a photo for review.</li>
              <li>{work.production ? "3. Before the pre-drywall and final walkthroughs, list the open items and bring your inspector." : "3. Before paying a draw, check Payments for open items."}</li>
              <li className="pt-1 text-xs">Tip: add this site to your phone&apos;s home screen (Share → Add to Home Screen on iPhone, menu → Install app on Android). Stages you have opened still load with weak signal.</li>
            </ol>
            <DisclaimerNote text={EDUCATIONAL_DISCLAIMER} className="mt-4" />
          </div>
        </aside>
      </Container>
    </>
  );
}
