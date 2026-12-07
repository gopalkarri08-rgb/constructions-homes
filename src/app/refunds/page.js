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
          heading: `${PLANS.full_pass.name} ($${PLANS.full_pass.price}) and ${PLANS.stage.name} ($${PLANS.stage.price} per stage)`,
          paragraphs: [
            "Ask within 14 days of purchase for a full refund. After 14 days these one-time purchases are not refundable, but your access continues for the full period you bought.",
          ],
        },
        {
          heading: `${PLANS.monthly.name} ($${PLANS.monthly.price} per month)`,
          paragraphs: [
            "Cancel any time from your account; you keep access until the end of the month you paid for and are not charged again. If you were charged for a renewal you did not mean to keep, ask within 7 days and we refund that month.",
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
