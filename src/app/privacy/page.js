import LegalPage from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ title: "Privacy Policy", description: "What Constructions.homes collects, why, and who processes it.", path: "/privacy" });

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`This explains what ${LEGAL.operator} collects, why, who helps us process it, and your choices. We do not sell your personal information.`}
      sections={[
        {
          heading: "What we collect",
          list: [
            "Account: your name, email address and login details.",
            "Your house: the details you enter, such as city, state, ZIP code, foundation, size and budget, and the county, climate zone and hazard ratings we look up from the ZIP.",
            "Your records: checklist ticks, notes, payments, inspections, change orders, site photos and bid documents you upload, and AI reviews of them.",
            "Billing: plan and payment status from our payment processor. We do not store card numbers.",
            "Technical: basic logs (such as IP address, browser and errors) needed to run and secure the service.",
          ],
        },
        {
          heading: "Why we use it",
          list: [
            "To run your account and show the checks that fit your house.",
            "To produce AI reviews of your photos, questions and bids.",
            "To send account emails and, if you leave it on, a weekly checklist email you can turn off at any time.",
            "To keep the service secure and fix problems.",
          ],
        },
        {
          heading: "Who processes it for us",
          list: [
            "Supabase: database, login and file storage.",
            "Vercel: website hosting.",
            "Anthropic: AI reviews. Photos, documents and questions you submit are sent to produce the answer.",
            "Resend: email delivery.",
            "Our payment processor, for purchases.",
            "To work out your county and hazards from a ZIP code, the ZIP or its location is sent to Zippopotam.us, the US Census Bureau geocoder and the USGS design-maps service.",
          ],
        },
        {
          heading: "Sharing",
          paragraphs: [
            "We share your information only with the processors above, when you create a share link for your report (anyone with the link can view that report until you revoke it), or when the law requires it.",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: ["We use cookies needed to keep you logged in and the app working. We do not use advertising cookies."],
        },
        {
          heading: "Keeping and deleting",
          paragraphs: [
            "We keep your data while your account is open. Ask us to delete your account and we delete your records and uploads, except what we must keep for tax or legal reasons.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            "You can see, correct, download or delete your data, and opt out of non-essential email. Residents of some states, such as California, have additional rights under state law; contact us to use them. The service is for adults aged 18 or older and is not directed at children.",
          ],
        },
      ]}
    />
  );
}
