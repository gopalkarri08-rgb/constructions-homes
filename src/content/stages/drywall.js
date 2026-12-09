import "server-only";
import { item, sub } from "../define";

export const stage = {
  slug: "drywall",
  brief: {
    happens:
      "Gypsum board is hung, joints are taped and mudded, the surface is sanded, and a primer goes on. Finish level — often Level 4 in ordinary rooms, Level 5 where light rakes across the wall — should be in the specification, not assumed.",
    why: [
      "Drywall is the surface you look at every day. The finish level is a scope item, and it is often missing from the bid.",
      "Paint does not hide a bad joint. It makes the joint easier to see.",
      "This stage covers the MEP and insulation you just inspected. Do not start it early to chase a draw.",
    ],
    best: "Screws every 12 in on ceilings and 16 in on walls, a Level 4 finish (tape plus two coats) for flat paint or Level 5 for gloss, and a primer coat before two coats of color.",
    minimum:
      "At least 1/2 in board on walls, 5/8 in (or sag-resistant 1/2 in) on ceilings framed 24 in apart, 5/8 in Type X on a garage ceiling under rooms, and cement or glass-mat board behind shower tile.",
    checklist: [
      "Confirm insulation inspections are signed before hanging starts.",
      "Check board thickness and type: regular, moisture-resistant, or Type X where the plans say so.",
      "Ask which finish level you bought. If the contract is silent, ask before they sand.",
      "Look down the wall with a light. Joints should not read as ridges.",
      "Primer goes on before finish paint. Raw mud soaks paint unevenly.",
    ],
    redFlags: [
      "Hanging starts over uninspected insulation.",
      "A tub surround is ordinary paper-faced board.",
      "The contract never names a finish level, and the bid is being treated as Level 5.",
      "You can see screw pops and unfilled joints, and paint is on site.",
      "A change order appears for “smooth walls” that you thought were included.",
    ],
    questions: [
      "What finish level is in the specification: 3, 4, or 5?",
      "Which rooms get moisture-resistant board or cement board?",
      "Is primer in the paint allowance, or is it assumed?",
    ],
    materials: [
      "Half-inch board is common on walls. Five-eighths-inch Type X is used where a fire separation or a ceiling span calls for it. The plan names those locations. Using Type X everywhere costs more and is not automatically required.",
      "Moisture-resistant board and cement board are different. Cement board is the usual base under tile in a wet area. “Green board” behind a tiled shower is a trade-off many installers will not warrant.",
      "Level 4 is a typical painted wall. Level 5 adds a skim that matters under strong side light and dark paint. Paying for Level 5 in a closet is a choice, not a code rule.",
    ],
    duration:
      "Hanging is often a few days, finishing another several days to two weeks because coats have to dry. Paint should wait for dry mud and primer. Rushing the coats is how joints flash through the color.",
    assistantQuestions: [
      "How do I tell Level 4 from Level 5 on a wall that is already sanded?",
      "Where should I expect cement board instead of regular drywall?",
      "What should be finished before the painter starts?",
    ],
  },
  subStages: [
    sub(
      "hang",
      "Hang the board",
      "The right board, on a house that is ready to be closed.",
      [
        item(
          "hang-board",
          "Hang board only after inspections",
          "Drywall closes the rough-in and the insulation. Those inspections come first.",
          "Screws every 12 in on ceilings and 16 in on walls, heads just below the surface without breaking the paper, after the inspections pass.",
          "Do not hang board over a failed inspection. Screws wider apart than 16 in on walls are not acceptable.",
          ["Ask for the inspection status the morning hanging starts.", "Look at a few screws: the paper should be intact."],
          ["Board is going up and the insulator is still in the next room.", "Screws have torn the face all down a wall."],
          ["Which inspections are signed as of this morning?"],
        ),
        item(
          "use-type-x",
          "Use the board the plans require",
          "Ceilings, garage separations, and some walls need a thicker or fire-rated board. Wet areas need a board that can take tile.",
          "1/2 in board on walls, 5/8 in (or sag-resistant 1/2 in) on ceilings framed 24 in apart, 5/8 in Type X on a garage ceiling under rooms, and cement or glass-mat board behind shower tile.",
          "Ordinary board on the garage separation, or paper-faced drywall behind shower tile, is not a substitute.",
          ["Look at the garage wall and ceiling.", "Look behind the tub before the surround hides it."],
          ["The shower is paper-faced drywall.", "The garage ceiling is the same half-inch board as a closet."],
          ["Where does the plan call for Type X or cement board?"],
        ),
      ],
      {
        why: [
          "Closing the walls is the point of no return for the previous stage.",
          "The wrong board in a wet room fails behind the tile, not on day one.",
        ],
        timeHint: "A few days of hanging for a whole new house; less for a remodel.",
      },
    ),
    sub(
      "finish",
      "Tape, mud, and sand",
      "The finish level should be a sentence in the contract.",
      [
        item(
          "tape-joints",
          "Tape the joints and coat them",
          "Tape and joint compound make one surface. Open seams will show through paint.",
          "Level 4: tape plus two coats on joints and three coats on screw heads, sanded smooth, with straight inside corners.",
          "One coat and a promise to \"touch it up in paint\" is not a finish.",
          ["Look along a wall with a work light.", "Corners should be ready for casing."],
          ["Tape is blistered or missing on a seam.", "The crew is painting over unfilled screws."],
          ["How many coats are included, and what finish level is that?"],
        ),
        item(
          "choose-level",
          "Name the finish level you are buying",
          "Level 3 is often enough under texture. Level 4 is the usual smooth wall. Level 5 is a skim coat for critical light.",
          "The specification names the level. If it does not, agree on one before sanding, in writing, so it is not a surprise change order.",
          "Silence in the contract is not Level 5. Get the level in an email before you argue about the wall.",
          ["Ask which rooms are Level 4 and which, if any, are Level 5.", "Look at a long wall opposite a window."],
          ["You are billed for Level 5 and the walls are a standard Level 4.", "Texture is sprayed to hide a finish that was never completed."],
          ["What finish level is in my specification?"],
        ),
      ],
      {
        why: [
          "Finish level is the drywall argument homeowners lose when it was never written down.",
          "Side light from a window shows every ridge.",
        ],
        timeHint: "Several drying cycles. Do not stack them on a wet day and call it done.",
      },
    ),
    sub(
      "prime",
      "Prime before you paint",
      "Primer evens the suction of mud and paper so the color looks like one wall.",
      [
        item(
          "sand-smooth",
          "Sand before primer, not after the color",
          "Ridges that go under primer stay under the paint. Sanding after the final color means a repaint.",
          "The finisher sands, you look with a light, then the primer goes on.",
          "Paint over dusty, ridged mud is not a punch-list item you want in every room.",
          ["Use a raking light in one room before primer.", "Dust should be vacuumed, not painted in."],
          ["Finish paint is on site and the walls are still raw mud.", "You can write your name in the dust."],
          ["Will I see the walls after sanding and before primer?"],
        ),
        item(
          "prime-before-paint",
          "Prime new drywall",
          "New drywall and joint compound absorb paint at different rates. Primer is what makes the finish coat even.",
          "A drywall primer or the paint maker's recommended first coat goes on every new surface before the color.",
          "One finish coat on raw board is not two coats. It is a shortcut.",
          ["Ask what primer is in the paint spec.", "Look for raw mud flashing through the first color coat."],
          ["The painter skips primer to save a day.", "Only the patches are primed."],
          ["Is primer included in the paint allowance?"],
        ),
      ],
      {
        why: [
          "Primer is cheaper than repainting a flashing joint.",
          "This is the handoff from the drywall crew to the painter.",
        ],
        timeHint: "A day or two after the last coat of mud is actually dry.",
      },
    ),
    sub(
      "level-five",
      "Specify a Level 5 finish where light demands it",
      "Level 5 is a skim over a Level 4 wall. It is worth discussing in a few rooms, not a requirement in every closet.",
      [
        item(
          "specify-level-five",
          "Choose rooms for a Level 5 skim",
          "Long walls, dark colors, and windows that throw light across the surface are where Level 4 joints show.",
          "Name those rooms in writing if you want the skim, and confirm the price before the finisher leaves.",
          "You can skip Level 5 and still have a proper Level 4 wall. Do not skip it and then expect a skim for free.",
          ["Stand at the window and look down the wall.", "List rooms before the crew prices “the whole house.”"],
          ["A whole-house Level 5 change order appears after the walls are already painted.", "The skim is only in the sample corner."],
          ["What is the price difference for Level 5 in the main rooms only?"],
        ),
      ],
      {
        optional: true,
        why: [
          "Level 4 is a normal painted finish. Level 5 is an upgrade for critical light.",
          "Paying for it everywhere is a budget choice, not a code item.",
        ],
        timeHint: "An extra coat and dry time in the rooms you list.",
      },
    ),
  ],
};
