import LegalPage from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";
import { pageMeta } from "@/lib/meta";
import { PLANS, REFUND } from "@/lib/plans";

export const metadata = pageMeta({
  title: "Terms of Service",
  description: "The agreement for using Constructions.homes, including what the guide is and is not, payments, limits of liability and how disputes are resolved.",
  path: "/terms",
});

const operator = LEGAL.entity ? `${LEGAL.operator} (operated by ${LEGAL.entity})` : LEGAL.operator;

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={`These Terms are a binding agreement between you and ${operator} ("we", "us"). They cover the website constructions.homes, its guides, checklists, trackers and AI features (together, the "Service"). By creating an account, buying a plan or using the Service, you agree to these Terms and to our Privacy Policy. If you do not agree, do not use the Service. Section 15 contains an arbitration agreement and a class action waiver that affect how disputes are resolved. Please read it.`}
      sections={[
        {
          heading: "1. Who can use the Service",
          list: [
            "You must be at least 18 years old and able to form a binding contract.",
            "The Service is designed for homes in the United States. Its content follows US codes and practice and may not fit anywhere else.",
            "You may not use the Service if you are barred from doing so under US sanctions or export laws.",
            "If you use the Service for a business, you confirm you have authority to bind that business, and \"you\" includes it.",
          ],
        },
        {
          heading: "2. What the Service is, and what it is not",
          paragraphs: [
            "The Service is general educational information to help homeowners understand construction, ask better questions and keep records. It is not professional advice and does not create any professional, fiduciary or advisory relationship between you and us.",
            "We are not a contractor, home inspector, engineer, architect, surveyor, attorney, accountant, lender, insurer or building official, and nothing in the Service is a substitute for one. We do not visit, inspect, test, design, approve or certify your house, your plans, your contractor or any work.",
            "Building codes, permit requirements, licensing rules, frost depths, design loads and practices differ by state, county and city and change over time. Your local building department, your plans and your licensed professionals decide what applies to your project. Where the Service and your plans, code official, engineer or licensed contractor differ, follow them.",
            "Cost figures, timelines, product examples and typical ranges are general estimates from published sources. They are not quotes, appraisals or recommendations to buy any product.",
            "Ticking a check, receiving an AI review, or seeing no warning does not mean work is correct, safe, compliant or complete. Many defects can only be found by a qualified professional on site, by testing, or not at all once work is covered.",
            "You are solely responsible for your decisions about your project, including whom you hire, what you sign, what you pay and when, and whether to accept or reject work. We strongly recommend hiring licensed professionals and an independent inspector, and having an attorney review contracts.",
          ],
        },
        {
          heading: "2A. No reliance and assumption of risk",
          paragraphs: [
            "You agree that you will not rely on the Service, its content or any AI output as the sole or main basis for any decision about safety, structure, money, contracts or legal rights, and that before acting on such a decision you will confirm it with a qualified, licensed professional or your local building department.",
            "You use the Service at your own risk. To the fullest extent permitted by law, you accept all risk of loss, damage, injury, cost, delay, defect or dispute arising from your project and from any decision you make, whether or not it was informed by the Service, and you release us from claims arising from them, subject only to the liability that cannot be limited by law described in section 13.",
            "Records you create in the Service, such as checklists, photo logs and handover reports, are your own notes. They are not inspection reports, certificates or evidence that work meets any standard, and you must not present them to anyone as if we prepared, reviewed or approved them.",
          ],
        },
        {
          heading: "3. Safety on site",
          paragraphs: [
            "Construction sites are dangerous. Nothing in the Service invites or authorizes you to enter a site, climb, open, test or alter anything. Only enter a site with the permission of the person who controls it, follow their safety rules, and use appropriate protective equipment. Never do work that requires a license or permit you do not hold. You use the Service and visit sites at your own risk.",
          ],
        },
        {
          heading: "4. AI features",
          paragraphs: [
            "Some features use artificial intelligence to answer questions and to review photos, bids and contracts you upload. AI output can be wrong, incomplete or out of date, can miss problems that are visible, and can describe problems that are not there. It is general information, not an inspection, engineering opinion or legal review. Do not rely on it alone for any decision about safety, money or legal rights. Check anything important with a qualified professional.",
            "Do not upload anything you do not have the right to share. You are responsible for the content you submit and for how you use the output. AI features have fair-use limits shown in your account, and we may change models, limits or features over time.",
          ],
        },
        {
          heading: "5. Your account",
          list: [
            "Give accurate information and keep it up to date.",
            "Keep your login private. You are responsible for all activity on your account. Tell us at once if you think it has been misused.",
            "One person per account. Do not share, sell or transfer your account or your plan.",
            "You may delete your account at any time from your Account page. Deletion is permanent and removes your records.",
          ],
        },
        {
          heading: "6. Plans and payment",
          paragraphs: [
            `Paid plans are one-time payments that give access for the period described at checkout: currently ${PLANS.stage.name} ($${PLANS.stage.price}, ${PLANS.stage.cadence}) and ${PLANS.full_pass.name} ($${PLANS.full_pass.price}, ${PLANS.full_pass.cadence}), with optional extensions. Current plans do not renew and we never charge you again without a new purchase. Monthly plans bought before December 2026 renew until cancelled as described when you bought them.`,
            "Payments are processed by our payment provider, Dodo Payments, which acts as the merchant of record and may show its name on your statement. Its terms also apply to the payment. Prices are in US dollars and include any sales tax shown at checkout. We may change prices for future purchases; a change never affects a plan you already bought.",
            `Refunds follow our Refund Policy, which is part of these Terms: a ${REFUND.days}-day money-back guarantee with the conditions stated there, and a refund where a paid feature did not work and we could not fix it. Where the law gives you more rights, those rights apply. If you dispute a charge with your bank instead of contacting us, we may suspend the account while the dispute is open.`,
          ],
        },
        {
          heading: "7. Acceptable use",
          paragraphs: ["You agree not to:"],
          list: [
            "copy, resell, republish, scrape or systematically download the guide content, checklists or AI output, or use them to build a competing product;",
            "share paid content with people who have not bought it, or bypass the paywall, limits or security;",
            "use bots, scripts or automated access except normal browser use;",
            "upload unlawful, infringing, defamatory, harassing or deceptive material, malware, or other people's personal information beyond what your project reasonably requires;",
            "use the Service to harass, threaten or defame a contractor or anyone else, or present AI output or our content as a professional opinion, inspection report or certification;",
            "probe, scan or test the Service for vulnerabilities, or interfere with its operation, other than responsible disclosure to us;",
            "use the Service in breach of any law.",
          ],
        },
        {
          heading: "8. Your content",
          paragraphs: [
            "You keep ownership of the photos, documents, notes and other content you upload. You give us a worldwide, non-exclusive, royalty-free license to host, store, copy, process and display it, and to send it to our service providers (including AI providers), only to run, secure and support the Service for you. This license ends when you delete the content or your account, except for copies kept for the limited time described in our Privacy Policy or required by law.",
            "You confirm you have the rights needed to upload your content and that it does not break any law or anyone's rights. We do not review content in advance but may remove content that breaks these Terms.",
            "If you send us ideas, corrections or feedback, we may use them without obligation to you.",
          ],
        },
        {
          heading: "9. Our content",
          paragraphs: [
            "The Service, including its text, checklists, guides, designs, software and branding, belongs to us or our licensors and is protected by copyright and other laws. While your plan is active, we give you a personal, non-transferable, revocable license to use it for your own home projects. You may print or save copies for your own project and share them with the people working on it. All other rights are reserved.",
            "Code sections and standards quoted or summarized belong to their publishers. Mentions of products, brands, manufacturers or websites are examples only, are not endorsements, and earn us no commission.",
          ],
        },
        {
          heading: "10. Third-party services",
          paragraphs: [
            "The Service links to and relies on third parties, such as government websites, cost guides, sign-in, payment, email, hosting and AI providers. We do not control them and are not responsible for their content, availability or practices. Your use of them is under their terms.",
          ],
        },
        {
          heading: "11. Changes and availability",
          paragraphs: [
            "We may update, add or remove content and features, and we may suspend the Service for maintenance or security. We aim to keep it available but do not promise uninterrupted or error-free operation. If we permanently stop offering the Service, we will give reasonable notice and refund the unused part of any plan bought in the previous 12 months, pro rata by time.",
          ],
        },
        {
          heading: "12. Disclaimer of warranties",
          paragraphs: [
            'TO THE FULLEST EXTENT PERMITTED BY LAW, THE SERVICE, ITS CONTENT AND ALL AI OUTPUT ARE PROVIDED "AS IS" AND "AS AVAILABLE", WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, NON-INFRINGEMENT AND ACCURACY. WE DO NOT WARRANT THAT THE CONTENT IS COMPLETE, CURRENT, OR CORRECT FOR YOUR LOCATION OR PROJECT, THAT USING IT WILL FIND ANY DEFECT, OR THAT THE SERVICE WILL BE UNINTERRUPTED, SECURE OR FREE OF ERRORS.',
            "Some states do not allow the exclusion of certain warranties, so some of these exclusions may not apply to you.",
          ],
        },
        {
          heading: "13. Limitation of liability",
          paragraphs: [
            "TO THE FULLEST EXTENT PERMITTED BY LAW, NEITHER WE NOR OUR OWNERS, EMPLOYEES, CONTRACTORS OR SUPPLIERS WILL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF PROFITS, PROPERTY VALUE, USE, DATA OR GOODWILL, OR FOR THE COST OF REPAIRS, DELAYS, DEFECTIVE OR INCOMPLETE WORK, CONTRACTOR NON-PERFORMANCE, CODE VIOLATIONS, PERMIT ISSUES, PERSONAL INJURY OR PROPERTY DAMAGE, ARISING FROM OR RELATED TO THE SERVICE OR YOUR PROJECT, EVEN IF WE WERE TOLD THEY WERE POSSIBLE.",
            "TO THE FULLEST EXTENT PERMITTED BY LAW, OUR TOTAL LIABILITY FOR ALL CLAIMS RELATED TO THE SERVICE IS LIMITED TO THE GREATER OF (A) THE AMOUNT YOU PAID US IN THE 12 MONTHS BEFORE THE EVENT GIVING RISE TO THE CLAIM AND (B) US $100.",
            "These limits apply to any theory of liability, including contract, tort (including negligence), strict liability and statute, and even if a remedy fails of its essential purpose. They do not limit liability that cannot be limited by law, such as for fraud or, in some states, gross negligence or willful misconduct. Some states do not allow these limits, so they may not fully apply to you.",
          ],
        },
        {
          heading: "14. Indemnity",
          paragraphs: [
            "To the extent permitted by law, you will defend, indemnify and hold us harmless from claims, losses and costs (including reasonable attorneys' fees) brought by third parties, such as a contractor, that arise from your content, your use of the Service or its output, your project, or your breach of these Terms or of law. We will tell you about the claim and may take part in the defense with our own counsel.",
          ],
        },
        {
          heading: "15. Disputes: informal resolution, arbitration and class action waiver",
          paragraphs: [
            "Talk to us first. Before starting any claim, you agree to send us a written description of the dispute and the relief you want through the Contact page, and to try in good faith to resolve it with us for 60 days. We agree to do the same before bringing a claim against you. Time limits for bringing the claim pause during these 60 days.",
            "Binding individual arbitration. If we cannot resolve it, you and we agree that any dispute, claim or controversy arising from or relating to these Terms or the Service, including whether this section applies, will be resolved by final and binding arbitration on an individual basis, not in court. The arbitration will be administered by the American Arbitration Association (AAA) under its Consumer Arbitration Rules then in effect, before one arbitrator. It will be held by video or written submissions unless the arbitrator decides an in-person hearing is needed, in which case it will be held in the county where you live. The Federal Arbitration Act governs this section. We will pay the filing, administration and arbitrator fees that the AAA Consumer Rules assign to the business, and we will not seek our attorneys' fees from you unless the arbitrator finds your claim frivolous.",
            "Exceptions. Either party may bring an individual claim in small claims court instead, if it qualifies and stays there. Either party may seek an injunction in court to stop infringement or misuse of intellectual property or unauthorized access to the Service.",
            "No class actions and no jury. YOU AND WE EACH WAIVE ANY RIGHT TO A JURY TRIAL AND TO TAKE PART IN A CLASS, COLLECTIVE, CONSOLIDATED OR REPRESENTATIVE ACTION OR ARBITRATION. The arbitrator may award relief only to the individual party and only as needed for that party's individual claim. If this class waiver is found unenforceable for a claim, that claim (and only that claim) must be decided in court, and the rest of this section still applies.",
            "Mass filings. If 25 or more similar demands are filed against us by or with the help of the same law firm or organization, they will be administered in batches of up to 50 under the AAA's mass arbitration procedures, and the time limits for them pause until each batch is assigned.",
            "Opting out. You can opt out of this arbitration agreement by sending us a message through the Contact page (choose \"Arbitration opt-out\"), from the email on your account, within 30 days of first accepting these Terms, saying you opt out of arbitration. Opting out does not affect any other part of these Terms.",
            "If any part of this section is found unenforceable, the rest remains in effect, except as stated for the class waiver above.",
          ],
        },
        {
          heading: "16. Governing law and venue",
          paragraphs: [
            `These Terms are governed by the Federal Arbitration Act and the laws of ${LEGAL.governingLaw}, without regard to conflict-of-law rules, except that nothing here takes away protections you have under the consumer protection laws of the state where you live. Any dispute not subject to arbitration and not in small claims court will be brought in the state or federal courts located in ${LEGAL.governingLaw === "the State of Delaware" ? "New Castle County, Delaware" : LEGAL.governingLaw}, and you and we consent to their jurisdiction, unless the law of your state gives you the right to sue where you live.`,
          ],
        },
        {
          heading: "17. Time limit for claims",
          paragraphs: [
            "To the extent permitted by law, any claim relating to these Terms or the Service must be started within one year after it arises, or it is permanently barred.",
          ],
        },
        {
          heading: "18. Suspension and termination",
          paragraphs: [
            "You may stop using the Service and delete your account at any time. We may suspend or close an account that breaks these Terms, misuses the Service, or creates legal risk, and where possible we will tell you why first. If we close an account without cause, we will refund the unused part of the plan, pro rata by time. Sections 2, 2A, 4, 8 to 10 and 12 to 20 survive termination.",
          ],
        },
        {
          heading: "19. Changes to these Terms",
          paragraphs: [
            "We may update these Terms. For material changes we will give notice by email or in the Service at least 14 days before they take effect, and may ask you to accept them again. Changes do not apply to disputes already notified to us. If you do not agree to a change, stop using the Service and you may ask for a pro rata refund of an unused plan bought in the previous 12 months. Continuing to use the Service after the effective date means you accept the change.",
          ],
        },
        {
          heading: "20. General",
          list: [
            "These Terms, the Disclaimer, the Privacy Policy and the Refund Policy are the entire agreement between you and us about the Service.",
            "If any part is found unenforceable, it will be limited to the minimum extent needed and the rest stays in effect.",
            "Not enforcing a part of these Terms is not a waiver of it.",
            "You may not assign these Terms without our consent. We may assign them in connection with a merger, sale or reorganization.",
            "We are not liable for delays or failures caused by events beyond our reasonable control.",
            "You agree to receive notices and agreements electronically, which satisfy any requirement that they be in writing.",
            "Headings are for convenience only. \"Including\" means \"including without limitation\".",
            "California residents: under Civil Code Section 1789.3, you may contact the Complaint Assistance Unit of the Division of Consumer Services of the California Department of Consumer Affairs at 1625 North Market Blvd., Suite N 112, Sacramento, CA 95834, or by phone at (800) 952-5210.",
          ],
        },
      ]}
    />
  );
}
