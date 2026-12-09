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
          heading: `${REFUND.days}-day money-back guarantee`,
          paragraphs: [
            `${PLANS.full_pass.name} ($${PLANS.full_pass.price}) and ${PLANS.stage.name} ($${PLANS.stage.price}) are one-time payments. If one is not right for you, we refund it in full when all of these are true:`,
            `1. You ask within ${REFUND.days} days of paying.`,
            `2. You have used no more than ${REFUND.maxAiReviews} AI reviews (contract, bid, document or photo reviews) on what you bought.`,
            `3. For All stages: you have ticked off checks in no more than ${REFUND.maxStages} stages. (One stage covers a single stage, so this does not apply.)`,
            `These conditions are there because the guide and the AI reviews are delivered the moment you pay. They let you try it properly while stopping anyone from using the whole guide and then asking for their money back. After ${REFUND.days} days, or once any condition is no longer met, it is not refundable, but your access continues for the full period you bought.`,
            `If you moved from single stages to All stages, the amount you paid for All stages is refundable on the same conditions, counted from that payment. An extra month (${"$"}${PLANS.extension.price}) is refundable within ${REFUND.days} days if you have not used any AI reviews since buying it.`,
          ],
        },
        {
          heading: "Plans bought before December 2026",
          paragraphs: [
            `Monthly ($${PLANS.monthly.price}) plans and the earlier project passes keep their original terms. Cancel monthly any time from your account; you keep access until the end of the month you paid for.`,
          ],
        },
        {
          heading: "How to ask",
          paragraphs: [
            "Send us a message from constructions.homes/contact (choose \"Billing or refund\") using the email on your account, with the plan and date of purchase. We check the conditions above from your account and reply within two business days. Refunds go back to the original payment method, usually within 5–10 business days depending on your bank.",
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
