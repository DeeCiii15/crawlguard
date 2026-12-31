import type { Service } from "./services";

/**
 * Google Business Profile services that need their own URLs.
 * Each one belongs to exactly one category in categories.ts.
 */
export const EXTRA_SERVICES: Service[] = [
  {
    slug: "crawl-space-repair",
    name: "Crawl Space Repair",
    group: "moisture",
    gbpCategory: "Waterproofing service",
    gbpDescription:
      "Crawl space repair in Florence, SC for a specific failure under the house: a torn liner, an open vent, fallen insulation, or a gap at a pier, when a full encapsulation is more than the space needs.",
    metaTitle: "Crawl Space Repair in Florence, SC",
    metaDescription:
      "Crawl space repair in Florence, SC. Fix the liner, vents, insulation, or gaps that failed, and say clearly when the crawl space needs a full encapsulation instead.",
    h1: "Crawl Space Repair in Florence, SC",
    lede: "Repair the part of the crawl space that failed, when a full encapsulation is more than the house needs.",
    intro: [
      "Crawl space repair is the waterproofing work that fixes one failure under the house. A liner that tore, a vent that was never sealed, insulation that fell onto the soil, a gap around a pier, or a dehumidifier that quit. The repair matches that failure. It does not turn every visit into a new system.",
      "A lot of Florence crawl spaces already have a partial liner from a pest treatment or an earlier repair. The plastic is off the piers, the seams are open, and the soil is exposed again. Putting that layer back into a continuous cover, and closing the vents that are feeding humid air, is a repair. If the inspection shows the walls, the standing water, and the humidity all need attention, encapsulation is the honest scope, and we say that before any work starts.",
    ],
    localHeading: "The repairs we see under Florence houses",
    local: [
      "In the older blocks around downtown Florence, and in Quinby just outside town, a lot of crawl spaces have been visited before. Someone laid thin plastic, hung insulation, or set a household dehumidifier under the house. Years of humid Pee Dee air and the occasional storm pulled that work apart.",
      "The repair starts with what is actually broken. A torn sheet along one wall is not the same job as a crawl space that floods and has never been sealed. The inspection is what keeps those from being sold as the same project.",
    ],
    signsHeading: "Signs the crawl space needs a repair, not a new system",
    signs: [
      "Plastic that is torn, bunched, or pulled off the piers",
      "A vent that was supposed to be closed and is open again",
      "Insulation hanging down or lying on the ground",
      "A gap at a pipe, a pier, or the foundation wall where the seal was never finished",
      "A dehumidifier under the house that is off, full, or no longer draining",
      "A musty smell that came back after earlier crawl space work",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "An inspection of the existing work",
        body: "We look at the liner, the vents, the insulation, and any machine already under the house. Moisture readings show whether the failure is local or whether the whole space is still wet.",
      },
      {
        title: "The repair that matches the failure",
        body: "Torn liner is replaced and sealed. Open vents are closed. Fallen insulation is removed or refit where it still belongs. Gaps at piers and penetrations are sealed. A dead dehumidifier is repaired or replaced if that is the piece that failed.",
      },
      {
        title: "A straight answer if the repair is not enough",
        body: "If water is entering, or the space was never really sealed, we say so. Encapsulation, drainage, and structural repair are separate services. A patch is not offered as a substitute for them.",
      },
    ],
    photoShot:
      "A torn crawl space liner pulled off a pier in a Florence house, then the same pier wrapped and sealed after the repair.",
    bridgesHeading: "When a repair is the whole job",
    bridges: [],
    faqs: [
      {
        q: "When is crawl space repair enough in Florence?",
        a: "When the crawl space was already in decent shape and one part failed: a torn liner, an open vent, fallen insulation, or a dehumidifier that stopped. If the space was never sealed, or it takes on water, repair is the wrong scope.",
      },
      {
        q: "Is crawl space repair the same as encapsulation?",
        a: "Encapsulation is a full seal of the ground and walls, closed vents, and humidity control. Repair fixes a specific failure in a space that does not need that whole system. The inspection decides which one your house needs.",
      },
      {
        q: "Can you repair a crawl space that has standing water?",
        a: "Standing water is a drainage problem. We do not patch a liner over water that is still coming in. Drainage is scoped on its own, and waterproofing follows once the water has a way out.",
      },
    ],
    related: [],
  },
  {
    slug: "crawl-space-moisture-control",
    name: "Crawl Space Moisture Control",
    group: "moisture",
    gbpCategory: "Waterproofing service",
    gbpDescription:
      "Crawl space moisture control in Florence, SC. A plan for soil vapor and humid air under the house, using the waterproofing steps the inspection actually calls for.",
    metaTitle: "Crawl Space Moisture Control in Florence, SC",
    metaDescription:
      "Crawl space moisture control in Florence, SC. Separate soil vapor from humid air, then use the waterproofing steps that match the readings under your house.",
    h1: "Crawl Space Moisture Control in Florence, SC",
    lede: "Control the moisture under the house by naming where it comes from, then using only the waterproofing steps that source requires.",
    intro: [
      "Crawl space moisture control is the plan for a Florence house that stays damp even when the crawl space is not flooded. Two sources do most of the damage here. Water vapor rises out of the soil all year. Humid outdoor air comes through the vents in summer, meets cooler wood and ductwork, and condenses. The control work is whichever combination of a ground cover, a sealed crawl space, a dehumidifier, and ongoing readings the inspection supports.",
      "This is waterproofing, aimed at vapor and humidity. Liquid water that pools after a storm is drainage. A joist or a pier that has already failed is foundation repair. Mixing those into one package is how homeowners pay for work that does not match the problem. We separate them on the inspection and recommend the moisture-control steps this crawl space actually needs.",
    ],
    localHeading: "Why moisture control is a Florence problem",
    local: [
      "Florence summers are long, hot, and humid, and the rain does not need a steep hill to find a crawl space. A lot of houses along Irby Street, and rentals nearer Florence-Darlington Technical College, were built with vents and a dirt floor. Those vents were meant to dry the space. On a Pee Dee afternoon they often do the opposite.",
      "The first sign is usually in the living space: a musty first floor, windows that sweat, or an air conditioner that never quite catches the humidity. The same damp crawl spaces show up in Quinby. Under the house, the wood is damp, the ducts sweat, and any old plastic has pulled away from the piers. Moisture control starts with those readings, not with a standard kit.",
    ],
    signsHeading: "Signs the crawl space is losing the fight with moisture",
    signs: [
      "A musty smell on the lowest floor",
      "Indoor humidity that stays high with the air conditioning running",
      "Condensation on ducts, pipes, or the underside of the subfloor",
      "Joists that are damp when the crawl space has no standing water",
      "A ground cover that no longer covers the soil",
      "Insulation that is stained, sagging, or on the ground",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "Readings, not a guess",
        body: "We measure humidity and look at the soil, the vents, the wood, and the ducts. The readings separate vapor and humid air from liquid water.",
      },
      {
        title: "The steps that match the source",
        body: "A vapor barrier, encapsulation, dehumidification, monitoring, or a repair of work that already failed. You get the steps the crawl space needs, named one by one, instead of a single bundled product.",
      },
      {
        title: "A way to know it is holding",
        body: "We check the space before we leave. Monitoring can keep a reading on it afterward, so a change shows up as a number instead of as a smell months later.",
      },
    ],
    photoShot:
      "Moisture meter on a joist in a Florence crawl space, with the vent and the soil both visible, before any product is installed.",
    bridgesHeading: "Moisture control stays inside waterproofing",
    bridges: [],
    faqs: [
      {
        q: "What is crawl space moisture control?",
        a: "It is the waterproofing plan for vapor and humidity under the house. Depending on the inspection, that can include a vapor barrier, encapsulation, a dehumidifier, monitoring, or a repair of earlier work. It is not a drain, and it is not a structural repair.",
      },
      {
        q: "Do crawl space vents control moisture in Florence?",
        a: "In this climate they often add it. Outdoor air on a humid day is wet, and it condenses on cooler wood and ductwork. Closing the vents is useful only when the space is then sealed and dried. An open vent is not a moisture-control system.",
      },
      {
        q: "How is this different from encapsulation?",
        a: "Encapsulation is one way to control moisture: a full seal plus drying. Some houses need only a ground cover, a repair, or a dehumidifier. Moisture control is the decision. Encapsulation is one result of that decision.",
      },
    ],
    related: [],
  },
  {
    slug: "crawl-space-mold-and-moisture-evaluation",
    name: "Crawl Space Mold and Moisture Evaluation",
    group: "moisture",
    gbpCategory: "Waterproofing service",
    gbpDescription:
      "Crawl space mold and moisture evaluation in Florence, SC. We inspect visible growth, find the moisture feeding it, and recommend the waterproofing step that addresses the cause.",
    metaTitle: "Crawl Space Mold and Moisture Evaluation in Florence, SC",
    metaDescription:
      "Crawl space mold and moisture evaluation in Florence, SC. We look at visible growth, find the moisture source, and recommend the waterproofing work that addresses the cause.",
    h1: "Crawl Space Mold and Moisture Evaluation in Florence, SC",
    lede: "Look at visible growth under the house, find the moisture feeding it, and recommend the waterproofing step that deals with the cause.",
    intro: [
      "A crawl space mold and moisture evaluation is an inspection of what is growing, where it is growing, and why the wood or the soil stays wet enough for it to continue. Visible growth on joists, girders, or the subfloor is common in Florence crawl spaces that were vented and left over bare dirt. The evaluation names the moisture source. The recommendation is the waterproofing work that removes that source.",
      "This visit is an evaluation, not the cleanup itself. Wiping growth off wet wood leaves the next season's growth with the same water. If the cause is humid air and soil vapor, the next step is moisture control, a vapor barrier, dehumidification, or encapsulation. If the growth needs to come off the wood, mold cleanup and restoration is a separate service. If the cause is standing water or a failed beam, that is a different service, scoped on its own page, and we keep those recommendations separate.",
    ],
    localHeading: "What growth looks like under a Florence house",
    local: [
      "Around Timrod Park, and in older houses off Palmetto Street, the pattern is familiar. Open vents, a dirt floor, and a long humid summer leave a dark film on the joists and a smell that reaches the first floor. The same houses show it again after a wet spring, because the moisture never left.",
      "We evaluate the crawl space and take moisture readings so the recommendation is tied to a source. A stain on one girder over a plumbing leak is a different finding from widespread growth on every joist in a vented space. Florence's climate, and the same humidity in Quinby, makes the second one common. The evaluation is how we tell them apart.",
    ],
    signsHeading: "Reasons to evaluate the crawl space",
    signs: [
      "A musty or moldy smell that seems to come from below",
      "Visible growth on joists, girders, or the underside of the floor",
      "Wood that is stained, soft, or damp to the touch",
      "Allergy or humidity complaints that track with the lowest floor",
      "Growth that came back after a previous cleaning",
      "A crawl space that has never been inspected after a wet season",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "A look at the growth and the wood",
        body: "We note where growth is visible, which members are affected, and whether the wood is still sound. The evaluation is visual and moisture-based. We do not present it as a laboratory mold test.",
      },
      {
        title: "The moisture source",
        body: "Readings and the condition of the soil, vents, drains, and ducts point to vapor, humid air, liquid water, or a leak. The source is what the recommendation follows.",
      },
      {
        title: "A waterproofing recommendation",
        body: "You leave with the waterproofing step that addresses the cause: repair, moisture control, a vapor barrier, dehumidification, encapsulation, or monitoring. Drainage and structural repair are named only when the inspection shows they are the cause, and they stay their own services.",
      },
    ],
    photoShot:
      "Joists with visible surface growth in a vented Florence crawl space, next to a moisture reading on the same wood.",
    bridgesHeading: "Evaluation stays a waterproofing service",
    bridges: [],
    faqs: [
      {
        q: "Do you remove mold from crawl spaces?",
        a: "This page is the evaluation. Mold cleanup and restoration is a separate service when growth needs to come off the wood. Cleaning the surface without drying the space still leaves the next season's growth with the same water, so the moisture source is named either way.",
      },
      {
        q: "Is every dark stain in a Florence crawl space mold?",
        a: "No. Dirt, old water stains, and mildew can look similar from a few feet away. The evaluation is there to see what is growing, how wet the wood is, and what is keeping it wet.",
      },
      {
        q: "Will encapsulation alone take care of growth that is already there?",
        a: "Encapsulation and dehumidification remove the damp conditions that let growth continue. Wood that is already soft may need structural repair, which is a separate service. The evaluation is how we tell a moisture problem from a structure problem.",
      },
    ],
    related: [],
  },
  {
    slug: "structural-floor-joist-repair",
    name: "Structural and Floor Joist Repair",
    group: "structure",
    gbpCategory: "Foundation repair service",
    gbpDescription:
      "Structural and floor joist repair in Florence, SC. Sister or replace joists and girders that have cracked, sagged, or softened, so the floor has sound wood under it again.",
    metaTitle: "Structural and Floor Joist Repair in Florence, SC",
    metaDescription:
      "Structural and floor joist repair in Florence, SC. Repair or supplement joists and girders that cracked, sagged, or softened under a crawl-space home.",
    h1: "Structural and Floor Joist Repair in Florence, SC",
    lede: "Repair the joists and girders under the floor when the wood itself has cracked, sagged, or gone soft.",
    intro: [
      "Structural and floor joist repair is the foundation-repair work that deals with the wood framing under a crawl-space house. Joists, girders, and beams that have cracked, been cut, or stayed damp long enough to lose strength. The repair sisters new lumber alongside a member that can still carry load, or replaces wood that cannot.",
      "This page is the framing. A masonry pier or a wood post that dropped is pier and post repair. The board where the house sits on the foundation is sill and framing repair. Bringing a low floor back up, once the wood can take it, is sagging and uneven floor repair. Those are separate services because they fail in different ways. Joist repair does not become a drain or an encapsulation just because the crawl space is also damp.",
    ],
    localHeading: "Where Florence joists fail",
    local: [
      "Crawl-space houses in West Florence, including older blocks near Evans Street, often have joists that have lived for decades over bare dirt and open vents. Humid air and a torn ground cover keep the wood damp. The failure shows up as a soft spot in a hallway, a crack along a girder, or a joist that was notched for a duct and never reinforced.",
      "We also find girders that span too far between supports, or a patch from an earlier remodel that is carrying a wall it was never sized for. Houses in Darlington show the same failed members. The crawl space tells us which member failed. The repair follows that member.",
    ],
    signsHeading: "Signs a joist or girder needs repair",
    signs: [
      "A soft, bouncy, or dipping spot in the floor",
      "A joist or girder that is cracked, split, or crushed",
      "Wood under the house that is soft, darkened, or flaking",
      "A joist that was cut or notched and never reinforced",
      "A sag that lines up with one beam rather than the whole foundation",
      "Floors that have been shimmed from above without any work below",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "The member, identified",
        body: "We get under the house and find the joist, girder, or beam that is actually failing, including damage hidden by insulation or stored items.",
      },
      {
        title: "Sister, reinforce, or replace",
        body: "Sound wood can often be sistered. Wood that has lost its section gets replaced or supplemented so the load has a continuous path again. We say which one applies before we start.",
      },
      {
        title: "A note on the moisture, kept separate",
        body: "If the wood failed because the crawl space is wet, we say that. Waterproofing and drainage stay their own services. This repair puts sound structure back. It does not dry the crawl space by itself.",
      },
    ],
    photoShot:
      "A sistered floor joist under a Florence house, with the original cracked joist still visible beside the new lumber.",
    bridgesHeading: "Joist repair stays with the structure",
    bridges: [],
    faqs: [
      {
        q: "Can a cracked floor joist be repaired without replacing the whole floor?",
        a: "Often yes. Sistering new lumber to a joist that still has a bearing, or replacing one damaged joist, is the usual repair. A floor system with many failed members is a larger structural repair, and we will say so after we are under the house.",
      },
      {
        q: "Is joist repair the same as leveling the floor?",
        a: "Joist repair fixes the wood. Sagging and uneven floor repair is the lift that brings the floor back toward level once the supports can carry it. Some houses need both. They are scoped as separate services.",
      },
      {
        q: "Do you stamp engineering drawings?",
        a: "No. We repair the wood we can see and measure under the house. If a project needs a structural engineer, that is a separate profession, and we will tell you.",
      },
    ],
    related: [],
  },
  {
    slug: "pier-and-post-repair",
    name: "Pier and Post Repair",
    group: "structure",
    gbpCategory: "Foundation repair service",
    gbpDescription:
      "Pier and post repair in Florence, SC. Rebuild or reset masonry piers and wood posts that have settled, leaned, or rotted so they no longer carry the beam.",
    metaTitle: "Pier and Post Repair in Florence, SC",
    metaDescription:
      "Pier and post repair in Florence, SC. Reset or rebuild masonry piers and wood posts that settled, leaned, or rotted under a crawl-space home.",
    h1: "Pier and Post Repair in Florence, SC",
    lede: "Put the piers and posts back under the beam when they have settled, leaned, or rotted away from the load.",
    intro: [
      "Pier and post repair restores the supports that hold girders and beams off the ground. In a Florence crawl space that is usually a masonry pier, a concrete block stack, or a wood post. When the pier settles or leans, or the post rots at the bottom, the beam drops and the floor above follows.",
      "The repair rebuilds or resets that support so it carries load again. It is not joist repair, which fixes the wood spanning between supports, and it is not sill repair, which fixes the plate at the foundation wall. A house can need one of those and not the others. We name the support that failed.",
    ],
    localHeading: "Piers under Florence crawl spaces",
    local: [
      "Older pier houses toward Timrod Park, and similar houses in Quinby, often sit on masonry piers that have been in damp soil for decades. Those piers settle when the ground under them moves or the mortar turns to sand.",
      "A leaning pier near the front porch, or a wood post that is sound at the top and soft where it meets the dirt, is a support problem. It shows up inside as a low spot that lines up with that pier, not as a crack running the length of a joist.",
    ],
    signsHeading: "Signs a pier or post has stopped carrying the beam",
    signs: [
      "A pier that leans, is cracked, or has gaps in the mortar",
      "A wood post that is soft, crushed, or rotted at the bottom",
      "A beam that no longer sits firmly on its support",
      "Shims, bricks, or blocks added loosely under a girder",
      "A low spot in the floor directly above one support",
      "A porch or a section of floor that has dropped at a corner",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "Each support, checked",
        body: "We look at every pier and post we can reach, not only the one under the low spot. A second support is often starting to fail beside the obvious one.",
      },
      {
        title: "Rebuild, reset, or replace",
        body: "A masonry pier that has leaned or lost its mortar is rebuilt or reset. A rotted wood post is replaced, with the bottom kept off the soil. Temporary support holds the beam while that happens.",
      },
      {
        title: "The floor, only as far as the support allows",
        body: "Once the pier or post is carrying load, a sagging floor can be brought back toward level as its own service. We do not jack a floor onto a pier that is still loose.",
      },
    ],
    photoShot:
      "A rebuilt masonry pier under a girder in a Florence crawl space, with the old leaning pier visible in the before photo.",
    bridgesHeading: "Supports, separate from the wood they carry",
    bridges: [],
    faqs: [
      {
        q: "Why do crawl space piers fail in Florence?",
        a: "They sit in soil that stays damp, and many of them were built with mortar and block that have been wet for years. Wood posts rot where they touch the ground. Settlement and rot both take the support out from under the beam.",
      },
      {
        q: "Can you raise a floor by repairing one pier?",
        a: "Repairing the pier puts support back. Lifting the floor is sagging and uneven floor repair, and it happens only when the beam and the joists can take the movement. Some houses need the pier first and the lift second.",
      },
      {
        q: "Do you replace every pier under the house?",
        a: "No. We repair the supports that have failed or are no longer carrying the beam. Sound piers stay.",
      },
    ],
    related: [],
  },
  {
    slug: "sill-and-framing-repair",
    name: "Sill and Framing Repair",
    group: "structure",
    gbpCategory: "Foundation repair service",
    gbpDescription:
      "Sill and framing repair in Florence, SC. Replace or reinforce sill plates, rim joists, and the framing where the house meets the foundation.",
    metaTitle: "Sill and Framing Repair in Florence, SC",
    metaDescription:
      "Sill and framing repair in Florence, SC. Repair soft sill plates, rim joists, and the framing where a crawl-space house meets the foundation.",
    h1: "Sill and Framing Repair in Florence, SC",
    lede: "Repair the sill plates and rim framing where the house meets the foundation and the wood has gone soft.",
    intro: [
      "Sill and framing repair replaces or reinforces the wood at the edge of the house: the sill plate on top of the foundation, the rim joist, and the band that ties the floor to the wall. That lumber stays damp longer than almost anything else under a Florence house, because it sits against masonry and close to the soil.",
      "A soft sill is a different failure from a cracked joist in the middle of a span, and different from a pier that has leaned. The floor can feel solid in the center and still be losing its connection at the wall. We repair the framing at that edge. Pest treatment, if insects are part of why the wood failed, is a separate trade.",
    ],
    localHeading: "Sills in Florence's crawl-space houses",
    local: [
      "Brick ranches in Quinby, and similar houses along Cashua Drive, often have sill plates that have been against damp masonry for decades. A missing ground cover and open vents keep the rim joist in humid air. The damage hides behind insulation until the baseboard gaps or the floor feels soft along an outside wall.",
      "The same edge failure shows up where the grade outside is high and the crawl space wall stays shaded and wet. The repair is the lumber. Improving the grade or adding a drain, when water is the reason the sill stays wet, is drainage, and it is scoped separately.",
    ],
    signsHeading: "Signs the sill or rim framing has failed",
    signs: [
      "Soft or crushed wood where the floor meets the foundation wall",
      "A rim joist that is dark, flaking, or broken out",
      "Gaps that open along an exterior wall, at the baseboard or the floor",
      "A floor that feels solid in the middle and soft at the edges",
      "Insulation packed against wood that is visibly decayed",
      "Daylight or a gap between the sill plate and the masonry",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "The edge of the floor, exposed",
        body: "We clear insulation and debris enough to see the sill, the rim, and the connection to the joists. Moisture in that wood is noted so the cause is not a mystery.",
      },
      {
        title: "Replace or reinforce the failed lumber",
        body: "Soft sill plates and damaged rim framing are replaced or sistered so the wall and the floor have a sound connection again. Joists that bear on that sill are reattached.",
      },
      {
        title: "The cause, named and kept separate",
        body: "If the sill failed because water sits against the foundation, or because the crawl space runs humid, we say so. Drainage and waterproofing are their own services. This repair is the framing.",
      },
    ],
    photoShot:
      "A replaced sill plate and rim joist at the foundation wall of a Florence crawl space, with the decayed original lumber shown beside it.",
    bridgesHeading: "Edge framing, separate from the span",
    bridges: [],
    faqs: [
      {
        q: "What is a sill plate?",
        a: "It is the board that sits on top of the foundation wall and carries the ends of the joists. When it rots, the edge of the floor loses its support even if the joists in the middle of the room still look fine.",
      },
      {
        q: "Can a rotted sill be repaired without rebuilding the house?",
        a: "Yes, in the crawl-space houses we work on. Sections of sill and rim joist are replaced from underneath, with the floor supported while the bad lumber comes out. Widespread failure takes longer, and the inspection tells us how much.",
      },
      {
        q: "Do you treat termites or other insects?",
        a: "No. If insects are why the wood failed, a pest company handles that. We repair the framing.",
      },
    ],
    related: [],
  },
  {
    slug: "sump-basin-and-discharge",
    name: "Sump Basin and Discharge",
    group: "water",
    gbpCategory: "Drainage service",
    gbpDescription:
      "Sump basin and discharge in Florence, SC. The basin, sealed lid, and discharge line that collect crawl space water and send it out away from the foundation.",
    metaTitle: "Sump Basin and Discharge in Florence, SC",
    metaDescription:
      "Sump basin and discharge in Florence, SC. Set the basin, lid, and discharge line so crawl space water leaves the house and does not drain back in.",
    h1: "Sump Basin and Discharge in Florence, SC",
    lede: "Give the sump a basin and a discharge line that actually get crawl space water out and away from the house.",
    intro: [
      "Sump basin and discharge is the part of a crawl space drainage system that collects the water and sends it outside. The basin sits at the low point. A sealed lid keeps the open pit from becoming another source of humidity. The discharge line carries the water to daylight, far enough from the foundation that it does not run straight back under the house.",
      "The pump itself is a separate service. A new pump in a cracked basin, or a pump that discharges against the foundation wall, does not finish the job. We set the basin, the lid, the check valve, and the line so the water has somewhere to go. A dedicated electrical circuit, when the pump needs one, is done by a licensed electrician.",
    ],
    localHeading: "Where Florence crawl space water has to go",
    local: [
      "Flat lots around Florence, including low ground near Jeffries Creek, do not shed water quickly. After a hard rain, the lowest point is often under the house. A basin at that low point is what lets an interior drain and a pump do any good.",
      "The discharge has to leave the foundation. We see lines that end a foot from the wall, or that empty into a yard that slopes back toward the crawl space. On the older in-town lots, and on tighter lots in Quinby, the space to run a line can be tight. The route is part of the job, chosen so the water daylights away from the house.",
    ],
    signsHeading: "Signs the basin or the discharge is the problem",
    signs: [
      "A sump pit with no lid, or a lid that does not seal",
      "A cracked, undersized, or silted-in basin",
      "A discharge line that ends against the foundation",
      "Water that returns to the crawl space after the pump runs",
      "No check valve, so water in the line falls back into the pit",
      "A pump sitting in a hole that was never a real basin",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "The low point, confirmed",
        body: "We find where water collects under the house and whether an interior drain needs to tie into the basin. The basin goes at that collection point.",
      },
      {
        title: "Basin, lid, and check valve",
        body: "The basin is set so the pump can work, the lid is sealed, and a check valve keeps discharged water from draining back into the pit.",
      },
      {
        title: "A discharge line that leaves",
        body: "The line runs to daylight away from the foundation. We do not end it where the grade sends the water back under the house. Electrical work for the pump is done by a licensed electrician.",
      },
    ],
    photoShot:
      "A sealed sump basin in a Florence crawl space with the discharge line leaving the foundation wall toward daylight.",
    bridgesHeading: "The basin and the line, separate from the pump",
    bridges: [],
    faqs: [
      {
        q: "Is the basin the same thing as a sump pump?",
        a: "No. The basin collects the water. The pump moves it. The discharge line carries it away. This service is the basin, the lid, and the line. Pump installation is its own service.",
      },
      {
        q: "Where should a crawl space sump discharge in Florence?",
        a: "To daylight, far enough from the foundation that the water does not run back to the crawl space. Flat lots make that route important. Ending the pipe at the foundation wall puts the same water back under the house.",
      },
      {
        q: "Do you wire the pump?",
        a: "A licensed electrician handles the circuit. We set the basin and the discharge so the pump has water to move and somewhere to send it.",
      },
    ],
    related: [],
  },
  {
    slug: "mold-cleanup-and-restoration",
    name: "Mold Cleanup and Restoration",
    group: "restoration",
    gbpCategory: "Water damage and restoration",
    gbpDescription:
      "Mold cleanup and restoration in Florence, SC. We clean growth and residue from crawl space framing and surfaces, then restore the space after water or mold has already damaged it.",
    metaTitle: "Mold Cleanup and Restoration in Florence, SC",
    metaDescription:
      "Mold cleanup and restoration in Florence, SC. Clean growth from crawl space framing and restore the space after water or mold has already damaged it.",
    h1: "Mold Cleanup and Restoration in Florence, SC",
    lede: "Clean mold and residue from the crawl space, then restore the framing and surfaces so the space can stay in use.",
    intro: [
      "Mold cleanup and restoration is the work of removing growth and residue from a crawl space after water or humidity has already left it on the wood. Joists, girders, the subfloor, and the foundation wall can all hold a dark film. The cleanup takes that material off the surfaces we can reach. Restoration puts the space back in a condition where the framing can be inspected, dried, and kept in service.",
      "This is separate from a mold and moisture evaluation. The evaluation names what is growing and why the wood stays wet. Cleanup is the step that removes the growth. It is also separate from encapsulation. Sealing a crawl space slows new moisture. It does not, by itself, take existing growth off the lumber.",
      "We clean what the inspection shows. A stain on one girder over a leak is a different job from growth across every joist in a vented space. If the wood is already soft, structural repair is named as its own service. If water is still entering, drainage is named as its own service. Cleanup does not replace either one.",
    ],
    localHeading: "Mold cleanup under Florence crawl spaces",
    local: [
      "Florence crawl spaces stay humid for long stretches, and growth often shows up on the underside of the floor before anyone sees it from the rooms above. Older houses near downtown Florence and along Cherokee Road often have vented spaces over bare dirt. After a wet season, the joists can carry a dark film and the first floor can smell musty.",
      "The cleanup follows the wood that is actually affected. We do not treat every crawl space as the same job. A few stained boards near a plumbing leak, and a whole floor system that stayed damp through a Pee Dee summer, need different scopes. The inspection is what sets that scope.",
      "We provide mold cleanup and restoration across Florence, the Pee Dee, Columbia, and Myrtle Beach. Florence stays the core of the work. Columbia and Myrtle Beach are regular service areas.",
    ],
    signsHeading: "Signs the crawl space needs cleanup, not only an inspection",
    signs: [
      "Visible growth on joists, girders, or the underside of the floor",
      "A musty smell that stays after the crawl space has been looked at",
      "Growth that came back after a surface wipe",
      "Dark residue on wood that is still sound enough to keep",
      "A crawl space that stayed wet after a storm and now shows staining",
      "Allergy or humidity complaints tied to the lowest floor",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "A look at the growth and the wood",
        body: "We note where growth is visible, which members are affected, and whether the wood is still sound. Soft lumber is a structural finding, and that repair stays its own service.",
      },
      {
        title: "Cleanup of the affected surfaces",
        body: "Growth and residue come off the framing and crawl space surfaces in the scoped area. Debris from the work is removed from the crawl space.",
      },
      {
        title: "The moisture, named separately",
        body: "If the crawl space is still wet or humid, we say so. Waterproofing, drainage, and drying stay their own services. Cleanup does not dry the space by itself.",
      },
    ],
    photoShot:
      "Crawl space floor joists after mold cleanup, with wood grain visible and a faint remaining water stain beside a brick pier.",
    bridgesHeading: "Cleanup stays with restoration",
    bridges: [],
    faqs: [
      {
        q: "Is mold cleanup the same as a mold and moisture evaluation?",
        a: "No. The evaluation inspects visible growth and names the moisture feeding it. Cleanup removes growth and residue from the crawl space. Some houses need the evaluation first. Some already know the growth is there and need the cleanup.",
      },
      {
        q: "Will encapsulation replace mold cleanup?",
        a: "No. Encapsulation slows new moisture. Growth already on the wood still has to be cleaned if that is the job. Drying the crawl space is what keeps the cleaned wood from growing again.",
      },
      {
        q: "Do you clean mold in Florence crawl spaces only?",
        a: "Florence is the core. We also provide mold cleanup and restoration in the Pee Dee, Columbia, and Myrtle Beach.",
      },
    ],
    related: [],
  },
];
