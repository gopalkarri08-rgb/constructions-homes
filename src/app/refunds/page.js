import LegalPage from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";
import { pageMeta } from "@/lib/meta";
import { PLANS } from "@/lib/plans";

export const metadata = pageMeta({ title: "Refund Policy", description: "Refunds and cancellations for Constructions.homes plans.", path: "/refunds" });

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refund Policy"
      intro={`We want ${LEGAL.operator} to be worth what you paid. If it is not, this is how refunds work.`}
      sections={[
        {
          heading: "14-day money-back guarantee on every pass",
          paragraphs: [
            `Every pass (${["buyer", "renovation", "addition", "full_pass"].map((id) => `${PLANS[id].name} $${PLANS[id].price}`).join(", ")}) is a one-time payment. If it is not useful, ask within 14 days of purchase and we refund it in full, no questions asked. After 14 days passes are not refundable, but your access continues for the full period you bought.`,
            `An upgrade is refundable within 14 days of the upgrade, for the amount you paid for it. An extra month (${"$"}${PLANS.extension.price}) is refundable within 14 days if you have not used any AI reviews since buying it.`,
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
            "Email us from the address on your account with the plan and date of purchase. Refunds go back to the original payment method, usually within 5–10 business days depending on your bank.",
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
