import LegalPage from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";
import { pageMeta } from "@/lib/meta";
import { PLANS, REFUND } from "@/lib/plans";

export const metadata = pageMeta({ title: "Refund Policy", description: "Refunds and cancellations for Constructions.homes plans.", path: "/refunds" });

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refund Policy"
      intro={`We want ${LEGAL.operator} to be worth what you paid. If it is not, this is how refunds work.`}
      sections={[
        {
          heading: `${REFUND.days}-day money-back guarantee on every pass`,
          paragraphs: [
            `Every pass (${["buyer", "renovation", "addition", "full_pass"].map((id) => `${PLANS[id].name} $${PLANS[id].price}`).join(", ")}) is a one-time payment. If it is not right for you, we refund it in full when all of these are true:`,
            `1. You ask within ${REFUND.days} days of paying.`,
            `2. You have used no more than ${REFUND.maxAiReviews} AI reviews (contract, bid, document or photo reviews) on that pass.`,
            `3. You have ticked off checks in no more than ${REFUND.maxStages} stages of your project.`,
            `These conditions are there because the guide and the AI reviews are delivered the moment you pay. They let you try it properly while stopping anyone from using the whole guide and then asking for their money back. After ${REFUND.days} days, or once any condition is no longer met, the pass is not refundable, but your access continues for the full period you bought.`,
            `An upgrade is refundable within ${REFUND.days} days of the upgrade, for the amount you paid for it, on the same conditions counted from the upgrade. An extra month (${"$"}${PLANS.extension.price}) is refundable within ${REFUND.days} days if you have not used any AI reviews since buying it.`,
          ],
        },
        {
          heading: "Plans bought before December 2026",
          paragraphs: [
            `Monthly ($${PLANS.monthly.price}) and single-stage ($${PLANS.stage.price}) plans keep their original terms. Cancel monthly any time from your account; you keep access until the end of the month you paid for.`,
          ],
        },
        {
          heading: "How to ask",
          paragraphs: [
            "Email us from the address on your account with the plan and date of purchase. We check the conditions above from your account and reply within two business days. Refunds go back to the original payment method, usually within 5–10 business days depending on your bank.",
          ],
        },
        {
          heading: "Problems with the service",
          paragraphs: [
            "If a feature you paid for did not work and we could not fix it, contact us and we will make it right, including a refund where appropriate, regardless of the dates above.",
          ],
        },
      ]}
    />
  );
}
