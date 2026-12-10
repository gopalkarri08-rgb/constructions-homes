import LegalPage from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "What Constructions.homes collects, why, who processes it, how long it is kept, and your privacy rights, including under US state privacy laws.",
  path: "/privacy",
});

const operator = LEGAL.entity ? `${LEGAL.operator} (operated by ${LEGAL.entity})` : LEGAL.operator;

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      effective="December 10, 2026"
      intro={`This policy explains what personal information ${operator} ("we", "us") collects through constructions.homes and its features (the "Service"), why, who helps us process it, how long we keep it, and the choices and rights you have. We do not sell your personal information, we do not share it for targeted advertising, and we do not use advertising cookies.`}
      sections={[
        {
          heading: "1. Information you give us",
          list: [
            "Account: your name, email address, optional location, password (stored only as a secure hash by our authentication provider) or your Google sign-in details (name, email, profile image).",
            "Your house and project: details you enter, such as city, state, ZIP code, type of project, foundation, size, year built, budget, move-in date and builder details.",
            "Your records: checklist ticks, notes, payments to your builder, lien waivers, change orders, selections, schedule dates, inspections, and the site photos, bids and contracts you upload. Photos and documents can contain information about other people, such as names, signatures or faces. Please only upload what your project needs.",
            "Messages: what you send us through the Contact page or by email, and problem reports.",
            "Checklist download: the email address you enter to download the free contract checklist PDF. We use it to send a short series of about five follow-up emails with building tips and our plans, and you can unsubscribe from any of them or ask us to remove your email at any time.",
            "Payments: plan, amount, date and payment status. Card and bank details are collected by our payment provider, Dodo Payments, and never reach our servers.",
          ],
        },
        {
          heading: "2. Information collected automatically",
          list: [
            "Technical data needed to run and secure the Service: IP address, browser and device type, pages requested, timestamps and error logs, kept by our hosting provider.",
            "Information we look up from your ZIP code, such as county, climate zone and hazard ratings from public datasets.",
            "Usage counts for AI features (for example, how many photo reviews you used), so we can apply plan limits.",
            "Cookies and similar storage that are strictly necessary: a sign-in session cookie, a cookie that remembers if you chose to add your house later, and browser storage that keeps your progress on free checklists and lets stages you opened load offline.",
            "Our own site statistics: when you visit, we record the page, the site or campaign that sent you (for example a utm tag or a partner's referral code), your country from your IP address, and whether you use a phone or a computer. To count visits and see which pages lead to sign-ups and payments, we set three first-party cookies on our own domain: a random visitor ID (ch_vid, 1 year), where your first visit came from (ch_src, 90 days), and a partner or discount code from a link you followed (ch_ref, ch_code, up to 60 days). These are never shared with advertisers or used to track you on other sites, and we use no third-party analytics or advertising scripts. If your browser sends Global Privacy Control or Do Not Track, we count your page views without a visitor ID.",
          ],
        },
        {
          heading: "3. How we use it",
          list: [
            "To provide the Service: create your account, tailor stages and checks to your house, save your records, and produce AI answers and reviews you ask for.",
            "To take payment, give access, apply refund rules and prevent fraud and abuse.",
            "To send account emails (confirmations, password resets, receipts) and, if you leave it on, a weekly reminder you can turn off at any time.",
            "To answer your messages and fix problems.",
            "To secure the Service, enforce our Terms, and meet legal obligations.",
            "To improve the guide using aggregate information, such as how many people use a stage. We do not use your photos or documents to train AI models.",
          ],
        },
        {
          heading: "4. AI processing",
          paragraphs: [
            "When you use an AI feature, the content needed for that request (your question, the relevant photo or document, and project details such as state and climate zone) is sent to our AI provider to produce the answer. We use providers' business API services, under terms that do not allow them to use this content to train their models, and that limit how long they keep it. AI output is stored in your account so you can see it again.",
          ],
        },
        {
          heading: "5. Who we share it with",
          paragraphs: [
            "We share personal information only with service providers who process it for us under contract, and only as needed:",
          ],
          list: [
            "Supabase: database, file storage and sign-in (data stored in the United States).",
            "Vercel: website hosting and server logs.",
            "Resend: sending our emails.",
            "Dodo Payments: checkout and payment processing, as merchant of record.",
            "Google: only if you choose Google sign-in.",
            "AI providers (such as Anthropic, OpenAI or Google): to answer questions and review uploads you send.",
          ],
        },
        {
          heading: "6. Other disclosures",
          list: [
            "If you create a share link to your handover report, anyone with that link can see that report until you turn the link off.",
            "If you send your builder a punch list link, anyone with that link can see your punch list (items, notes and photos, plus your project name and city) and mark items fixed, until you turn the link off. It does not show the rest of your project.",
            "If you came to us through a partner's referral link (for example a lender, realtor or inspector), we record that partner's code on your account so we can credit them. We do not share your project details with the partner.",
            "If the law requires it, such as a valid subpoena or court order, or to protect the rights, safety or property of you, us or others.",
            "If our business is sold, merged or reorganized, to the new owner, who must keep this policy's promises or tell you first.",
            "With your direction or consent.",
          ],
        },
        {
          heading: "7. How long we keep it",
          list: [
            "Account and project data: while your account is open. When you delete your account, we delete it and your uploads immediately from the live service, and they leave our providers' backups within about 30 days.",
            "Payment records: up to 7 years where tax and accounting rules require, held by us and our payment provider.",
            "Server logs: typically up to 30 days.",
            "Messages to us: up to 3 years, then deleted.",
          ],
        },
        {
          heading: "8. Security",
          paragraphs: [
            "We use encryption in transit (HTTPS), database rules that keep each account's records private to that account, private file storage, signed payment notifications and limited staff access. No system is perfectly secure. If a breach affects your personal information, we will notify you and authorities as the law requires.",
          ],
        },
        {
          heading: "9. Your choices and rights",
          paragraphs: [
            "Everyone, wherever they live, can do the following, most of it directly in the Service:",
          ],
          list: [
            "See and download your information: your records are shown in your account, and you can ask us for a copy.",
            "Correct it: edit your house and records in your account, or ask us.",
            "Delete it: delete your account from the Account page, or ask us.",
            "Stop weekly emails: turn them off in your account or use the link in any email.",
          ],
        },
        {
          heading: "10. US state privacy rights",
          paragraphs: [
            "Residents of California, Colorado, Connecticut, Delaware, Iowa, Montana, Nebraska, New Hampshire, New Jersey, Oregon, Texas, Utah, Virginia and other states with privacy laws may have the right to know what personal information we collect, use and disclose; to access and get a portable copy of it; to correct it; to delete it; and to opt out of the sale of personal information, targeted advertising and profiling that produces legal or similarly significant effects. We do not sell or share personal information, do not do targeted advertising and do not do that kind of profiling. We do not knowingly process sensitive personal information except as needed to provide the Service you ask for.",
            "To use your rights, send a request through the Contact page (choose \"Privacy request\") from the email on your account. We will verify your identity by confirming that email, and respond within 45 days, or tell you if we need more time as the law allows. You may use an authorized agent, who must give us your signed permission. If we decline your request, you may appeal by replying to our answer, and we will respond within the time your state's law sets; if you are not satisfied, you may contact your state attorney general. We will not discriminate against you for using these rights. We honor Global Privacy Control signals, although we do not sell or share data in any case.",
            "California notice at collection: the categories above are identifiers (name, email, IP address), customer records, commercial information (plans bought), internet activity (technical logs), approximate location (city, state, ZIP), audio-visual information (photos you upload) and inferences (such as your climate zone). We collect them for the purposes in section 3, keep them as in section 7, and disclose them only to the service providers in section 5. California's \"Shine the Light\" law also lets you ask about disclosures for direct marketing; we make none.",
          ],
        },
        {
          heading: "11. Children",
          paragraphs: [
            "The Service is for adults aged 18 or older and is not directed at children. We do not knowingly collect information from anyone under 18. If you believe a child has given us information, contact us and we will delete it.",
          ],
        },
        {
          heading: "12. Where data is processed",
          paragraphs: [
            "The Service is run from outside the United States, and your information is stored with our providers in the United States. Our providers and we may also access or process it in other countries where they or we operate. Wherever it is processed, we protect it as this policy describes. If you are outside the US, you agree to this transfer by using the Service.",
          ],
        },
        {
          heading: "13. Changes to this policy",
          paragraphs: [
            "We will post any update here with a new effective date. For material changes we will tell you by email or in the Service before they take effect, and ask for your agreement where the law requires it.",
          ],
        },
      ]}
    />
  );
}
