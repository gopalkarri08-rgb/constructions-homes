import "server-only";
import { item, sub } from "../define";

export const stage = {
  slug: "mep-rough-in",
  brief: {
    happens:
      "Plumbing supply and waste, electrical wiring and boxes, and HVAC ducts or refrigerant lines are installed while the studs are still open. The jurisdiction inspects the rough-in before insulation and drywall.",
    why: [
      "This is the last time you can see the systems you will live with.",
      "A failed rough-in inspection stops the job. Covering the walls first means opening them again.",
      "Draws for “MEP complete” should mean inspections passed, not that the trades have left the site.",
    ],
    best: "Drains sloped 1/4 in per foot (1/8 in for 3 in pipe and up), drain lines holding a 10 ft water column for 15 minutes, wall outlets no more than 12 ft apart, ducts leaking under 4 cfm per 100 sq ft, and every rough inspection passed.",
    minimum:
      "Plumbing, electrical and mechanical rough inspections passed in writing before insulation, 12-gauge wire on every 20-amp circuit, bath fans of at least 50 cfm ducted outdoors, and smoke alarm boxes in every bedroom.",
    checklist: [
      "Walk outlets, switches, and lights against the electrical plan.",
      "Find the panel location and the meter location.",
      "Look at drain slope and the main vent path.",
      "Ask for the plumbing pressure test before the walls close.",
      "Look at return-air paths. A closed door should not choke a bedroom.",
      "Do not release the MEP draw on a failed or missing inspection.",
    ],
    redFlags: [
      "Insulation is scheduled the same day as the rough-in inspection.",
      "Drains are flat, or a vent stops inside the wall.",
      "The panel is full on day one, with no spare spaces.",
      "Ducts are crushed to fit a joist bay the plan did not coordinate.",
      "A change order appears for “code upgrades” that were on the original plans.",
    ],
    questions: [
      "Which rough-in inspections does this city require, and which draw do they unlock?",
      "If a fixture location moves, is that a change order before the plumber reroutes it?",
      "May my owner's representative walk the open walls with the superintendent?",
    ],
    materials: [
      "PEX and copper are both used for water supply. PEX is usually faster and more forgiving of freezing if it is installed with the slack the maker wants. Copper costs more and is familiar to many inspectors. The plans and the local code decide, not a brand preference stated as a rule.",
      "PVC is common for drains inside the house. The trade-off is support and slope, not the logo on the pipe.",
      "An electrical panel with spare spaces costs a little more now and avoids a second panel later. That is a capacity choice to confirm on the plan, not a luxury finish.",
    ],
    duration:
      "Often two to five weeks for all three trades, longer if inspections are backlogged. Insulation waits until the rough-in inspections are passed. Covering early to “keep the schedule” usually costs the schedule.",
    assistantQuestions: [
      "What should I look for on a plumbing rough-in walk?",
      "How many spare breaker spaces is reasonable to ask about?",
      "What should be true before I pay a rough-in draw?",
    ],
  },
  subStages: [
    sub(
      "plumbing-rough",
      "Rough in the plumbing",
      "Drains, vents, and supplies are in the open walls and under the floors.",
      [
        item(
          "layout-drains",
          "Check drain locations against the plan",
          "Tub, shower, and toilet locations are hard to move after the slab or the subfloor is cut and the tile is planned.",
          "Drains slope 1/4 in per foot (1/8 in for 3 in pipe and up), vents run as the code requires, and each toilet has 15 in to the side wall and 21 in clear in front.",
          "A fixture moved without a written change, or a drain with flat or backward slope, is not acceptable.",
          ["Compare the bays to the plan.", "Look for a vent that actually continues upward."],
          ["A toilet flange is in the wrong bay for the vanity you ordered.", "A drain is dead level."],
          ["If we move this shower, what is the change order before you cut it?"],
        ),
        item(
          "pressure-test",
          "Pressure-test the supplies",
          "A test puts the water lines under pressure so a leak shows up now, not after drywall.",
          "Drains hold a 10 ft water column or 5 psi of air for 15 minutes, and water lines hold working pressure (often 80–100 psi) for 15 minutes, before walls close.",
          "A verbal \"we tested it yesterday\" with no gauge reading and no inspection is not a test.",
          ["Ask when the test is, and watch the gauge.", "Note leaks at fittings, not only at the meter."],
          ["Walls are being insulated with no test and no inspection.", "The test pressure was dropped before anyone looked."],
          ["What test does the inspector require, and when is it scheduled?"],
        ),
      ],
      {
        why: [
          "Fixture locations drive cabinets and tile. Moving them later is a change order.",
          "A leak inside a closed wall is a demolition bill.",
        ],
        timeHint: "Several days, then the inspection slot.",
      },
    ),
    sub(
      "electrical-rough",
      "Rough in the electrical",
      "Boxes, cables, and the panel go in while you can still see the path.",
      [
        item(
          "box-layout",
          "Walk the box layout",
          "Switches, outlets, and lights are on the electrical plan. Moving them after drywall is a patch and a paint issue.",
          "No point along a wall is more than 6 ft from an outlet, counter outlets are about every 4 ft, and smoke and CO alarm boxes are where the code puts them.",
          "Walls 2 ft or wider without an outlet, or a bedroom without a smoke alarm box, are not acceptable.",
          ["Count outlets on a bedroom wall against the plan.", "Find the smoke and carbon-monoxide device locations."],
          ["The island has no power and the cabinets are already ordered.", "Outdoor outlets are missing on the plan's patio."],
          ["Which of these moves are included, and which are a change order?"],
        ),
        item(
          "wire-size",
          "Match cable to the circuit",
          "Kitchen, dryer, and HVAC circuits are larger than a bedroom circuit. The plan and the code size them.",
          "14 gauge on 15 A breakers, 12 gauge on 20 A, 10 gauge on 30 A, two 20 A kitchen counter circuits, and labelled home runs with spare panel spaces.",
          "Any 14 gauge wire on a 20 A breaker is a fire hazard. Stop and get it fixed.",
          ["Look at the panel schedule if one is on the plan.", "Cables should be stapled and protected from nails where required."],
          ["Large appliances share a circuit the plan separated.", "The panel is full and the range is not landed."],
          ["How many spare spaces are in this panel compared with the plan?"],
        ),
      ],
      {
        why: [
          "You will not see these cables again without opening a wall.",
          "Device layout is one of the few rough-in choices that feels personal, and it is cheap only now.",
        ],
        timeHint: "About a week for a whole new house, overlapping the other trades; less for a remodel.",
      },
    ),
    sub(
      "hvac-rough",
      "Rough in the HVAC",
      "Ducts, returns, and equipment locations are coordinated with the joists, not forced through them.",
      [
        item(
          "duct-layout",
          "Look at the duct paths",
          "Ducts move the air the load calculation sized. Crushed ducts do not.",
          "Ducts are supported and uncrushed, attic ducts are insulated to R-8, total leakage tests at 4 cfm per 100 sq ft or less, and bath fans of 50 cfm or more vent outdoors.",
          "A bath fan venting into the attic, or flex duct crushed to half its size, is not acceptable.",
          ["Find the bath fan termination: it should leave the building.", "Look for ducts pinched at turns."],
          ["A bath fan dumps into the attic.", "A trunk line was cut down to squeeze past a beam."],
          ["Was a load calculation done, and do these ducts follow it?"],
        ),
        item(
          "returns",
          "Provide a return path",
          "Supply air needs a way back to the air handler. A bedroom with a supply and no return or transfer path whistles and underperforms.",
          "Equipment sized by a Manual J load calculation, and returns or transfer grilles so a closed bedroom sits within 3 Pa of the hall.",
          "No return path at all from closed bedrooms is not acceptable. Sizing by square-foot rules of thumb is not a design.",
          ["Close a bedroom door and ask how air gets back.", "Find the return grille on the plan."],
          ["Several bedrooms have supplies and no return path.", "The return is inside a closed mechanical closet."],
          ["How does each bedroom return air when the door is closed?"],
        ),
      ],
      {
        why: [
          "Comfort complaints after move-in often start with ducts you could have seen today.",
          "Equipment location affects noise and service access for decades.",
        ],
        timeHint: "Several days, coordinated so ducts are not torn out by the other trades.",
      },
    ),
    sub(
      "inspections",
      "Pass the rough-in inspections",
      "The walls stay open until the city signs the rough-in.",
      [
        item(
          "book-rough-in",
          "Book every required rough inspection",
          "Cities differ. Many want separate plumbing, electrical, and mechanical rough inspections, sometimes on the same visit.",
          "Inspections are scheduled before insulation. You ask for the result, not only the builder's summary.",
          "A failed inspection means the walls stay open until it is corrected and re-inspected.",
          ["Ask for the inspection dates.", "If you can, be there or have your representative there."],
          ["Insulation is delivered before any inspection is booked.", "A failed item is being covered anyway."],
          ["Which rough inspections does this jurisdiction require?"],
        ),
        item(
          "hold-the-draw",
          "Hold the MEP draw until inspections pass",
          "A draw schedule that says “rough-in” is easy to read as “the trades showed up.” The leverage is the passed inspection.",
          "Release the draw when the required rough inspections are approved. Corrections are done first.",
          "Do not pay the full MEP draw against a failed ticket because the next crew is waiting.",
          ["Read the draw schedule wording.", "Ask for the signed inspection card or the online approval."],
          ["You are asked to pay so the insulator can start tomorrow, with no inspection.", "Change orders for code items already on the plans arrive with the invoice."],
          ["Which line of the draw schedule is tied to rough-in, and what proves it?"],
        ),
      ],
      {
        why: [
          "Once insulated and rocked, every correction is a patch.",
          "This draw is one of the larger ones. The inspection is the receipt.",
        ],
        timeHint: "Depends on the inspector's calendar. Build the wait into the schedule.",
      },
    ),
  ],
};
