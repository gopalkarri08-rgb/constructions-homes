import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";
import { contactEmail } from "@/lib/legal";
import { pageMeta } from "@/lib/meta";
import { getViewer } from "@/lib/session";

export const metadata = pageMeta({
  title: "Contact",
  description: "Questions about your account, a payment or refund, or the guide: send us a message and we reply by email.",
  path: "/contact",
});

const TOPIC_PARAM = { refund: "Billing or refund", delete: "Delete my account", problem: "Report a problem", account: "Account", privacy: "Privacy request", arbitration: "Arbitration opt-out" };

export default async function ContactPage({ searchParams }) {
  const params = await searchParams;
  const viewer = await getViewer();
  const email = contactEmail();
  return (
    <Container className="py-14 sm:py-20">
      <div className="mx-auto max-w-xl">
        <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">Contact</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-cream">Get in touch</h1>
        <p className="mt-4 text-base leading-7 text-cream-dim">
          Questions about the guide, your account, a payment or a refund: send a message and we reply by email, usually within one business day.
          {email ? (
            <>
              {" "}Or email <a href={`mailto:${email}`} className="font-semibold text-gold">{email}</a>.
            </>
          ) : null}
        </p>
        <p className="mt-3 text-sm leading-6 text-cream-dim">
          We cannot inspect your house or give advice on a specific dispute with your builder. For that, an independent inspector or an attorney in your state is the right call.
        </p>
        <div className="mt-8 rounded-2xl border border-line bg-ink-soft p-5 sm:p-7">
          <ContactForm
            defaultEmail={viewer.user?.email || ""}
            defaultName={viewer.profile?.name || ""}
            defaultTopic={TOPIC_PARAM[params.topic] || "Question"}
          />
        </div>
      </div>
    </Container>
  );
}
