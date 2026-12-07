import "server-only";
import { item, sub } from "../define";

export const stage = {
  slug: "interior-finishes",
  brief: {
    happens:
      "Cabinets, flooring, paint, trim, plumbing fixtures, and appliances go in. This is where allowances, selections, and change orders usually pile up, because the choices are visible and the lead times are real.",
    why: [
      "An allowance is a placeholder, not a promise that the kitchen you want fits the number.",
      "Finishes cover the last of the adjustable work. A cabinet that does not fit the opening is a delay, not a punch item.",
      "The draw for finishes should track installed work and delivered selections, not a percent someone typed on a schedule.",
    ],
    best: "Wood flooring within 2–4% moisture of the subfloor, floors flat within 3/16 in over 10 ft, cabinets level within 1/8 in across a run, and every allowance reconciled in writing before the order.",
    minimum:
      "HVAC running before wood goes down, shower water capped at 120°F, cabinets fastened into studs, and every product the one you approved, with any substitution credited in writing.",
    checklist: [
      "Reconcile cabinet, flooring, fixture, and appliance allowances before orders are placed.",
      "Confirm field measurements, not only the plan dimensions, before cabinets are built.",
      "Ask which rooms get which flooring, in writing.",
      "Look at paint sheen: bathrooms and trim are often a different sheen than the living room.",
      "Hold back enough of the finish draw to cover the punch list.",
    ],
    redFlags: [
      "“The allowance won’t cover that” appears after the item is already ordered.",
      "Cabinets arrive and the microwave opening is the wrong size.",
      "Flooring is installed in the wrong room because two products looked similar.",
      "A change order covers labor the original bid already described.",
    ],
    questions: [
      "What does each allowance include: material only, or material and labor?",
      "Who pays the overage, and who keeps the credit if we choose less?",
      "What percent of the finish draw is held until the punch list is done?",
    ],
    materials: [
      "Stock cabinets cost less and ship faster. Semi-custom changes sizes and finishes with a longer lead time. Full custom costs the most and fits odd walls. The trade-off is fit versus the allowance, not a moral ranking.",
      "Luxury vinyl plank handles water better than hardwood in a mudroom and usually costs less. Engineered hardwood looks like wood and still moves with humidity. Site-finished solid hardwood costs more and needs a controlled house before it is sanded.",
      "Fixture brands you have heard of still span a wide price. Compare the cartridge, the finish warranty, and the spout height to the lavatory, not the showroom lighting.",
    ],
    duration:
      "Selections should be locked months earlier than installation. Installation itself is often three to eight weeks, longer if cabinets are late. Paint touch-up is last, after the other trades stop scratching the walls.",
    assistantQuestions: [
      "How do I read an allowance so I am not surprised at order time?",
      "What should be measured before cabinets are released to the shop?",
      "What is reasonable to hold back until the punch list?",
    ],
  },
  subStages: [
    sub(
      "cabinets",
      "Set the cabinets",
      "Measure the real rooms, then order. Do not order from the pretty plan alone.",
      [
        item(
          "confirm-layout",
          "Lock the layout before the shop cuts",
          "Cabinet shops build what you release. A moved window or a wrong appliance size shows up as a filler or a gap.",
          "Field-measure after drywall, confirm appliance openings, and sign a layout that shows fillers and panels.",
          "Do not release the shop on plan dimensions alone if the walls are already framed differently.",
          ["Compare the appliance specs to the openings.", "Ask where fillers will land."],
          ["The order is placed before field measure.", "The refrigerator opening ignores the door swing."],
          ["Is the cabinet price an allowance, and what layout does it include?"],
        ),
        item(
          "set-cabinets",
          "Set cabinets level and fastened",
          "Cabinets have to be level even when the floor is not. Shims and a continuous fastening into studs are the job.",
          "Cabinets level within 1/8 in across a run, counters at 36 in, fastened into studs, and sink bases clear of the plumbing.",
          "A run that rocks, or is out of level by more than 1/8 in, is not ready for a countertop.",
          ["Set a level on the base run.", "Look under the sink for the drain location."],
          ["Cabinets are screwed only into drywall.", "The sink base does not line up with the rough-in."],
          ["Who pays if the field measure and the rough-in disagree?"],
        ),
      ],
      {
        why: [
          "Cabinets are often the largest allowance and the longest lead time.",
          "Countertops are templated off the installed boxes, so a bad set becomes a bad top.",
        ],
        timeHint: "Order months ahead. The set itself is several days.",
      },
    ),
    sub(
      "floors",
      "Lay the flooring",
      "The product you selected, acclimated if it needs to be, in the rooms you named.",
      [
        item(
          "acclimate-floors",
          "Acclimate flooring that needs it",
          "Wood and some vinyl want to sit in the house, at living conditions, before they are fastened down.",
          "Wood within 4% moisture of the subfloor (2% for planks 3 in and wider), subfloor at 12% or less, and the house at 60–80°F and 30–50% humidity with HVAC running.",
          "Installing wood in an unconditioned, wet house is how it cups. Do not rush it to hit a draw.",
          ["Ask how long this product is supposed to sit.", "Confirm the HVAC is actually running."],
          ["Boxes are installed the hour they arrive, in a house with no heat.", "The wrong product is in the dining room."],
          ["Does this flooring allowance include the underlayment the maker requires?"],
        ),
        item(
          "lay-floors",
          "Lay the flooring you approved",
          "Room by room, the product should match the selection sheet. Transitions at doors are part of the job.",
          "The approved product on a floor flat within 3/16 in over 10 ft (1/8 in for large tile), with the maker's expansion gap at walls.",
          "A similar-looking plank is still a substitution. A floor out of flat by more than the maker allows voids the warranty.",
          ["Compare a plank to the sample you signed.", "Look at door transitions."],
          ["Wet-area flooring is the same wood as the living room, against the spec.", "Seams are gapped because the material was short and they kept going."],
          ["If we are short, is the rest a change order or the supplier's miss?"],
        ),
      ],
      {
        why: [
          "Flooring is an allowance fight and a moisture fight.",
          "It is painful to replace after baseboards and toilets are set.",
        ],
        timeHint: "About a week for a typical house, after the building is dry and conditioned.",
      },
    ),
    sub(
      "paint-trim",
      "Paint and install trim",
      "Color, sheen, and a backprime or caulk line that looks intentional.",
      [
        item(
          "paint-walls",
          "Paint the sheen you specified",
          "Flat, eggshell, and semi-gloss wear differently. Baths and trim usually want a tougher sheen than a ceiling.",
          "Colors match the schedule, with the sheen named per room, over a primed surface.",
          "One mystery sheen in every room is not a specification. Ask before the first room is finished.",
          ["Read the can against the schedule.", "Look at a wet room versus the living room."],
          ["Paint starts on unprimed drywall.", "The color is “close” to the chip and not the code you approved."],
          ["How many finish coats does the allowance include?"],
        ),
        item(
          "install-trim",
          "Install trim that fits the openings",
          "Casings, base, and window stools cover the gap between drywall and the unit. They should meet tightly.",
          "Joints are tight, nails are set and filled, and base dies cleanly into the floor. Caulk is a fine line, not a finger-wide patch.",
          "Open miters and raw nail holes are punch-list items, not a finished room.",
          ["Look at outside corners in daylight.", "Check that base clears the flooring."],
          ["Trim is splitting because it was nailed wet.", "Gaps are loaded with caulk instead of recut."],
          ["Is stain-grade trim in the allowance, or paint-grade?"],
        ),
      ],
      {
        why: [
          "Paint and trim are what you will judge the house by, fairly or not.",
          "Sheen and grade are scope. They should not be discovered in the first room.",
        ],
        timeHint: "One to three weeks, with dry time. Final touch-up waits until other trades are out.",
      },
    ),
    sub(
      "fixtures",
      "Set fixtures and appliances",
      "The models you selected, connected to the rough-in you already checked.",
      [
        item(
          "set-plumbing-fixtures",
          "Set the fixtures you selected",
          "Faucets, showers, and toilets have to match the valves that were roughed in. A different valve is a wall repair.",
          "The selected models, shower valves limited to 120°F, showers at least 30 × 30 in inside, and shutoffs you can reach.",
          "A house-brand substitution without a credit is not a favor. Water hotter than 120°F at a shower is a scald hazard.",
          ["Compare the carton to the selection sheet.", "Run water and look below for leaks."],
          ["The valve in the wall does not match the trim kit.", "The toilet rocks because the flange is high or low."],
          ["If the selected fixture does not fit the rough-in, who pays?"],
        ),
        item(
          "set-appliances",
          "Set appliances and confirm the services",
          "A range, dryer, and dishwasher need the fuel, the circuit, and the opening that were planned.",
          "Appliances match the order, are level, and have the circuit or gas connection the unit requires. Dishwashers are fastened so they cannot tip.",
          "An appliance that does not fit the cabinet opening is a selection error to solve before the countertop is templated, not after.",
          ["Check the fuel: gas or electric, against the rough-in.", "Open the dishwasher and see that it is secured."],
          ["The range is gas and the rough-in is electric.", "The installer leaves packaging and calls it set."],
          ["Are appliances in an allowance, and who unboxes and tests them?"],
        ),
      ],
      {
        why: [
          "Fixtures are where a wrong rough-in becomes visible.",
          "Appliances are another allowance with lead times.",
        ],
        timeHint: "A few days once cabinets, tops, and floors allow it.",
      },
    ),
  ],
};
