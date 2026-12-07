import "server-only";
import { item, sub } from "../define";

export const stage = {
  slug: "exterior-handover",
  brief: {
    happens:
      "Siding and exterior details finish the shell, the ground is graded so water leaves the house, final inspections are passed, and the city issues a certificate of occupancy. You walk a punch list and collect warranties and manuals before the last money moves.",
    why: [
      "You cannot legally occupy, in most places, until the certificate of occupancy is issued. A pretty house without it is not done.",
      "Grade that slopes toward the foundation undoes the drainage you paid for at the start.",
      "The last draw is your leverage for the punch list. Paying it all before the walk is how small items get forgotten.",
    ],
    best: "At least 6 in of ground fall in the first 10 ft from the house, siding 6 in above soil, final inspection and certificate of occupancy in hand, and 5–10% held back until the punch list is closed.",
    minimum:
      "Final inspection passed and certificate issued before move-in, smoke alarms in every bedroom and on every level, CO alarms where there is gas or an attached garage, and no paving sloping toward the house.",
    checklist: [
      "Look at siding laps and at penetrations for caulk that replaced flashing.",
      "Check that soil and hardscape slope away from the foundation.",
      "Confirm final building, electrical, plumbing, and mechanical inspections as your city requires.",
      "Get the certificate of occupancy before move-in.",
      "Walk a punch list with the superintendent and keep a copy.",
      "Collect warranties, manuals, the as-built survey if one was required, and paint codes.",
    ],
    redFlags: [
      "You are asked to move in on a temporary approval the city did not issue.",
      "Downspouts discharge at the foundation.",
      "Siding covers torn weather barrier you flagged at dry-in.",
      "The final draw is due “to close the books” with a punch list nobody has written.",
      "Warranties are “with the subs” and never appear.",
    ],
    questions: [
      "Which final inspections does this city require before the certificate of occupancy?",
      "How much of the last draw is held until punch items are done?",
      "What is the builder's warranty period, and which items are manufacturer warranties instead?",
    ],
    materials: [
      "Vinyl siding usually costs less and paints a color you live with. Fiber cement costs more, holds paint, and needs the clearances and joints the maker specifies. Wood siding costs more to install and to maintain. None of them is the waterproof layer. The weather barrier behind them is.",
      "Final grade can be soil, or it can wait on a landscape allowance. The drainage slope is not optional landscaping. Plants are.",
      "A longer builder warranty is a contract term, not a product. Read what it excludes, especially owner-supplied items.",
    ],
    duration:
      "Exterior finish and inspections often take two to six weeks after the interior is substantially done, longer if the city is slow or the lot needs significant grading. Do not plan move-in on a guessed certificate date.",
    assistantQuestions: [
      "What should I look at on the final grade before I accept it?",
      "What documents should I have before the last payment?",
      "How do I write a punch list that a superintendent will actually close?",
    ],
  },
  subStages: [
    sub(
      "siding",
      "Install the siding",
      "Siding is the outer layer. It still depends on the weather barrier behind it.",
      [
        item(
          "install-siding",
          "Install siding over an intact weather barrier",
          "Siding sheds most of the water. The barrier and flashing behind it catch the rest. Siding over a torn wrap repeats the dry-in problem.",
          "Siding over an intact weather barrier, at least 6 in above soil and 1–2 in above roofs, with penetrations flashed.",
          "Siding closer than 6 in to soil, or covering a damaged weather barrier, is not acceptable.",
          ["Look at the bottom course and at roof intersections.", "Check one penetration: a light or a vent."],
          ["Siding is buried in the soil.", "Kick-out flashing from dry-in was removed to make the siding easier."],
          ["What clearance does this siding require at grade and at the roof?"],
        ),
        item(
          "finish-trim",
          "Finish exterior trim and sealants",
          "Corners, windows, and soffits are where exterior water gets a start.",
          "Trim is fastened, joints are closed, and sealant is used where the detail calls for it, not as a substitute for flashing.",
          "Missing trim blocks with a smear of caulk are punch items before the last payment, not after move-in.",
          ["Walk each elevation in daylight.", "Look at window heads."],
          ["Raw foam is visible at a window.", "Soffit vents are covered by the new trim."],
          ["Which of these joints are flashing, and which are sealant?"],
        ),
      ],
      {
        why: [
          "Exterior water problems start at the details, not in the middle of a course.",
          "This is the last time the weather barrier can still be repaired without removing a whole wall of siding.",
        ],
        timeHint: "One to three weeks, depending on the product and the weather.",
      },
    ),
    sub(
      "site",
      "Grade the site so water leaves",
      "Landscaping can wait. Drainage away from the house should not.",
      [
        item(
          "final-grade",
          "Slope the grade away from the foundation",
          "The soil around the house should fall away so rain does not sit against the wall you damp-proofed months ago.",
          "The ground falls at least 6 in in the first 10 ft from the house, paving slopes at least 1/4 in per foot away, and downspouts discharge 4–6 ft out.",
          "Flat or backward grade against the foundation is not finished, even if sod is scheduled later.",
          ["Look at the soil line against the siding.", "Watch where a downspout would land in a storm."],
          ["Grade slopes toward the house.", "Downspouts end at the footing."],
          ["Is final grade in this contract, or only a landscape allowance?"],
        ),
        item(
          "drainage-away",
          "Keep hardscape from trapping water",
          "Walks and patios can form a dam if they are high against the house.",
          "Surfaces next to the foundation pitch away, and any drain the plan showed is actually connected.",
          "A patio pitched back to the wall is a defect, not a style.",
          ["Throw a bottle of water at the patio edge.", "Find the drain the civil or site plan showed."],
          ["The walk bridges the siding.", "A yard drain was deleted without a note."],
          ["Who owns a drainage fix after the landscape allowance is spent?"],
        ),
      ],
      {
        why: [
          "Foundation drainage you paid for at the start fails if the surface sends water back.",
          "Landscape plants are optional. Slope is not.",
        ],
        timeHint: "A few days when the exterior trades are off the walls.",
      },
    ),
    sub(
      "inspections",
      "Pass final inspections and get the certificate",
      "Move-in follows the city's approval, not the builder's verbal okay.",
      [
        item(
          "final-inspection",
          "Complete the final inspections",
          "Building, electrical, plumbing, and mechanical finals are separate in many cities. All of the required ones have to pass.",
          "You see the approvals, not a summary. Failed items are corrected and re-inspected.",
          "A “we're good” text is not an inspection record.",
          ["Ask for the inspection list your city uses.", "Compare it to what has been signed."],
          ["One trade never called for a final.", "You are told the inspector “doesn't really care.”"],
          ["Which finals are still open?"],
        ),
        item(
          "certificate",
          "Get the certificate of occupancy",
          "The certificate of occupancy, or your jurisdiction's equivalent, is the document that says the house may be occupied.",
          "You have the certificate in hand before you move in. Temporary permissions, if they exist, are in writing from the city.",
          "Do not move furniture in on a promise that the certificate is “in the mail.”",
          ["Ask who files for it.", "Get a copy for your records."],
          ["The builder offers keys with no certificate and a story about the inspector.", "A temporary approval is only a conversation."],
          ["What document does this city issue before occupancy?"],
        ),
      ],
      {
        why: [
          "Occupying without approval can void insurance and create a legal problem.",
          "Final inspections are the city's last look. They are not your punch list.",
        ],
        timeHint: "Often one to three weeks of scheduling, longer if a re-inspection is needed.",
      },
    ),
    sub(
      "closeout",
      "Close the punch list and collect the papers",
      "The last payment is the moment the list gets finished.",
      [
        item(
          "punch-list",
          "Write the punch list before the last check",
          "A punch list is a written set of incomplete or damaged items. It is not a complaint about the color you chose.",
          "Walk every room and the outside with the superintendent, write the list, and hold 5–10% of the money until every item is closed.",
          "Paying the entire final draw and then emailing a list is how items age out.",
          ["Go room by room, including the attic hatch and the outside.", "Both of you keep a copy."],
          ["You are told punch items are “warranty” and the final draw is due today.", "The list is verbal."],
          ["How much of the final draw stays until this list is done?"],
        ),
        item(
          "collect-warranties",
          "Collect warranties, manuals, and paint codes",
          "Builder warranty, manufacturer warranties, appliance manuals, and the paint codes are the closeout set. An as-built survey belongs there too if the city required one.",
          "You receive them before or with the final payment, in a form you can actually find later.",
          "“The subs have the warranties” is not a delivery.",
          ["List what the contract says you receive at completion.", "Photograph the paint codes."],
          ["Boxes of leftovers are handed over with no paperwork.", "The builder warranty period is not written down."],
          ["What does the contract say you receive at substantial completion?"],
        ),
      ],
      {
        why: [
          "The last draw is the leverage you have left.",
          "Warranties you do not have in hand are warranties you will not collect on.",
        ],
        timeHint: "One careful walk, then however long the list actually takes to close.",
      },
    ),
  ],
};
