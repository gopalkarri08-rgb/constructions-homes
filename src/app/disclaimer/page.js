import LegalPage from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Disclaimer",
  description: "Constructions.homes is general educational information, not professional advice. How to use it, its limits, and who is responsible for decisions about your project.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      intro={`Please read this before relying on anything on ${LEGAL.operator}. It is part of our Terms of Service.`}
      sections={[
        {
          heading: "General information, not professional advice",
          paragraphs: [
            "Everything on this site, including stage guides, checklists, red flags, questions, key numbers, cost ranges, schedules, product examples, guides, blog posts and AI answers and reviews, is general educational information for homeowners. It is not professional advice of any kind and is not tailored to your specific house, site, plans, contract or local rules.",
            "We are not a licensed contractor, home inspector, engineer, architect, surveyor, attorney, accountant, lender, insurer or building official. Using the site does not make us any of these for you, and does not create a professional, advisory or fiduciary relationship.",
          ],
        },
        {
          heading: "We do not inspect or approve anything",
          paragraphs: [
            "We never visit, inspect, test, measure, design, approve or certify your house, your plans, your builder or any work. A ticked checklist, a positive AI review or the absence of a warning does not mean work is correct, safe, up to code or complete. Many defects cannot be seen in a photo or on a walk-through, and some cannot be found without testing or opening finished work.",
          ],
        },
        {
          heading: "Local rules and your professionals come first",
          paragraphs: [
            "Codes, permits, frost depths, design loads, licensing and lien laws differ by state, county and city and change over time. Your approved plans, your local building department, your engineer or architect, your licensed contractor and your attorney decide what applies to your project. If anything here differs from them, follow them.",
          ],
        },
        {
          heading: "AI features",
          paragraphs: [
            "AI answers and reviews of photos, bids and contracts are produced automatically. They can be wrong, incomplete or out of date, can miss problems that are visible, and can flag problems that are not there. An AI contract read is not legal advice. Use AI output as a prompt for questions, never as a final answer.",
          ],
        },
        {
          heading: "Costs and products",
          paragraphs: [
            "Cost figures, budgets, typical ranges and timelines are estimates from published sources. They are not quotes or appraisals, and actual costs vary widely. Products, brands and websites are mentioned as examples only. We do not endorse them and earn no commission from them.",
          ],
        },
        {
          heading: "Your decisions, your responsibility",
          paragraphs: [
            "You decide whom to hire, what to sign, what to pay and when, and whether to accept or reject work, and you are responsible for those decisions and their results. Before acting on anything that affects safety, structure, money or legal rights, confirm it with a qualified, licensed professional. Only enter a construction site with permission and proper safety precautions.",
            "To the fullest extent permitted by law, we are not responsible or liable for any loss, damage, injury, cost, delay, defect, dispute or other consequence arising from your use of, or reliance on, this site or its AI features. The full limits are in sections 12 and 13 of our Terms of Service.",
          ],
        },
      ]}
    />
  );
}
