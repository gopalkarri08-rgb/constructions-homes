/**
 * Mechanics lien rules by state, written for a homeowner paying a builder in draws.
 * Summaries of the state lien statutes as cited (ezel.ai 50-state lien survey, Levelset and
 * Seyfarth 50-state charts, Bradley retainage update; checked December 2026). These are
 * simplified: deadlines depend on facts, and the statute or a local attorney has the final word.
 *
 * notice: whether subs and suppliers you never hired must warn you before or during the job.
 * deadline: how long an unpaid party has to record a lien, and to sue on it.
 * home: protections or traps specific to owner-occupied homes.
 */
export const LIEN_CHECKED = "December 2026";

export const STATE_LIEN_RULES = {
  Alabama: {
    cite: "Ala. Code § 35-11-210 et seq.",
    notice: "Alabama has no general notice that subs must send you before they start. A supplier who wants to claim the full price of its materials has to warn you in advance, and other parties who did not contract with you must notify you before they file.",
    deadline: "Your builder has six months after its last work to file a lien, most subs and suppliers have four months, and a lien has to be enforced in court within about six months after the debt comes due.",
    home: "Because the warning to you can come late, ask your builder for a list of every sub and supplier and collect a waiver from the larger ones with each draw.",
  },
  Alaska: {
    cite: "Alaska Stat. § 34.35.050 et seq.",
    notice: "Subs and suppliers may send you an optional notice of right to lien before they furnish work. It is not required, so you may never hear from them until a lien is recorded.",
    deadline: "A lien must be recorded within 120 days after the work is completed or stops. If you record a notice of completion, some claimants have only 15 days left. The lien must be enforced within six months of recording.",
    home: "The Alaska homestead exemption does not protect your house from a lien for the labor and materials that went into it.",
  },
  Arizona: {
    cite: "A.R.S. § 33-981 et seq.",
    notice: "Anyone who wants lien rights, other than wage laborers, must send you a 20-day preliminary notice. Keep every one you receive, because it is your list of who must be paid before you release money.",
    deadline: "A lien is due 120 days after the job is completed, or 60 days after you record a notice of completion. A lawsuit to enforce it must follow within six months.",
    home: "On an owner-occupied home, only someone who has a written contract directly with you can lien it, so subs and suppliers of your builder generally cannot. That protection is strong but does not cover a home you are building to rent or sell.",
  },
  Arkansas: {
    cite: "Ark. Code § 18-44-101 et seq.",
    notice: "On a home of up to four units, your builder must give you a written notice before work starts explaining that subs and suppliers can lien your property. Without it, many residential liens fail.",
    deadline: "A lien is due 120 days after the last work or materials, after giving you ten days' notice, and the lawsuit must follow within 15 months.",
    home: "If your builder never gave you the pre-work lien notice, mention it to an attorney before you pay a lien claimant.",
  },
  California: {
    cite: "Cal. Civil Code § 8000 et seq.",
    notice: "Subs and suppliers send you a 20-day preliminary notice soon after they start. Getting one is normal and not a sign of trouble, but each one is a party you should collect a waiver from.",
    deadline: "Your builder has 90 days after completion to record a lien, or 60 days if you record a notice of completion. Subs have 90 days, or 30 days after your notice. A suit must follow within 90 days of recording.",
    home: "Recording a notice of completion within 15 days of finishing shortens everyone's window, which is the simplest way to clear lien risk sooner. A 2026 change to the Prompt Payment Act caps retention on private work at 5 percent.",
  },
  Colorado: {
    cite: "C.R.S. § 38-22-101 et seq.",
    notice: "Nobody has to notify you while work is going on. A claimant must send you a notice of intent at least ten days before filing.",
    deadline: "Most claimants have four months after their last work to file, and the lawsuit must start within six months after the work ended.",
    home: "On your primary residence, paying your builder in full can be a defense against a sub's lien, but only if you can prove payment, so keep every draw record.",
  },
  Connecticut: {
    cite: "Conn. Gen. Stat. § 49-33 et seq.",
    notice: "Subs and suppliers without a written contract with you must give you notice within 90 days after they stop work.",
    deadline: "Every claimant has 90 days after it stops furnishing work to record a lien, and one year from recording to sue.",
    home: "Home improvement work in Connecticut needs a formal written contract, so insist on one for any renovation or addition.",
  },
  Delaware: {
    cite: "25 Del. C. § 2701 et seq.",
    notice: "There is no general advance notice, but you can demand a list of every sub and supplier from your builder.",
    deadline: "Your builder has 180 days after completion to file, and other claimants have 120 days after their last work.",
    home: "On a home you live in, a sub's lien is barred once you have paid your builder in full and in good faith, which makes clean payment records your best defense.",
  },
  "District of Columbia": {
    cite: "D.C. Code § 40-301.01 et seq.",
    notice: "No notice is required before work. Claimants record a notice of intent during the work or within 90 days after it ends.",
    deadline: "A lien must be recorded within 90 days after completion, and the lawsuit must follow within 180 days.",
    home: "For home improvement work, a claimant must attach a copy of the contract to its notice, and payment you have already made to the contractor counts in your favor.",
  },
  Florida: {
    cite: "Fla. Stat. ch. 713",
    notice: "Subs and suppliers send you a Notice to Owner within 45 days of starting. Florida also requires a Notice of Commencement to be recorded and posted before the first inspection.",
    deadline: "A claim of lien is due 90 days after final furnishing, and the lien lasts one year unless you record a Notice of Contest, which cuts it to 60 days.",
    home: "Before each draw, collect a waiver from every party that sent you a Notice to Owner, and get your builder's final contractor's affidavit before the last payment. Paying without them can mean paying twice under Florida law.",
  },
  Georgia: {
    cite: "O.C.G.A. § 44-14-360 et seq.",
    notice: "A preliminary notice is optional for most subs, so you may not hear from them before a lien appears.",
    deadline: "A lien must be filed within 90 days after the work is completed, and a lawsuit must follow within 365 days.",
    home: "Georgia's statutory waiver forms are strict, and a sub who signed one can still file an affidavit of nonpayment within a short window, so read each waiver for the amount and date.",
  },
  Hawaii: {
    cite: "HRS § 507-41 et seq.",
    notice: "No preliminary notice is required.",
    deadline: "A lien application goes to the circuit court within 45 days after the date of completion, which is usually set by a published notice of completion.",
    home: "Contractors must give homeowners a written disclosure of lien rights, and publishing a notice of completion starts the short 45-day clock.",
  },
  Idaho: {
    cite: "Idaho Code § 45-501 et seq.",
    notice: "There is no general notice before work, but on a residential contract over $2,000 your builder must give you a written lien disclosure first.",
    deadline: "A lien must be recorded within 90 days after the work is finished and enforced within six months.",
    home: "Contractors who are not registered with the state lose their lien rights, so check registration before you sign.",
  },
  Illinois: {
    cite: "770 ILCS 60",
    notice: "On an owner-occupied single-family home, subs must notify you within 60 days of starting, or their lien rights are limited.",
    deadline: "A lien is generally recorded within four months after completion, and suit must follow within two years.",
    home: "Your builder must give you a sworn statement listing subs and suppliers before you pay, and Illinois law treats that list as the basis for safe payment. Ask for it at every draw.",
  },
  Indiana: {
    cite: "Ind. Code § 32-28-3",
    notice: "On an owner-occupied home of one or two units, subs and suppliers must give you notice within 30 or 60 days of starting work, or they lose their lien.",
    deadline: "A notice of intent must be recorded within 90 days after the last work, and the lien is usually enforced within one year.",
    home: "Keep every notice you receive. If a sub did not send one in time on your owner-occupied home, it may have no lien at all.",
  },
  Iowa: {
    cite: "Iowa Code ch. 572",
    notice: "On residential jobs your builder posts a notice of commencement in the state's online lien registry within ten days of starting, and subs post preliminary notices there before the builder is paid in full.",
    deadline: "A lien must be posted within 90 days after the last work, and enforced within two years.",
    home: "Search the state Mechanics' Notice and Lien Registry before each draw. Anyone who has posted a preliminary notice there should give you a waiver.",
  },
  Kansas: {
    cite: "K.S.A. § 60-1101 et seq.",
    notice: "For work on an existing owner-occupied home, your contractor must give you a warning statement about lien rights.",
    deadline: "Your builder has four months after its last work to file, and subs and suppliers have three months. Suit must follow within one year.",
    home: "Kansas allows extensions of the filing deadline only for nonresidential work, so lien exposure on a house ends relatively quickly.",
  },
  Kentucky: {
    cite: "KRS ch. 376",
    notice: "Subs and suppliers who did not contract with you must notify you within 75 days (claims under $1,000) or 120 days (larger claims) after their last work.",
    deadline: "A sworn lien statement must be filed within six months after work stops, and suit within 12 months after filing.",
    home: "On an owner-occupied home of one or two units, the notice deadline is a flat 75 days, and payments you made before receiving notice are protected.",
  },
  Louisiana: {
    cite: "La. R.S. 9:4801 et seq.",
    notice: "If the contract price is over $100,000, your builder should file a notice of contract before work begins.",
    deadline: "Most claims are due 60 days after the work is completed or terminated, longer when a notice of contract was filed, and suit must follow within one year.",
    home: "Residential owners must receive a notice of lien rights. Filing a notice of termination after completion starts the clock running for everyone.",
  },
  Maine: {
    cite: "10 M.R.S. § 3251 et seq.",
    notice: "You can send an opt-out notice, and a sub who did not contract with you may send a protective notice.",
    deadline: "A sub must record within 90 days after its last work and mail you a copy. Those who contracted directly with you must sue within 120 days.",
    home: "Maine's lien law is short and owner-friendly, but still collect waivers from the larger subs before each draw.",
  },
  Maryland: {
    cite: "Md. Code, Real Prop. § 9-101 et seq.",
    notice: "Subs must give you a notice of intent within 120 days after finishing their work.",
    deadline: "A lien is started by a court petition within 180 days after work ends, and must be enforced within a year.",
    home: "On a single-family home you live in, paying your builder in full before a sub's notice arrives defeats the sub's lien.",
  },
  Massachusetts: {
    cite: "M.G.L. ch. 254",
    notice: "There is no general advance notice. Lower-tier subs send a notice of identification within 30 days.",
    deadline: "A notice of contract is due 60 days after a notice of substantial completion or 90 days after termination, a statement of account follows, and suit must start within 90 days or the lien dissolves.",
    home: "Massachusetts deadlines are short and technical, so recording a notice of substantial completion helps close the window sooner.",
  },
  Michigan: {
    cite: "MCL 570.1101 et seq.",
    notice: "Subs and suppliers send you a notice of furnishing within 20 days of starting (laborers 30 days). On request, your builder must give you a notice of commencement.",
    deadline: "A lien must be recorded within 90 days after the last work, and enforced within one year.",
    home: "Before each payment, get your builder's sworn statement listing every sub and supplier with the amount owed, plus waivers. Michigan's Homeowner Construction Lien Recovery Fund can protect a homeowner who paid a licensed builder in full.",
  },
  Minnesota: {
    cite: "Minn. Stat. ch. 514",
    notice: "Your contract must include a warning about lien rights, and subs who did not contract with you must give you notice within 45 days of starting.",
    deadline: "A lien must be recorded within 120 days after the last work, and suit within a year.",
    home: "If a sub's 45-day notice is missing on your home, its lien may be invalid, so keep every notice you receive.",
  },
  Mississippi: {
    cite: "Miss. Code § 85-7-401 et seq.",
    notice: "Subs who did not contract with you must notify you within 30 days of starting work.",
    deadline: "A lien is due 90 days after the last work, and suit within 180 days after filing.",
    home: "On a single-family home, a claimant must give you ten days' notice before filing. Mississippi's final waiver form must be notarized.",
  },
  Missouri: {
    cite: "RSMo § 429.010 et seq.",
    notice: "Your builder must give you a written Notice to Owner about lien rights before receiving payment. Other claimants give ten days' notice before filing.",
    deadline: "A lien must be filed within six months after the last work, and enforced within six months after filing.",
    home: "On an owner-occupied home of four units or fewer, a sub generally needs your signed consent to claim a lien. If you buy a new home from a builder, you should get a Notice of Rights five days before closing.",
  },
  Montana: {
    cite: "MCA § 71-3-521 et seq.",
    notice: "Most claimants must send you a notice of right to claim a lien within 20 days of starting work on your owner-occupied home.",
    deadline: "A lien is due 90 days after the last work or after you record a notice of completion, and suit within two years.",
    home: "Oral contracts for residential construction are void in Montana, so get everything in writing.",
  },
  Nebraska: {
    cite: "Neb. Rev. Stat. § 52-125 et seq.",
    notice: "No preliminary notice is required, but you can record a notice that requires subs to notify you.",
    deadline: "A lien must be recorded within 120 days after final furnishing, and enforced within two years.",
    home: "As a protected-party owner of a home with up to four units, your exposure to sub liens is capped at what you still owe the builder, so paying properly protects you.",
  },
  Nevada: {
    cite: "NRS 108.221 et seq.",
    notice: "Claimants other than laborers send you a Notice of Right to Lien. On homes, they must also give you 15 days' notice of intent before recording a lien.",
    deadline: "A lien is due 90 days after the last work, or 40 days after you record a valid notice of completion, and suit within six months.",
    home: "Use Nevada's statutory waiver forms with every draw, and record a notice of completion when the house is done.",
  },
  "New Hampshire": {
    cite: "RSA 447",
    notice: "Subs who work through your builder must give you written notice before they start, or their lien reaches only what you still owe.",
    deadline: "The lien lasts 120 days after the last work and must be secured by a court attachment in that time.",
    home: "Paying your builder only for finished, inspected work keeps the amount a sub could reach small.",
  },
  "New Jersey": {
    cite: "N.J.S.A. 2A:44A",
    notice: "On residential work, claimants must lodge a Notice of Unpaid Balance within 60 days of their last work and go through a required arbitration step before filing.",
    deadline: "A residential lien is due within 120 days of last work, and suit within one year.",
    home: "New Jersey's residential lien process is strict and owner-protective, and a lien that skips the arbitration step can be discharged.",
  },
  "New Mexico": {
    cite: "N.M. Stat. § 48-2-1 et seq.",
    notice: "No preliminary notice is required for homes of four units or fewer.",
    deadline: "Your builder has 120 days after completing the contract, other claimants have 90 days after the house is completed, and suit must follow within two years.",
    home: "Because subs need not warn you on a house, ask your builder for a list of everyone working on it.",
  },
  "New York": {
    cite: "N.Y. Lien Law",
    notice: "No notice is required before filing, but the claimant must serve you a copy of the lien around the time it is filed.",
    deadline: "Liens on a single-family home must be filed within four months after completion (eight months for other buildings), and enforced within one year.",
    home: "Money you pay your builder is held in trust for subs and suppliers under Article 3-A, so a builder who diverts draw money faces serious liability.",
  },
  "North Carolina": {
    cite: "N.C. Gen. Stat. ch. 44A",
    notice: "On jobs of $40,000 or more, the owner appoints a lien agent and subs notify that agent within 15 days of starting. Owner-occupied single-family homes do not need a lien agent.",
    deadline: "A lien must be filed within 120 days after the last work, and enforcement must start within 180 days.",
    home: "If you are building to sell or rent, appoint the lien agent through the state's LiensNC system. On your own home, ask for waivers instead.",
  },
  "North Dakota": {
    cite: "N.D.C.C. ch. 35-27",
    notice: "A claimant must send you written notice by certified mail at least ten days before recording a lien.",
    deadline: "A lien is due 90 days after the claimant's work is finished, and suit within three years.",
    home: "Your homestead can be sold to pay a lien for work done on that home.",
  },
  Ohio: {
    cite: "Ohio Rev. Code ch. 1311",
    notice: "The owner records a Notice of Commencement, and most subs and suppliers then serve a Notice of Furnishing within 21 days of starting.",
    deadline: "On a one- or two-family home, a lien is due 60 days after the last work.",
    home: "On a qualifying home contract, paying your builder in full before a lien affidavit is filed bars the lien, so keep proof of every draw.",
  },
  Oklahoma: {
    cite: "42 O.S. § 141 et seq.",
    notice: "On an owner-occupied home, subs and suppliers must send you a pre-lien notice within 75 days of their last work, with no exemptions, or the lien is invalid.",
    deadline: "Your builder has four months after its last work to file, subs have 90 days, and suit must follow within one year.",
    home: "Keep every pre-lien notice. Each one names a party who must be paid before you release the next draw.",
  },
  Oregon: {
    cite: "ORS ch. 87",
    notice: "Most claimants must send you a notice of right to lien, which only protects work from eight business days before it was delivered.",
    deadline: "A lien is due within 75 days after the claimant's last work or completion, whichever is earlier, and suit within 120 days.",
    home: "On residential work over $2,000, your builder loses its lien without the required written contract and Information Notice to Owner. Unlicensed subs cannot lien an owner-occupied home.",
  },
  Pennsylvania: {
    cite: "49 P.S. § 1101 et seq.",
    notice: "All subs must give you 30 days' notice before filing a lien.",
    deadline: "A lien is due within six months after the claimant finishes, and suit within two years.",
    home: "If you paid your builder in full on your own residence of one or two units or a townhouse, subs cannot lien it.",
  },
  "Rhode Island": {
    cite: "R.I. Gen. Laws ch. 34-28",
    notice: "Contractors who work directly for you must give you a lien notice before work begins, or they cannot claim a lien.",
    deadline: "A Notice of Intention must be recorded within 200 days after the work, and suit within 40 days of recording.",
    home: "Residential contracts must include a lien disclosure under the contractor registration law.",
  },
  "South Carolina": {
    cite: "S.C. Code § 29-5-10 et seq.",
    notice: "Subs who did not contract with you can give written notice to lock in a claim, which is capped at what you still owe the builder.",
    deadline: "A lien is due 90 days after the claimant's last work, and suit within six months.",
    home: "Filing an optional Notice of Project Commencement helps you learn who is working on the house.",
  },
  "South Dakota": {
    cite: "SDCL ch. 44-9",
    notice: "If a Notice of Project Commencement is filed, lower-tier subs and suppliers must notify you within 60 days of their last work.",
    deadline: "A lien statement is due within 120 days of the last work.",
    home: "A lien does not reach an exempt homestead.",
  },
  Tennessee: {
    cite: "Tenn. Code § 66-11-101 et seq.",
    notice: "No notice is required before work on a home.",
    deadline: "Your builder must record within 90 days of completion and sue within a year.",
    home: "On a home of one to four units, only the contractor who dealt directly with you has lien rights, not its subs or suppliers. Recording a notice of completion can cut the window to ten days.",
  },
  Texas: {
    cite: "Tex. Prop. Code ch. 53",
    notice: "Unpaid subs and suppliers on a residential job must send you notice by the 15th day of the second month after the month the work was done. A notice is a warning to hold back that amount from your builder.",
    deadline: "Your builder must file by the 15th day of the third month after completion on residential work, and suit within one year after the filing deadline.",
    home: "Texas requires you to hold back 10 percent of each draw for 30 days after completion. On a homestead, the contract must be in writing, signed before work starts, and filed with the county clerk, or the lien is invalid.",
  },
  Utah: {
    cite: "Utah Code ch. 38-1a",
    notice: "Preliminary notices are filed in the State Construction Registry, generally within 20 days of starting work.",
    deadline: "A lien is due 180 days after final completion, or 90 days after a notice of completion is filed, and suit within 180 days.",
    home: "On an owner-occupied home with a written contract, paying your builder in full can block downstream liens through the Residence Lien Restriction rules.",
  },
  Vermont: {
    cite: "9 V.S.A. § 1921 et seq.",
    notice: "Subs who work through your builder must give you written notice, and their lien reaches only the unpaid balance at the time it arrives.",
    deadline: "A lien memorandum must be recorded with the town clerk within 180 days after payment was due for the last work.",
    home: "Vermont's lien applies to homestead property, so collect waivers from the larger subs.",
  },
  Virginia: {
    cite: "Va. Code § 43-1 et seq.",
    notice: "On a one- or two-family home with a named lien agent on the permit, most claimants notify that agent within 30 days of starting.",
    deadline: "A lien is due within 90 days after the last month of work and within 90 days after completion, and suit within six months.",
    home: "Naming a lien agent on your building permit is cheap insurance, because it forces subs to identify themselves early.",
  },
  Washington: {
    cite: "RCW 60.04",
    notice: "Most claimants must send a notice of right to lien. On new single-family construction it only protects work from ten days before it was sent.",
    deadline: "A lien is due within 90 days after the claimant stops work, and suit within eight months.",
    home: "On an owner-occupied home, a sub's lien is capped at what you still owed your builder, so pay only for completed work.",
  },
  "West Virginia": {
    cite: "W. Va. Code ch. 38-2",
    notice: "Notice before work is not required, but you can demand an itemized account from any claimant.",
    deadline: "A lien must be perfected within 100 days after the work is completed, and enforced within six months.",
    home: "On a single-family home you live in, you can defend a sub's lien by showing you owe the builder less, or nothing.",
  },
  Wisconsin: {
    cite: "Wis. Stat. ch. 779",
    notice: "Your builder must include a lien notice in your contract, and subs and suppliers on homes of up to four units must give you notice within 60 days.",
    deadline: "A lien must be filed within six months after the claimant's last work, after a 30-day notice of intent.",
    home: "Keep every notice you receive and pay subs directly or by joint check if one tells you it has not been paid.",
  },
  Wyoming: {
    cite: "Wyo. Stat. § 29-2-101 et seq.",
    notice: "Every contractor, sub and supplier must give you written notice of their right to lien within 30 days of first working, or the lien is barred.",
    deadline: "A claimant must give 20 days' notice of intent before filing. Your builder has 150 days and others 120 days, and suit must follow within 180 days.",
    home: "Wyoming's statutory waiver form must be notarized, and recording a notice of substantial completion starts the clock.",
  },
};
