import "server-only";
import { item, sub } from "../define";

export const stage = {
  slug: "site-preparation-foundation",
  brief: {
    happens:
      "The lot is cleared, the house is staked, the ground is dug to the plan, footings are poured, and the foundation is built as a slab, a crawlspace, or a basement. Drainage and damp-proofing happen before the frame hides the work.",
    why: [
      "A foundation that is out of square or out of level shows up in every wall above it.",
      "Water against a foundation is a long repair. The drains and the damp-proofing are cheap only while they are open.",
      "The first draw is often tied to the foundation. Paying it before the forms match the plans gives up leverage.",
    ],
    best: "Corners laid out from a survey with diagonals matching within 1/2 in, footings at least 12 in below undisturbed soil and below your frost line, 2,500 psi or stronger concrete, and a foundation inspection passed before any backfill.",
    minimum:
      "Footings at least 12 in wide and 6 in thick (wider for 2–3 stories or soft soil), on firm soil with no water in the trench, anchor bolts no more than 6 ft apart, and no backfill until the inspection passes.",
    checklist: [
      "Compare the stakeout to the site plan, including setbacks.",
      "Look at footing width, depth, and steel before the pour.",
      "Confirm the foundation type matches the plans: slab, crawlspace, or basement.",
      "Check that downspout and footing drains have a place to discharge.",
      "Do not approve the foundation draw until the inspection is signed.",
    ],
    redFlags: [
      "Forms are being poured with no inspection scheduled.",
      "The excavation is full of water or loose fill at the bottom.",
      "The builder wants to backfill so the next crew can start, before the damp-proofing is on.",
      "A change order for “extra concrete” appears with no measurement against the plans.",
    ],
    questions: [
      "Which inspection has to pass before you request the foundation draw?",
      "If rock or soft soil changes the footing, who prices that change order before the work continues?",
      "Will an owner's representative be allowed to walk the forms?",
    ],
    materials: [
      "Concrete strength is specified on the plans, often in the 2,500 to 3,500 psi range for house footings and walls. The trade-off is pumpability versus the strength the engineer called for. Do not accept a weaker mix to make the pour easier.",
      "Slab-on-grade is usually the lowest first cost and the least access later. A crawlspace costs more and lets you reach pipes. A basement costs the most and adds space, and it needs real waterproofing, not only a coat of damp-proofing.",
      "Rigid foam under a slab is an energy trade-off, not a structural one. The plans or the energy code for your climate zone decide whether it belongs there.",
    ],
    duration:
      "Often one to three weeks after the permit is in hand, longer if the lot needs blasting, a deep basement, or a wet season. The frame should not start until the foundation inspection is passed and the anchor bolts or straps are in place.",
    assistantQuestions: [
      "What should I look at on the footing forms before the concrete truck arrives?",
      "How is a slab different from a crawlspace for drainage and for later repairs?",
      "What belongs in a foundation draw before I release it?",
    ],
  },
  subStages: [
    sub(
      "clear-the-site",
      "Clear the lot and protect what stays",
      "Remove only what the site plan says to remove, and keep erosion off the neighbor's lot.",
      [
        item(
          "protect-trees",
          "Mark trees and features that stay",
          "The site plan shows trees, easements, and the area the house may occupy. Clearing past that line is hard to undo.",
          "Walk the lot with the site plan and flag trees and survey markers before the excavator arrives.",
          "At least the building pad and the driveway path are marked, and survey stakes are still standing.",
          ["Compare flags to the site plan, not to a verbal description.", "Photograph survey markers before equipment moves."],
          ["The crew is clearing to the property line because it is easier.", "Silt is running into the street or a neighbor's yard."],
          ["Which trees on the site plan are supposed to remain?"],
        ),
        item(
          "control-erosion",
          "Keep soil on the lot",
          "Open ground sheds mud into streets and storm drains. Many cities require a simple erosion plan before grading.",
          "Silt fence or an equivalent barrier is up before major digging, and the street inlet is protected if the city requires it.",
          "Mud is not tracked into the public street in a rain. A missing barrier is a reason to pause.",
          ["Look at the downhill edge of the disturbed area.", "Ask where the temporary gravel drive is."],
          ["The lot is open dirt with no barrier and rain is forecast.", "A neighbor's swale is being filled."],
          ["What does the permit require for erosion control on this lot?"],
        ),
      ],
      {
        why: [
          "A cleared lot that ignores the site plan can put the house inside a setback.",
          "Erosion fines and neighbor disputes start before the foundation is even poured.",
        ],
        timeHint: "A day or two, before the excavator is on the clock.",
      },
    ),
    sub(
      "dig-to-the-plan",
      "Stake the house and dig to the plan",
      "The hole and the pads should match the drawings, not a guess from the curb.",
      [
        item(
          "stake-the-house",
          "Check the stakeout against the site plan",
          "Staking places the foundation on the lot. A house that drifts toward a setback can fail inspection or a survey at the end.",
          "Corners are set from a survey, the two diagonals of the layout match within about 1/2 in, and setbacks are measured on at least two sides before digging.",
          "The stakes match the site plan's dimensions and setbacks to within a few inches. A house that is out of square by more than 1/2 in across the diagonals is not ready to dig.",
          ["Measure from a known property marker to a corner stake.", "Check that the front setback matches the approved plan."],
          ["Stakes were pulled and reset without a measurement.", "The house is being squared to the curb, not to the lot."],
          ["Who surveyed this stakeout, and does it match the approved site plan?"],
        ),
        item(
          "check-excavation",
          "Look at the bottom of the excavation",
          "Footings have to bear on undisturbed soil or on engineered fill, not on loose dirt thrown back in.",
          "The trench bottom is firm, undisturbed soil at least 12 in below grade and below the local frost depth, with no standing water when concrete arrives.",
          "Do not accept a footing poured on mud, water or loose fill. Less than 12 in below undisturbed ground is never acceptable.",
          ["Look in the trench. The bottom should not be soupy.", "Ask what the plans say for bearing depth."],
          ["Loose soil is being shoveled back to raise the bottom.", "The crew is about to pour into standing water."],
          ["Is this the bearing the soils report described, or did we stop early?"],
        ),
      ],
      {
        why: [
          "Layout mistakes are cheap at the stakes and expensive after the walls are up.",
          "A footing on soft ground is a structural problem, not a finish problem.",
        ],
        timeHint: "Usually a few days, depending on access and soil.",
      },
    ),
    sub(
      "pour-the-footings",
      "Form and pour the footings",
      "Width, depth, and any required steel are set before the concrete arrives.",
      [
        item(
          "check-footing-forms",
          "Check the footing forms before the pour",
          "The forms are the size of the footing. Once concrete is in, width and steel are hidden.",
          "Forms are at least 12 in wide and 6 in thick (15–23 in wide for 2–3 stories on soft soil), the footing sticks out at least 2 in past the wall on each side, and rebar sits on supports with about 3 in of cover.",
          "Do not pour if the forms are narrower than 12 in or thinner than 6 in, or if nobody has compared them to the foundation plan.",
          ["Read the footing width off the plan at the house, not from memory.", "Look for continuous forms, not a trench with collapsing sides."],
          ["The trench is narrower than the plan to save concrete.", "Steel is missing where the plan shows it."],
          ["Is a footing inspection required here before we pour?"],
        ),
        item(
          "place-footing-concrete",
          "Place the concrete the plans specify",
          "The plans name a concrete strength. Extra water makes the mix easier to place and weaker for the life of the house.",
          "Footing concrete of at least 2,500 psi (3,000–3,500 psi for exposed walls, porches and steps where weathering is moderate or severe), with the delivery ticket kept, and no water added at the truck beyond what the ticket allows.",
          "A delivery ticket that names a strength of 2,500 psi or more is the minimum record. A verbal \"it's the usual mix\" is not.",
          ["Ask to see the delivery ticket.", "Watch whether water is added after the ticket is printed."],
          ["The driver is told to add water so it flows.", "There is no ticket and the pour is already underway."],
          ["What strength is specified, and can I see the ticket for this load?"],
        ),
      ],
      {
        why: [
          "This is the last moment the footing size is visible.",
          "A weaker mix is a permanent change, often written up later as a surprise.",
        ],
        timeHint: "Often one pour day, after forms are ready.",
      },
    ),
    sub(
      "build-foundation",
      "Build the slab, crawlspace, or basement",
      "The foundation type on the plans is the one you bought.",
      [
        item(
          "form-the-foundation",
          "Match the foundation type on the plans",
          "A slab, a crawlspace, and a basement are different houses underneath. Switching types is a change order, not a field convenience.",
          "Anchor bolts 1/2 in thick, 7 in into the concrete, no more than 6 ft apart and within 12 in of every plate end, wall at least 6 in above finished grade, and every hold-down on the plan in place.",
          "At least 2 anchor bolts per plate and no gap over 6 ft. Do not accept missing bolts or straps because the crew is out of hardware.",
          ["Count anchor bolts along a wall and compare the spacing to the plan.", "Confirm you still have the foundation type you designed."],
          ["A crawlspace is being poured as a slab to save a step.", "Anchor bolts are skipped on a wall."],
          ["If the foundation type changes, where is the written change order and the revised plan?"],
        ),
        item(
          "damp-proof-foundation",
          "Damp-proof the foundation before backfill",
          "Soil against a bare concrete wall stays wet. Damp-proofing and, in a basement, a real drainage layer belong on before the wall is buried.",
          "Damp-proofing runs from the top of the footing to finished grade, and a basement has a drain in gravel that reaches at least 1 ft past the footing.",
          "No backfill against bare concrete. A basement with no drain or sump plan is not ready to bury.",
          ["Look at the outside of the wall before soil goes back.", "Ask where the drain pipe discharges."],
          ["Backfill is underway and the coating is still missing.", "The drain pipe ends in the middle of the backfill."],
          ["Is this damp-proofing or a waterproofing system, and what did the plan specify?"],
        ),
      ],
      {
        why: [
          "Backfill hides the only chance to see the coating and the drain.",
          "The foundation draw should follow a passed inspection, not the arrival of the framing crew.",
        ],
        timeHint: "Several days to a couple of weeks, then a cure before heavy framing loads.",
      },
    ),
    sub(
      "owners-rep-footing",
      "Ask an owner's representative to walk the footings",
      "An independent set of eyes is optional, and useful if you cannot be on site.",
      [
        item(
          "book-the-walk",
          "Book the walk before the pour",
          "An owner's representative works for you, not for the builder. They compare the open work to the plans.",
          "Schedule them for the footing forms and again before backfill if you want that second look.",
          "If you skip this, you still walk it yourself or rely on the city inspector. The inspector enforces the code, not your contract.",
          ["Confirm the appointment is before the pour, not after.", "Give them the foundation plan, not only the rendering."],
          ["They are invited after the concrete is already in.", "The builder refuses any outside walk-through."],
          ["Will you allow an owner's representative on site before the pour?"],
        ),
      ],
      {
        optional: true,
        why: [
          "A city inspection checks code. It does not check your allowances or your contract.",
          "You can skip a private walk and still follow the required inspections.",
        ],
        timeHint: "One visit, timed to the open forms.",
      },
    ),
  ],
};
