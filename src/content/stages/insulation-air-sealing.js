import "server-only";
import { item, sub } from "../define";

export const stage = {
  slug: "insulation-air-sealing",
  brief: {
    happens:
      "Gaps are sealed, then insulation is installed in the walls, floors, and attic to the level the energy code expects for your climate zone. Many jurisdictions inspect this before drywall.",
    why: [
      "Air leaks waste more comfort than an extra inch of insulation in the wrong place.",
      "The insulation you can see today is the insulation you will have. Drywall covers the thin spots.",
      "Energy-code inspections fail jobs that looked “mostly insulated.”",
    ],
    best: "Big holes sealed first, then insulation at or above your zone's numbers (R-49 to R-60 in most attics), attic depth markers every 300 sq ft, and a blower-door result of 3 ACH50 or less (5 in zones 1–2).",
    minimum:
      "The insulation inspection passes before drywall, with no gaps or compressed batts, the rim joist insulated like the walls, and the attic hatch insulated and weatherstripped.",
    checklist: [
      "Confirm the climate zone the permit used.",
      "Look at the attic: depth should be even, not kicked aside at the eaves.",
      "Find the rim joist. It should be sealed and insulated, not left as bare wood.",
      "Check that bath fans and recessed lights are rated for the insulation around them.",
      "Do not hang drywall until the insulation inspection is signed, if one is required.",
    ],
    redFlags: [
      "Batts are compressed behind wires so the printed R-value is no longer true.",
      "The attic hatch is an uninsulated hole.",
      "Spray foam is sold as a cure-all with no thickness called out.",
      "Drywall is starting in rooms that have not been inspected.",
    ],
    questions: [
      "What R-values did the energy forms for this permit use?",
      "Is a blower-door test required here, or only an insulation inspection?",
      "Who pays if the insulation fails inspection: the builder, or a change order to me?",
    ],
    materials: [
      "Fiberglass batts are usually the lowest cost and only perform if they are cut to fit, not stuffed. Cellulose fills odd cavities and settles a little over time. Spray foam seals air and costs more; open-cell and closed-cell are different products with different thicknesses for the same R-value.",
      "A higher R-value than the code minimum is a comfort and bill trade-off, not a code requirement. The plans and the IECC climate zone set the minimum. Going beyond that is a choice with a price, not a rule this guide imposes.",
      "Faced batts can be a vapor retarder. In some climates that facing belongs on a particular side of the wall. Follow the plan for your zone rather than a national habit.",
    ],
    duration:
      "Often a few days of air sealing and insulation, then the inspection. Drywall should not be scheduled on top of an uninspected house. A failed inspection resets the drywall date.",
    assistantQuestions: [
      "What are the big air leaks I should look for before insulation?",
      "How do I compare fiberglass, cellulose, and spray foam without a brand pitch?",
      "What should a passed insulation inspection mean for the next draw?",
    ],
  },
  subStages: [
    sub(
      "air-seal",
      "Air seal before you insulate",
      "Insulation does not fix a hole. Seal the holes first.",
      [
        item(
          "seal-penetrations",
          "Seal the big holes",
          "Wiring, plumbing, and ducts punch through the top and bottom plates. Those holes are air paths into the attic and the outside.",
          "Plate holes, chases and window gaps are sealed, fireblocking is at every floor and ceiling and every 10 ft in tall walls, and the attic hatch is insulated and weatherstripped.",
          "A house with open chases into the attic is not ready for insulation.",
          ["Look up from a closet or the attic at the top plates.", "Check the attic hatch for weatherstrip."],
          ["You can see daylight at the top plate.", "The chimney or flue chase is an open shaft with no seal."],
          ["What is the air-sealing scope in this contract, and is it a separate allowance?"],
        ),
        item(
          "seal-rim",
          "Seal and cover the rim joist",
          "The rim joist is the band at the edge of the floor. It is a long, cold, leaky line if it is left bare.",
          "The rim is air sealed and insulated in the way the plans show, often with foam or a fitted batt that actually fills the bay.",
          "Bare rim joists in a conditioned house are not an acceptable leftover.",
          ["Walk the basement or crawl and look at the band.", "Ask what product is specified there."],
          ["The rim is unfinished and drywall upstairs is about to start.", "Batts are stuffed in and falling out."],
          ["How is the rim joist detailed on the energy plans?"],
        ),
      ],
      {
        why: [
          "Air leaks around insulation, they do not wait for it.",
          "These holes are quick to seal now and invisible later.",
        ],
        timeHint: "A day or two before the insulation crew, or the same contractor if the scope includes both.",
      },
    ),
    sub(
      "insulate",
      "Install the insulation",
      "The product and the installed thickness should match the energy forms.",
      [
        item(
          "install-cavity",
          "Fill the cavities without crushing them",
          "A batt printed R-19 does not deliver that if it is compressed behind wires and boxes.",
          "Batts are split around wires and fill the cavity with no gaps, and blown attic insulation reaches its depth with a marker every 300 sq ft.",
          "Gaps, compressed batts, or an attic with no depth markers are not a finished job.",
          ["Look behind a few outlet boxes.", "In the attic, read the depth markers."],
          ["Batts stop short of the top plate.", "Attic insulation is kicked away from the eaves and piled in the middle only."],
          ["What installed R-value are we supposed to see in the attic and in the walls?"],
        ),
        item(
          "check-r-value",
          "Check the R-values for your climate zone",
          "The IECC sets insulation levels by climate zone, and your city may amend them. The permit forms are the number that matters.",
          "The installed attic and wall R-values meet the numbers for your climate zone and the permit's energy form.",
          "\"We always do R-38\" is not a check. Compare the installed numbers with your zone's minimums.",
          ["Read the climate zone off the permit if it is printed.", "Compare one attic number to the installed depth."],
          ["The installer cannot say what R-value was sold.", "A zone 5 house is insulated like a mild coastal house with no explanation."],
          ["Which climate zone is this permit in, and what R-values did you submit?"],
        ),
      ],
      {
        why: [
          "This is the energy performance you paid for, and it is about to be covered.",
          "A wrong climate-zone assumption is a failed inspection, not a style choice.",
        ],
        timeHint: "A few days for a typical house.",
      },
    ),
    sub(
      "inspect",
      "Pass the insulation inspection",
      "Where the city looks at insulation, they look before drywall.",
      [
        item(
          "schedule-energy",
          "Schedule the insulation inspection",
          "Many jurisdictions inspect insulation and the air barrier before the walls close. Yours may combine it with another visit. Ask.",
          "The inspection is booked, and corrections are done before drywall starts.",
          "Do not hang board on a failed or skipped inspection.",
          ["Ask what this city inspects at this stage.", "Get the result in writing or online."],
          ["Drywall is delivered and no inspection is on the calendar.", "Failed items are being covered."],
          ["Does this city inspect insulation separately?"],
        ),
        item(
          "photo-before-cover",
          "Photograph the open insulation",
          "Photos are your record if a room is cold later and nobody remembers what was in the wall.",
          "Photograph attic depth, the rim, and a few typical walls, including behind a tub if one is on an exterior wall.",
          "A few phone photos are enough. No photos is how disputes become stories.",
          ["Shoot the attic markers.", "Shoot one exterior wall before the board covers it."],
          ["The crew will not let you in, and drywall starts in the morning.", "Exterior tub walls are already closed with no insulation visible."],
          ["Can I walk it the afternoon before drywall?"],
        ),
      ],
      {
        why: [
          "The inspection is the gate to drywall.",
          "Photos are cheap evidence for a later warranty conversation.",
        ],
        timeHint: "One inspection cycle. Build the city's lead time into the schedule.",
      },
    ),
    sub(
      "blower-door",
      "Ask about a blower-door test",
      "A blower-door test measures how leaky the finished shell is. Energy codes from the 2012 edition on require it for new homes in most states; additions and renovations often do not.",
      [
        item(
          "schedule-blower",
          "Get a blower-door number",
          "A tester seals a fan into an exterior door, pulls air out of the house, and reports leakage as air changes per hour at 50 pascals (ACH50). Lower is tighter.",
          "The test is booked near the end of the build, and an early test before drywall is used to find leaks while they are still easy to seal. The report shows a number below the limit on the permit.",
          "Where the permit requires a test, a written report under the limit is required before final. Where it does not, skipping it does not skip the insulation inspection.",
          ["Ask whether the permit lists a leakage target, such as 3 or 5 ACH50.", "Ask for a test before drywall too, so leaks can still be fixed cheaply."],
          ["A required test is missing from the schedule.", "Someone quotes a pass without a report."],
          ["Is a blower-door test required for this permit, or optional?"],
        ),
      ],
      {
        optional: true,
        why: [
          "Where the test is not required, it is a paid diagnostic, not a code step.",
          "Where it is required, it is not optional. Confirm that on the permit before you skip it.",
        ],
        timeHint: "A few hours, usually later in the build if the code wants a final number.",
      },
    ),
  ],
};
