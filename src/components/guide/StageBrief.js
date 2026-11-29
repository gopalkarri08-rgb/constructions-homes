import { EDUCATIONAL_DISCLAIMER, WOOD_FRAME_NOTE } from "@/lib/disclaimer";

function Prose({ title, text }) {
  return (
    <section className="rounded-lg border border-line border-l-2 border-l-[#c6a36a] bg-ink-soft px-5 py-5">
      <h2 className="font-display text-2xl font-semibold text-cream">{title}</h2>
      <p className="mt-3 text-base leading-7 text-cream">{text}</p>
    </section>
  );
}

function Lines({ title, items }) {
  return (
    <section className="rounded-lg border border-line bg-ink-soft px-5 py-5">
      <h2 className="font-display text-2xl font-semibold text-cream">{title}</h2>
      <ul className="mt-3 space-y-2">
        {items.map((line) => (
          <li key={line} className="text-base leading-7 text-cream">
            {line}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function StageBrief({ brief }) {
  if (!brief) return null;

  return (
    <div className="mb-8 space-y-4">
      <p className="text-sm leading-6 text-cream-dim">{WOOD_FRAME_NOTE}</p>
      <Prose title="What happens in this stage" text={brief.happens} />
      <Lines title="Why it matters" items={brief.why} />
      <Prose title="Best practice" text={brief.best} />
      <Prose title="Minimum acceptable" text={brief.minimum} />
      <Lines title="Homeowner checklist" items={brief.checklist} />
      <Lines title="Red flags" items={brief.redFlags} />
      <Lines title="Questions to ask your builder" items={brief.questions} />
      <Lines title="Common materials and specs" items={brief.materials} />
      <Prose title="Typical duration and dependencies" text={brief.duration} />
      <Lines title="Suggested questions for the assistant" items={brief.assistantQuestions} />
      <p className="text-sm leading-6 text-cream-dim">{EDUCATIONAL_DISCLAIMER}</p>
    </div>
  );
}
