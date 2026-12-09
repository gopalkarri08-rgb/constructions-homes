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
          "Joists match the plan's size and spacing, bear at least 1-1/2 in on wood or steel (3 in on concrete), and sit in hangers rated for them with every nail hole filled.",
          "No notch deeper than 1/6 of the joist, none in the middle third of the span, and no hole bigger than 1/3 of the joist depth.",
          ["Measure spacing at a few bays.", "Look for hangers that are fully nailed, not tacked."],
          ["Joists are notched over a beam in a way the plan does not show.", "A bearing wall below does not line up with the beam above."],
          ["What joist size and spacing does the plan show for this room?"],
        ),
        item(
          "check-subfloor",
          "Glue and nail the subfloor",
          "The subfloor is the base for finished flooring. Squeaks usually start here, not in the hardwood.",
          "19/32 in panels on joists 16 in apart (23/32 in at 24 in), glued, nailed every 6 in on edges and 12 in in the middle, with about 1/8 in gaps between panels.",
          "Nails at least every 6 in on edges and 12 in in the field. Loose or bouncy panels are not ready.",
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
          "Exterior studs match the plan, are reasonably straight, and sit on pressure-treated plates wherever wood touches concrete.",
          "No bearing-stud notch deeper than 25% of its width or hole wider than 40%, and a steel plate where a pipe or wire is within 1-1/4 in of the face.",
          ["Look at the bottom plate where it meets concrete.", "Measure a stud: 2x4 and 2x6 are easy to tell apart."],
          ["Exterior walls were switched from 2x6 to 2x4 without a plan change.", "Plates on the slab are untreated."],
          ["Did the plans call for 2x4 or 2x6 exterior walls?"],
        ),
        item(
          "check-spacing",
          "Check stud spacing",
          "Spacing of 16 or 24 inches on center is a structural and a sheathing decision. Wider spacing needs the members the plan sized for it.",
          "Studs at 16 in on center under floors (24 in only under a roof), with doubled top plates whose splices are at least 24 in apart.",
          "Spacing never wider than the plan. Walls carrying a floor above at more than 16 in on center are not acceptable.",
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
        timeHint: "Most of a week for a whole new house; less for an addition or remodel.",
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
          "Braced wall panels at least 48 in long, the first within 10 ft of each end of the wall line, edge nails every 6 in, and every hold-down on the plan bolted.",
          "If you cannot find a hold-down the plan shows, or panel edges are nailed wider than 6 in, stop before the wall is covered.",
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
          "Trusses at the layout's spacing (usually 24 in), bearing fully on the wall, braced as the truss sheet shows, with no cuts.",
          "No truss is cut, notched or drilled without the truss engineer's written repair. Rafters still match the plan's size and spacing.",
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
          "7/16 in OSB or 15/32 in plywood on walls, 7/16 in on a roof framed 24 in apart with clips between, edges on framing, and about 1/8 in gaps.",
          "Do not accept a thinner panel than the plan names. Panel edges that float between framing are not acceptable.",
          ["Read the stamp on a sheet.", "Edges should land on framing, not float."],
          ["Roof sheathing is a thinner grade than the plan.", "Sheets are butted tight with no gap in wet weather."],
          ["What sheathing thickness is on the structural plan?"],
        ),
        item(
          "nail-schedule",
          "Follow the nail schedule",
          "Nail size and spacing are how sheathing actually holds. Shear walls use a tighter pattern than ordinary walls.",
          "8d nails every 6 in on panel edges and 12 in in the field (6 in everywhere in high-wind areas), heads flush with the panel.",
          "Nails no wider apart than the plan's schedule. Staples or nails driven through the face are not a match.",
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
