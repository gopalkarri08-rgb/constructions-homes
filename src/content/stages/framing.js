import "server-only";
import { item, sub } from "../define";

export const stage = {
  slug: "framing",
  brief: {
    happens:
      "The floor system, exterior and interior walls, headers over openings, shear walls, fire blocking, and the roof structure go up. Walls are typically 2x4 or 2x6 studs at 16 or 24 inches on center, with sheathing and a nail pattern the plans specify.",
    why: [
      "Framing is the skeleton. Drywall and siding hide a missing strap or a header that is too small.",
      "Shear walls and hold-downs are what keep the house standing in wind. They are not trim.",
      "The framing draw is a common payment point. It should follow a passed framing inspection, not the day the roof trusses arrive.",
    ],
    best: "Studs 16 in on center under floors (24 in only under a roof), doubled top plates with splices 24 in apart, braced wall panels at least 48 in long, sheathing nailed every 6 in on edges, and the frame inspection passed before insulation.",
    minimum:
      "No bearing-stud notch deeper than 25% or hole wider than 40%, no joist notch deeper than 1/6 or hole bigger than 1/3, every truss uncut and strapped, and nothing covered before the frame inspection.",
    checklist: [
      "Compare a few wall heights and window openings to the plans.",
      "Check stud spacing: 16 or 24 inches on center, as drawn.",
      "Look for headers, king studs, and jack studs at every opening.",
      "Find the shear walls and the hold-downs the plans mark.",
      "Look in the attic or at the trusses for the bracing the truss sheet requires.",
      "Hold the framing draw until the framing inspection passes.",
    ],
    redFlags: [
      "A beam or header is swapped for a smaller member to save a trip to the yard.",
      "Shear-wall nailing is sparse, or the hold-down was cut because it was in the way.",
      "Trusses are cut or notched on site.",
      "You are asked to pay for “framing complete” while windows of the frame are still open and no inspection is booked.",
    ],
    questions: [
      "Which inspection must pass before the framing draw?",
      "If a header size changes, is that a written change order against the structural plan?",
      "Who is allowed to walk the frame with me: my owner's representative, or only your superintendent?",
    ],
    materials: [
      "Stud grade lumber and a higher structural grade are not the same board. The plans name the species and grade for beams and headers. A cheaper stud in a header location is a structural swap.",
      "OSB sheathing is common and usually less expensive than plywood. Plywood costs more and handles moisture a bit more forgivingly during a long dry-in. Both should be the thickness and span rating the plans call for.",
      "2x6 exterior walls at 16 inches on center leave more room for insulation than 2x4 walls. The trade-off is lumber cost and a slightly thicker wall, not a different house shape.",
    ],
    duration:
      "A straightforward custom home frame often takes two to six weeks, longer with a complex roof. Roof sheathing and the weather-resistive barrier should follow quickly so the lumber does not sit in the weather.",
    assistantQuestions: [
      "What should I photograph on shear walls before they are covered?",
      "How do I read a truss bracing sheet without a framing background?",
      "What is a fair condition for releasing the framing draw?",
    ],
  },
  subStages: [
    sub(
      "build-the-floor",
      "Build the floor system",
      "Joists or floor trusses, and a subfloor that is flat enough to finish later.",
      [
        item(
          "check-joists",
          "Check joist size and spacing",
          "Floor joists set the span and the stiffness of the floor you will walk on. The plans name the size, spacing, and direction.",
          "Match depth, spacing, and any beams to the plan. Hangers should be the ones the hardware maker rates for that joist, with the nails the hanger calls for.",
          "Do not accept a shallower joist because it was what the yard had in stock.",
          ["Measure spacing at a few bays.", "Look for hangers that are fully nailed, not tacked."],
          ["Joists are notched over a beam in a way the plan does not show.", "A bearing wall below does not line up with the beam above."],
          ["What joist size and spacing does the plan show for this room?"],
        ),
        item(
          "check-subfloor",
          "Glue and nail the subfloor",
          "The subfloor is the base for finished flooring. Squeaks usually start here, not in the hardwood.",
          "Panels are glued and fastened on the schedule the plans or the panel stamp imply, with edges supported.",
          "A subfloor that is fastened, even if the glue was skipped, is the least you should see. Loose panels are not ready.",
          ["Walk it. Panels should not bounce at the seams.", "Look at the stamp for thickness."],
          ["Seams fall between joists with no blocking.", "Panels are only tacked, to be nailed “later.”"],
          ["Is this the subfloor thickness on the plan?"],
        ),
      ],
      {
        why: [
          "A bouncy floor is expensive to fix after cabinets and finishes are in.",
          "Joist size is a structural choice, not a finish choice.",
        ],
        timeHint: "The first several days of the frame.",
      },
    ),
    sub(
      "stand-walls",
      "Stand the walls",
      "Stud size and spacing are on the plans, usually 16 or 24 inches on center.",
      [
        item(
          "check-studs",
          "Check stud size against the plans",
          "Exterior walls are commonly 2x4 or 2x6. The plans pick one. Mixing them changes insulation depth and window details.",
          "Exterior studs match the plan, are reasonably straight, and bear on the plate. Treated lumber is used where wood touches concrete.",
          "Do not accept untreated plates on a concrete slab.",
          ["Look at the bottom plate where it meets concrete.", "Measure a stud: 2x4 and 2x6 are easy to tell apart."],
          ["Exterior walls were switched from 2x6 to 2x4 without a plan change.", "Plates on the slab are untreated."],
          ["Did the plans call for 2x4 or 2x6 exterior walls?"],
        ),
        item(
          "check-spacing",
          "Check stud spacing",
          "Spacing of 16 or 24 inches on center is a structural and a sheathing decision. Wider spacing needs the members the plan sized for it.",
          "Measure a run of studs. Spacing should match the plan, with extra studs at corners and openings as drawn.",
          "A wall that is obviously spaced wider than the plan is not ready to sheath.",
          ["Hook a tape on a few bays.", "Corners should be built so drywall and sheathing both have a nailer."],
          ["Studs were spread to save lumber.", "A corner has no nailer for drywall."],
          ["Is this wall 16 inches or 24 inches on center on the plan?"],
        ),
      ],
      {
        why: [
          "Wall size sets how much insulation you can actually install later.",
          "Spacing mistakes are visible now and hidden after sheathing and drywall.",
        ],
        timeHint: "Most of a week on a typical custom home.",
      },
    ),
    sub(
      "headers-and-shear",
      "Install headers and shear walls",
      "Openings and the walls that resist wind are drawn for a reason.",
      [
        item(
          "check-headers",
          "Check headers over openings",
          "A header carries the load above a window or door. The plan sizes it. A smaller header sags.",
          "Every opening has the header, jack studs, and king studs the plan shows. Point loads land on a stud or a post, not on mid-span of a plate.",
          "Do not let a site-built header replace an engineered one unless the engineer approves it in writing.",
          ["Read the header size off the plan at a wide opening.", "Look for crushing where a beam bears."],
          ["A wide slider has a single 2x header.", "An engineered beam was swapped for ordinary lumber."],
          ["What header is specified over the widest opening?"],
        ),
        item(
          "check-shear",
          "Check shear walls and hold-downs",
          "Shear walls are the plywood or OSB panels, nailed on a pattern, that resist racking. Hold-downs tie them to the foundation.",
          "Find the shear walls on the structural plan. Nailing should be the tight pattern the plan shows, and hold-downs should be bolted, not missing.",
          "If you cannot find the hold-downs the plan shows, stop before the wall is covered.",
          ["Ask the superintendent to point to each shear wall.", "Look at nail spacing on those panels versus a regular wall."],
          ["Hold-downs were cut off.", "Shear panels are nailed like ordinary sheathing."],
          ["Can you show me the shear-wall nailing and the hold-downs on this elevation?"],
        ),
      ],
      {
        why: [
          "These are the pieces that matter in a storm, and they disappear behind finishes.",
          "A smaller header is a common, quiet substitution.",
        ],
        timeHint: "Checked before sheathing hides the nails and the hardware.",
      },
    ),
    sub(
      "set-the-roof",
      "Set trusses or rafters",
      "The roof structure is engineered. It is not a place for field cuts.",
      [
        item(
          "check-trusses",
          "Set trusses to the layout",
          "Trusses arrive with a layout and a bracing sheet. They are designed as a unit.",
          "Trusses are spaced as drawn, bearing fully on the wall, and braced the way the truss sheet shows. The crew does not cut chords or webs.",
          "If the roof is stick-framed rafters, the size and spacing still have to match the plan.",
          ["Look at the bracing sheet on site, not in the truck.", "Check that trusses bear on the wall, not past it with a huge overhang the plan did not show."],
          ["A truss was cut to make room for a duct.", "Bracing is “coming later” after the sheathing is on."],
          ["Who approves a cut truss: the truss engineer, in writing?"],
        ),
        item(
          "check-bracing",
          "Install the bracing the sheet requires",
          "Permanent bracing is part of the truss design. Without it the roof can move as a group.",
          "Bottom-chord and web bracing shown on the sheet is in place before insulation covers the attic.",
          "Temporary braces that are about to be removed are not a substitute for the permanent ones.",
          ["Compare one bay to the bracing diagram.", "Photograph it before insulation."],
          ["The attic has no continuous bracing and insulation is scheduled.", "Gable ends are unbraced."],
          ["Is the bracing on the truss sheet installed, or only the temporary braces?"],
        ),
      ],
      {
        why: [
          "A cut truss is no longer the truss that was engineered.",
          "Bracing is invisible after insulation and drywall.",
        ],
        timeHint: "A few days once walls are ready to carry the roof.",
      },
    ),
    sub(
      "sheath-the-frame",
      "Sheath the walls and roof",
      "Sheathing closes the frame and, on shear walls, is part of the structure.",
      [
        item(
          "hang-sheathing",
          "Hang the sheathing the plans name",
          "Wall and roof sheathing is usually OSB or plywood of a stated thickness. The stamp shows the span rating.",
          "Use the thickness on the plans, with vertical edges landing on studs or rafters, and leave the small gaps the panel maker wants so the sheets can move.",
          "Do not accept a thinner panel because it was left over from another job.",
          ["Read the stamp on a sheet.", "Edges should land on framing, not float."],
          ["Roof sheathing is a thinner grade than the plan.", "Sheets are butted tight with no gap in wet weather."],
          ["What sheathing thickness is on the structural plan?"],
        ),
        item(
          "nail-schedule",
          "Follow the nail schedule",
          "Nail size and spacing are how sheathing actually holds. Shear walls use a tighter pattern than ordinary walls.",
          "Nails match the schedule, are not overdriven through the face, and are tighter at shear-wall edges.",
          "Staples or a sparse nail pattern are not a match for a plan that shows nails at a stated spacing.",
          ["Look at edge nailing on a shear wall.", "Overdriven nails that blow through the panel do not count."],
          ["Nail heads are buried deep in the panel.", "The crew is using a wider spacing everywhere to save time."],
          ["What edge spacing does the plan show on shear walls?"],
        ),
      ],
      {
        why: [
          "Sheathing is both a cover and, in places, the brace for the house.",
          "The dry-in stage should start as soon as the roof can take underlayment.",
        ],
        timeHint: "Overlaps the end of framing. Do not leave the frame open to weeks of rain.",
      },
    ),
  ],
};
