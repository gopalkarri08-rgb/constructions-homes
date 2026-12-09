import LegalPage from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ title: "Terms of Service", description: "The terms for using Constructions.homes.", path: "/terms" });

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={`These terms cover your use of ${LEGAL.operator} (the "service"). By creating an account or buying a plan you agree to them.`}
      sections={[
        {
          heading: "What the service is",
          paragraphs: [
            "An educational guide for homeowners building or renovating a house in the United States: stage checklists, code-based numbers, record keeping, and AI reviews of photos, questions and bids.",
            "We do not build houses, inspect them, design them, or act as your contractor, engineer, architect, inspector or lawyer.",
          ],
        },
        {
          heading: "Not professional advice",
          paragraphs: [
            "Content and AI answers are general guidance. Building codes, amendments and site conditions vary by location. Your approved plans, your engineer, your building department and licensed professionals decide what is required for your house. Do not rely on the service, including AI photo reviews, to approve work, release payments or decide safety questions. Stop and get a licensed professional for anything structural, electrical, gas or otherwise hazardous.",
          ],
        },
        {
          heading: "Your account",
          list: [
            "You must be at least 18 and give accurate details.",
            "Keep your login private. You are responsible for activity on your account.",
            "You may delete your account and data at any time from your Account page, or by sending us a message from the Contact page.",
          ],
        },
        {
          heading: "Plans and payment",
          paragraphs: [
            "Paid plans give access for the period described at purchase. Current plans are one-time payments and do not renew. Monthly plans bought before December 2026 renew until cancelled. Prices are in US dollars. AI features have fair-use daily and monthly limits shown in your account. Plans have a 7-day money-back guarantee with conditions (no more than 2 AI reviews used and, for All stages, checks ticked in no more than 2 stages); see the Refund Policy for the full terms.",
          ],
        },
        {
          heading: "Your content",
          paragraphs: [
            "You keep ownership of the photos, documents and notes you upload. You give us permission to store and process them to run the service, including sending them to our AI provider to produce reviews. Do not upload anything you do not have the right to share, or personal information about other people beyond what the build requires.",
          ],
        },
        {
          heading: "Acceptable use",
          list: [
            "No scraping, reselling or copying the guide content in bulk.",
            "No attempts to break, overload or get around the limits of the service.",
            "No unlawful, harassing or infringing content.",
          ],
        },
        {
          heading: "Limits of liability",
          paragraphs: [
            "The service is provided \"as is\". To the extent the law allows, we are not liable for construction defects, delays, costs, injuries or losses arising from building work, from decisions made using the service, or from AI output. Our total liability for any claim is limited to the amount you paid us in the 12 months before the claim.",
          ],
        },
        {
          heading: "Changes and ending",
          paragraphs: [
            "We may update the service and these terms; material changes will be announced on the site or by email. We may suspend accounts that break these terms. You may stop using the service at any time.",
            ...(LEGAL.governingLaw ? [`These terms are governed by the laws of ${LEGAL.governingLaw}.`] : []),
          ],
        },
      ]}
    />
  );
}
