import "server-only";
import { item, sub } from "../define";

export const stage = {
  slug: "dry-in",
  brief: {
    happens:
      "The roof gets underlayment and the roofing, the walls get a weather-resistive barrier, and windows and exterior doors are set and flashed. “Dried in” means rain is kept out of the framing, not merely that a tarp is on the ridge.",
    why: [
      "Wet framing and wet sheathing become mold and swollen subfloors before the finishes start.",
      "Window leaks are a flashing problem. They are miserable to fix after siding and drywall.",
      "This is when the house can safely move to rough-in. Starting MEP in an open roof wastes the rough-in inspection.",
    ],
    best: "Underlayment lapped 2 in (two layers below a 4:12 pitch), at least 4 nails per shingle, drip edge on every eave and rake, house wrap lapped 2 in across and 6 in up, and windows flashed sill first, then sides, then head.",
    minimum:
      "The roof sheds water, kick-out flashing sits wherever a roof edge meets a wall, house wrap laps upper over lower with no open cuts, and no window or door hole is left open overnight.",
    checklist: [
      "Walk the roof edge and look for kick-out flashing where a roof meets a wall.",
      "Check that the weather barrier laps over the window flashing, not behind it at the sill.",
      "Confirm windows are the ones in the order: size, tempered glass where required, and the energy label you bought.",
      "Look at exterior door sills for a pan or a slope to the outside.",
      "Ask which draw, if any, is tied to dry-in, and what “dry-in” means in the contract.",
    ],
    redFlags: [
      "Windows are nailed in with no sill flashing.",
      "House wrap is cut around the window and left open.",
      "The roof underlayment is torn and the crew has moved on.",
      "A change order appears for “upgraded windows” you thought were in the allowance.",
    ],
    questions: [
      "What does the contract mean by dried in, and which inspection comes with it?",
      "Are the windows an allowance? What model does that allowance actually buy?",
      "Who repairs leaks found before drywall: you, or the builder, under the contract?",
    ],
    materials: [
      "Architectural asphalt shingles are the common house roof. Metal costs more, sheds snow differently, and needs details the installer actually knows. The trade-off is first cost versus the warranty the manufacturer will honor if the install matches their sheet.",
      "A house wrap and a fluid-applied weather barrier both can work. Fluid-applied costs more and covers odd shapes. Wrap is faster and depends on the laps and the tape.",
      "Vinyl windows usually cost less than fiberglass or clad wood. The useful comparison is the energy label, the frame stiffness, and the warranty, not the brand slogan.",
    ],
    duration:
      "Often one to three weeks after the frame is sheathed, if windows are on site. Window lead times, not the crew, are the usual delay. Rough-in should wait until the building is actually keeping rain out.",
    assistantQuestions: [
      "What does a correct window flashing sequence look like?",
      "How do I tell an allowance window from the window on the allowance sheet?",
      "What should be done before I call the house dried in?",
    ],
  },
  subStages: [
    sub(
      "dry-in-roof",
      "Dry in the roof",
      "Underlayment first, then the roofing that the plans name.",
      [
        item(
          "install-underlayment",
          "Install underlayment before the rain",
          "Underlayment is the layer under the shingles. It is what protects the sheathing if the shingles are a day behind.",
          "Underlayment lapped 2 in at horizontal seams and 4 in at ends, two layers on roofs between 2:12 and 4:12, and an ice barrier from the eave to 24 in inside the wall where ice dams happen.",
          "At least the installed area is lapped and fastened before rain. Shingles on a roof flatter than 2:12 are not acceptable.",
          ["Look at valleys and the eaves.", "Ask whether this climate expects ice-barrier membrane."],
          ["Felt is torn and flapping.", "The crew left the ridge open."],
          ["What underlayment did the roofing spec call for?"],
          {
            variants: [
              {
                // Warm zones: ice dams do not happen, so talk about what does matter there.
                when: { maxZone: 3 },
                set: {
                  best: "Underlayment lapped 2 in at horizontal seams and 4 in at ends, two layers on roofs between 2:12 and 4:12, and metal drip edge at the eaves and rakes. In high-wind areas, the sealed or high-wind underlayment the plans call for.",
                  howToCheck: ["Look at valleys and the eaves.", "Check for drip edge along the eaves and rakes before shingles go on."],
                },
              },
              {
                // Cold zones: the ice barrier is expected, so check for it directly.
                when: { minZone: 5 },
                set: {
                  best: "Underlayment lapped 2 in at horizontal seams and 4 in at ends, two layers on roofs between 2:12 and 4:12, and self-adhering ice-barrier membrane from the eave edge to at least 24 in inside the exterior wall line.",
                  howToCheck: ["Look at valleys and the eaves.", "Measure the ice-barrier membrane: from the eave edge to at least 24 in inside the wall below."],
                },
              },
            ],
          },
        ),
        item(
          "install-shingles",
          "Install the roofing on the spec",
          "The roofing type, color, and manufacturer warranty are part of what you bought. A different shingle is a substitution.",
          "The shingle line on the selection sheet, at least 4 nails per shingle (6 in high wind), nails at least 3/4 in into the deck, and drip edge on every eave and rake.",
          "Fewer than 4 nails per shingle, or a cheaper line with no credit on a change order, is not acceptable.",
          ["Compare a bundle label to the selection.", "Look for step flashing where a roof runs into a wall."],
          ["Bundles on the roof are a different product than the allowance.", "Flashing is a smear of sealant instead of metal."],
          ["If the shingle changes, where is the credit on the change order?"],
        ),
      ],
      {
        why: [
          "The frame is lumber. It should not spend weeks in the rain.",
          "Roofing substitutions are a common allowance dispute.",
        ],
        timeHint: "Days, once sheathing is nailed and the weather allows.",
      },
    ),
    sub(
      "wrap-walls",
      "Wrap the walls",
      "The weather-resistive barrier goes on the sheathing, under the siding.",
      [
        item(
          "install-wrb",
          "Lap the weather barrier so water sheds out",
          "House wrap or a coated sheathing is the drainage plane behind the siding. Upper layers lap over lower layers, like shingles.",
          "House wrap lapped at least 2 in at horizontal seams and 6 in at vertical seams, upper over lower, taped where the maker requires.",
          "Reverse laps or laps under 2 in are not a weather barrier. They are a sheet stapled to a wall.",
          ["Look at a horizontal seam: the upper sheet should cover the lower one.", "Check that fasteners are the ones the maker allows."],
          ["Seams are open and the siding crew is starting.", "The wrap is cut and flapping at the base of the wall."],
          ["Is this wrap or a fluid-applied barrier, and what did the spec say?"],
        ),
        item(
          "tape-seams",
          "Tape seams and repair cuts",
          "Every cut for a hose bib or a light is a hole unless it is flashed.",
          "Penetrations are flashed or taped in the sequence the wrap maker publishes. Tears are patched before siding.",
          "A few taped seams and a plan for the rest is not done. Siding should not cover open cuts.",
          ["Walk one wall and look for untaped cuts.", "Ask who patches damage the siding crew makes."],
          ["Siding is going on over torn wrap.", "Penetrations are just stuffed with spray foam from inside."],
          ["Who owns tears in the wrap once siding starts?"],
        ),
      ],
      {
        why: [
          "Siding is not the waterproof layer. The barrier behind it is.",
          "This work is hidden the day the siding goes up.",
        ],
        timeHint: "A few days, coordinated with window installation.",
      },
    ),
    sub(
      "openings",
      "Set windows and exterior doors",
      "The units you ordered, set square, with a pan at the sill.",
      [
        item(
          "set-windows",
          "Set the windows you ordered",
          "Window size, tempering, and the energy performance on the label are what the energy code and the allowance are about.",
          "Windows match the order, are shimmed square on a sloped sill pan, use tempered glass within 24 in of doors, and each bedroom has an escape window of at least 5.7 sq ft.",
          "A bedroom window with less than 5.7 sq ft open (5.0 on the ground floor) or a sill higher than 44 in is a code failure, not a choice.",
          ["Read the label on the glass.", "Look for a sill pan, not only a bead of sealant."],
          ["Openings are covered with plastic and called dried in.", "Labels do not match the window schedule."],
          ["Which window series does the allowance include?"],
        ),
        item(
          "set-exterior-doors",
          "Set exterior doors so the sill drains",
          "An exterior door sill should shed water to the outside. A level or back-pitched sill brings rain indoors.",
          "Doors match the schedule, the main exit is at least 32 in clear and 78 in tall, the outside landing is at least 36 in deep, and the garage door to the house is solid or rated.",
          "A sill that holds water, or a landing more than 1-1/2 in below the threshold, is not acceptable.",
          ["Spray a bottle of water at the sill and see where it goes.", "Check the swing against the plan."],
          ["The sill is flat and caulked only on the inside.", "The door is a different size than the schedule."],
          ["Is this door in the allowance, or is it a change order?"],
        ),
      ],
      {
        why: [
          "Windows and doors are both a leak path and a place allowances go wrong.",
          "You can still see the flashing. Siding will cover it.",
        ],
        timeHint: "Depends on delivery. The install itself is days, not weeks.",
      },
    ),
    sub(
      "flash",
      "Flash every opening",
      "Flashing is the sequence, not a tube of sealant.",
      [
        item(
          "flash-sills",
          "Flash the sill before the window",
          "Water that gets past the siding has to get back out at the sill. That path is built before the window is set.",
          "Sill flashing goes in first, then the window, then jambs, then the head flashing, with the weather barrier lapped over the head.",
          "Sealant as the only flashing is not the sequence. If the crew cannot describe the order, pause.",
          ["Ask the installer to show one opening before it is covered.", "The head flashing should be under the wrap above it."],
          ["The window is installed and flashing is being added on the outside afterward.", "No sill pan on a wide opening."],
          ["Can you show the flashing order on one window before the siding covers it?"],
        ),
        item(
          "kickout-flashing",
          "Add kick-out flashing where a roof meets a wall",
          "Where a roof dies into a sidewall, water needs a kick-out so it does not run behind the siding.",
          "Metal kick-out flashing is at those intersections, tied into the step flashing and the weather barrier.",
          "Caulk in that corner is not kick-out flashing.",
          ["Walk the eaves and find every roof-to-wall joint.", "Look for a metal piece that throws water into the gutter."],
          ["The joint is only caulked.", "Step flashing is missing behind the siding."],
          ["Where are the roof-to-wall intersections on this house?"],
        ),
      ],
      {
        why: [
          "Most window leaks blamed on the window are flashing leaks.",
          "Kick-outs are small pieces and large repair bills.",
        ],
        timeHint: "Same days as the windows. Do not let siding get ahead of it.",
      },
    ),
  ],
};
