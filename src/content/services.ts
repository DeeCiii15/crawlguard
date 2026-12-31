import { EXTRA_SERVICES } from "./extra-services";

/**
 * Service content. Written to avoid unconfirmed claims: no licenses, warranties,
 * financing, pricing, or "free" offers until the client confirms them.
 * `gbpCategory` / `gbpDescription` map each page to its Google Business Profile service entry.
 *
 * Which page may link to which service is defined in categories.ts.
 * `bridges` and `related` are not rendered. They must not be used to link across categories.
 *
 * Florence is the primary market. Each `local` section teaches a different local point
 * so the pages are not the same paragraph with the city swapped.
 */

export type ServiceGroup = "moisture" | "water" | "structure" | "restoration";

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  group: ServiceGroup;
  gbpCategory:
    | "Waterproofing service"
    | "Drainage service"
    | "Foundation repair service"
    | "Water damage and restoration";
  /** <= 300 chars, paste into the GBP service entry. */
  gbpDescription: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  /** Opening explanation of the service. */
  intro: string[];
  /** Florence-first section. Each service teaches a different local point. */
  localHeading: string;
  local: string[];
  signsHeading: string;
  signs: string[];
  stepsHeading: string;
  steps: { title: string; body: string }[];
  photoShot: string;
  /** How this service connects to the rest of the work, with a link to each page. */
  bridgesHeading: string;
  bridges: { slug: string; body: string }[];
  faqs: Faq[];
  related: string[];
};

export const GROUPS: Record<ServiceGroup, { title: string; blurb: string }> = {
  moisture: {
    title: "Crawl space moisture control",
    blurb: "Seal, dry, and keep watch over the space under your home.",
  },
  water: {
    title: "Water management",
    blurb: "Move water away from your home instead of letting it collect.",
  },
  structure: {
    title: "Foundation & floors",
    blurb: "Stabilize and restore what moisture and settling have affected.",
  },
  restoration: {
    title: "Water damage and restoration",
    blurb: "Clean and restore crawl spaces after water or mold has already damaged them.",
  },
};

export const SERVICES: Service[] = [
  {
    slug: "crawl-space-encapsulation",
    name: "Crawl Space Encapsulation",
    group: "moisture",
    gbpCategory: "Waterproofing service",
    gbpDescription:
      "Crawl space encapsulation for Florence-area homes: heavy-duty liner on floor and walls, sealed seams and vents, drainage where needed, and humidity control to stop musty odors, mold-friendly moisture, and damp floors.",
    metaTitle: "Crawl Space Encapsulation in Florence, SC",
    metaDescription:
      "Crawl space encapsulation in Florence, SC. Seal ground moisture and humid air, then control drainage and humidity so the wood, floors, and air in the house stay drier.",
    h1: "Crawl Space Encapsulation in Florence, SC",
    lede: "Close the crawl space off from damp soil and humid outdoor air, then keep the sealed space dry so the rest of the house can stay drier too.",
    intro: [
      "Crawl space encapsulation turns the area under a Florence home into a sealed, managed space. A heavy liner covers the soil and runs up the foundation walls. Seams, piers, and penetrations are sealed. Foundation vents are closed off. Where water is getting in, drainage is handled first. A crawl-space dehumidifier then holds the humidity down, because a sealed space can still collect moisture.",
      "The point is to stop two sources at once. Moisture vapor rises out of the soil all year. In a hot, humid summer, outside air comes through the vents, meets cooler wood and ductwork, and leaves condensation behind. Encapsulation separates the house from both.",
      "A meaningful share of the air on the first floor moves up from the crawl space. When that air is damp and musty, the rooms above feel it. When the crawl space is dry and stable, the floors, the framing, and the air in the house have a better chance of staying that way. We size the system to the crawl space we inspect. A small, dry space and a low house that takes on water after storms are different jobs.",
    ],
    localHeading: "Why Florence crawl spaces stay damp",
    local: [
      "Florence is the work we know best. Summers here are long, hot, and humid, and rain comes hard enough to sit on flat lots and find the lowest opening under a house. A lot of homes near Timrod Park, and a lot of the brick ranches built in the decades after, sit on vented crawl spaces. Those vents were meant to dry the space out. In this climate they often pull moist air in.",
      "You can see the result without going under the house. A musty smell on the first floor, hardwood that cups, a floor that feels cold and damp in winter, or a humidity problem the air conditioner never quite catches. Underneath, the clues are usually wet soil, condensation on ducts and joists, fallen insulation, and wood that has started to soften.",
      "We encapsulate crawl spaces across Florence and the nearby Pee Dee towns, including Quinby, Darlington, Hartsville, Timmonsville, and Lake City, and in Columbia and Myrtle Beach. The inspection decides the scope. A Florence crawl space with ground vapor and open vents needs a different plan than one that floods when it rains.",
    ],
    signsHeading: "Signs a Florence home may need encapsulation",
    signs: [
      "A musty smell that seems to come up through the floor",
      "High indoor humidity, or condensation on windows, in a house that is otherwise air-conditioned",
      "Cupped, buckled, or soft hardwood above the crawl space",
      "Mold on joists, or wood that is damp to the touch",
      "Standing water, wet soil, or condensation on ducts and pipes",
      "Insulation that is sagging, wet, or lying on the ground",
      "Pest activity in a crawl space that stays dark and damp",
      "A thin or torn plastic sheet that was never sealed to the walls or piers",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "An inspection with readings",
        body: "We look at the soil, framing, insulation, vents, and any path water is using to get in. Moisture and humidity readings tell us whether the problem is vapor, liquid water, or both, so the plan matches this crawl space.",
      },
      {
        title: "Drainage before anything is sealed",
        body: "Standing water has to have a way out. If the crawl space takes on water, a French drain, a sump pump, or both is part of the job. Sealing over an active water problem traps it.",
      },
      {
        title: "A sealed liner, walls, and vents",
        body: "Debris and failed plastic come out. A heavy liner covers the ground and runs up the walls, with seams and penetrations sealed and vents closed. Piers are wrapped so the seal is continuous.",
      },
      {
        title: "Humidity control",
        body: "A crawl-space-rated dehumidifier, sized for the space and drained so it can run on its own, holds the sealed crawl space in a drier range. In Florence summers, sealing without drying usually is not enough.",
      },
      {
        title: "A way to know it is still working",
        body: "We check humidity before we leave. Moisture monitoring can keep watch afterward, so a tripped breaker or a failed unit shows up as a reading instead of as a smell months later.",
      },
    ],
    photoShot:
      "Before and after of the same Florence crawl space: damp soil and open vents, then a sealed liner with the dehumidifier in place and a moisture reading.",
    bridgesHeading: "What usually goes with encapsulation",
    bridges: [
      {
        slug: "crawl-space-vapor-barrier",
        body: "A vapor barrier is the ground layer. Encapsulation is that layer plus the walls, the seams, the closed vents, and humidity control. If the inspection shows the soil is the only source, a barrier can be the right scope. If vents and walls are part of the problem, the full seal is what holds.",
      },
      {
        slug: "crawl-space-dehumidifier-installation",
        body: "Closing the vents stops outdoor air. It does not remove the moisture already in the space or the vapor that still finds a way in. A dehumidifier made for crawl spaces is what keeps a Florence encapsulation dry through the summer.",
      },
      {
        slug: "sump-pump-installation",
        body: "Some Florence lots send storm water straight under the house. Drainage and a sump pump move that water out before the liner goes down. Encapsulation then keeps the space dry between storms.",
      },
    ],
    faqs: [
      {
        q: "How much does crawl space encapsulation cost in Florence?",
        a: "The price follows the crawl space, not a flat rate. Square footage, how wet it is, access, drainage, and any rotted wood all change the job. After the inspection you get a written scope for your house, with the items that are actually needed called out.",
      },
      {
        q: "What is the difference between a vapor barrier and encapsulation?",
        a: "A vapor barrier covers the soil so moisture vapor has a harder time rising into the crawl space. Encapsulation continues that seal up the walls, closes the vents, and pairs the liner with humidity control. In Florence, open vents and summer humidity are often half the problem, which is why a ground sheet alone comes up short in a lot of houses.",
      },
      {
        q: "Do crawl space vents help in Florence?",
        a: "They were designed to dry the space with outdoor air. On a humid Pee Dee day, that outdoor air is wetter than the air under the house, and it condenses on cooler wood and ducts. Closing and sealing the vents is part of encapsulation. The sealed space is then dried with a dehumidifier, not left to sweat.",
      },
      {
        q: "Will encapsulation get rid of a musty smell?",
        a: "It removes the damp conditions that cause most crawl-space odors, and homeowners often notice the house smell change as the space dries. If mold or rot is already established, drying the space stops the moisture feeding it. Cleaning or replacing damaged material is a separate step when the inspection finds it.",
      },
      {
        q: "Can encapsulation fix sagging floors?",
        a: "Encapsulation protects the wood going forward. It does not lift a floor that has already dropped. If joists, girders, or supports have rotted or settled, floor repair is part of the same plan, and the crawl space is then sealed so the repair is not sitting in the damp that caused it.",
      },
      {
        q: "How long does crawl space encapsulation take?",
        a: "A straightforward seal on a clear crawl space is often a one- or two-day job. Drainage, debris removal, or structural repair adds time. You get a schedule with the estimate, based on what we find under your house.",
      },
      {
        q: "Do I need to leave the house during the work?",
        a: "The work happens under the house. Most homeowners stay. We will tell you if access, power, or a particular repair means part of the day needs to be planned around.",
      },
    ],
    related: [
      "crawl-space-vapor-barrier",
      "crawl-space-dehumidifier-installation",
      "sump-pump-installation",
      "crawl-space-moisture-monitoring",
    ],
  },
  {
    slug: "crawl-space-vapor-barrier",
    name: "Crawl Space Vapor Barrier Installation",
    group: "moisture",
    gbpCategory: "Waterproofing service",
    gbpDescription:
      "Crawl space vapor barrier installation in Florence, SC. A durable ground liner that blocks moisture rising from the soil, installed with sealed seams, as a standalone fix or the first step toward full encapsulation.",
    metaTitle: "Crawl Space Vapor Barrier Installation in Florence, SC",
    metaDescription:
      "Vapor barrier installation for crawl spaces in Florence, SC. Block moisture rising from the soil, and see when a ground cover is enough and when the space needs a full seal.",
    h1: "Crawl Space Vapor Barrier Installation in Florence, SC",
    lede: "Cover the soil under your home so moisture vapor stops rising into the framing, the subfloor, and the air you live in.",
    intro: [
      "Soil releases water vapor even when it looks dry. In a crawl space, that vapor rises into the joists and the subfloor, raises the humidity, and gives mold and wood rot a steady supply of moisture. A vapor barrier is a durable liner laid across the ground, lapped and sealed at the seams, and fastened around piers so the soil is actually covered.",
      "A lot of Florence crawl spaces have no barrier at all. Others have a thin sheet that has torn, bunched up, or pulled away from the piers, which means the soil is exposed again. Replacing that failed layer with a continuous, sealed cover is often the first real improvement under the house.",
      "A vapor barrier is the ground portion of moisture control. It is the right scope when the soil is the main source. When vents, foundation walls, or standing water are also feeding the problem, the barrier becomes one layer of a larger encapsulation, not the whole answer.",
    ],
    localHeading: "What we find under Florence houses",
    local: [
      "In Florence, the ground under a house rarely gets a long dry season. Humid air sits over the soil, and even a crawl space that never floods can run damp enough to soften wood over the years. The houses where we see this most are older homes on piers near Palmetto Street and brick ranches with a low crawl space and a dirt floor.",
      "The usual history is a roll of thin plastic put down years ago, often during a pest treatment or a quick repair. It was not sealed at the seams, it was not run up the piers, and foot traffic and stored items tore it. From above, the house still smells a little musty. From below, most of the soil is uncovered.",
      "We install vapor barriers throughout Florence, the Pee Dee, Columbia, and Myrtle Beach. On the inspection we say plainly whether a ground cover will do the job or whether the vents and the walls need to be sealed too.",
    ],
    signsHeading: "Signs the ground cover is missing or used up",
    signs: [
      "Bare dirt, or soil that feels damp, under the house",
      "Plastic that is torn, overlapped poorly, or missing around the piers",
      "Condensation on the underside of the subfloor or on the ductwork",
      "A musty odor on the lowest floor of the house",
      "Joists or girders that are damp when everything else looks fine",
      "Insulation stained from below, where vapor has been hitting it",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "A look at whether a barrier is enough",
        body: "We check the soil, the existing plastic, the vents, and the humidity. If outdoor air or liquid water is the larger source, we say so before anyone covers the ground and calls it done.",
      },
      {
        title: "A clean, flat surface",
        body: "Debris, stored items, and failed plastic come out so the new liner can lie against the soil instead of bridging over lumps and tears.",
      },
      {
        title: "A continuous sealed cover",
        body: "The liner is lapped and sealed at the seams, secured around each pier, and run to the perimeter. The goal is no exposed soil, including the strips people usually skip along the walls.",
      },
      {
        title: "A clear next step, if there is one",
        body: "If the vents, the walls, or standing water still need attention, we explain what encapsulation, a dehumidifier, or drainage would add, and you decide how far to go.",
      },
    ],
    photoShot:
      "Close-up of a sealed vapor-barrier seam and a wrapped pier in a Florence crawl space, with the old torn plastic visible in a before shot.",
    bridgesHeading: "Where a vapor barrier sits in the larger job",
    bridges: [
      {
        slug: "crawl-space-encapsulation",
        body: "Encapsulation starts with this ground cover and continues it up the walls, closes the vents, and adds drying. If your Florence crawl space is only fighting soil vapor, stop at the barrier. If the vents are feeding humid air, the full seal is the part that changes the house.",
      },
      {
        slug: "crawl-space-dehumidifier-installation",
        body: "A liner slows vapor coming up from the soil. It does not pull moisture out of the air already in the space. Homes that stay humid after a careful barrier install usually need a dehumidifier sized for the crawl space.",
      },
      {
        slug: "french-drain-installation",
        body: "A vapor barrier is not a drain. If water is entering after rain and sitting on or under the liner, the water needs a path out first. We put drainage in before we cover the soil.",
      },
    ],
    faqs: [
      {
        q: "Is a vapor barrier enough for a Florence crawl space?",
        a: "It is enough when the main moisture source is the soil and the space is not taking on humid air through open vents or liquid water after storms. In many Florence houses both are happening. The inspection is how we tell them apart, and we will recommend the smaller scope when it will actually hold.",
      },
      {
        q: "Can you lay new plastic over the old barrier?",
        a: "Only when the old layer is intact, clean, and flat. Most of the plastic we find is torn and dirty, and a new sheet laid over it will not seal. We pull the failed material and install one continuous cover.",
      },
      {
        q: "Will a vapor barrier stop standing water?",
        a: "It blocks vapor moving up through the soil. Water that flows in during a storm will sit on top of a liner or find an edge. That water needs a French drain, a sump pump, or grading work before the ground is covered.",
      },
      {
        q: "What kind of liner do you use?",
        a: "A durable crawl-space liner, heavier and more puncture-resistant than a thin builder's sheet, with seams that can be sealed. The exact material is chosen for the condition of the crawl space and whether the job is a ground cover or the start of a full encapsulation.",
      },
      {
        q: "Can a vapor barrier be upgraded to encapsulation later?",
        a: "Yes, if it was installed to be the ground layer of a larger system. We seal it in a way that walls, vents, and a dehumidifier can be added without starting over.",
      },
    ],
    related: [
      "crawl-space-encapsulation",
      "crawl-space-dehumidifier-installation",
      "french-drain-installation",
    ],
  },
  {
    slug: "crawl-space-dehumidifier-installation",
    name: "Crawl Space Dehumidification",
    group: "moisture",
    gbpCategory: "Waterproofing service",
    gbpDescription:
      "Crawl space dehumidification in Florence, SC. We size and install a crawl-space-rated dehumidifier with condensate drainage to keep humidity down and the sealed crawl space dry through a Pee Dee summer.",
    metaTitle: "Crawl Space Dehumidification in Florence, SC",
    metaDescription:
      "Crawl space dehumidifier installation in Florence, SC. A unit sized for the space, drained so it can run through a Pee Dee summer, and checked against real humidity readings.",
    h1: "Crawl Space Dehumidification in Florence, SC",
    lede: "Pull moisture out of the crawl space with a unit built for that job, sized to the space and drained so it keeps running.",
    intro: [
      "Sealing a crawl space stops most new moisture from getting in. It does not wring out the moisture already held in the wood, the soil at the edges, and the air. A dehumidifier made for crawl spaces does that work continuously and holds the relative humidity in a range where mold and rot have a much harder time.",
      "A common target is to keep the space generally under about 60 percent relative humidity, and many homes do better lower than that. The right number depends on the readings we take, the size of the space, and how the rest of the system is built. A unit that is too small runs without ever catching up. A unit with nowhere to drain shuts off the first time the bucket fills, which under a house means it shuts off for good.",
      "Household dehumidifiers are built for a closet or a basement room. They are a poor fit for crawl-space temperatures, for months of continuous duty, and for a drain line that has to leave the space on its own. We install equipment designed for the conditions under a house.",
    ],
    localHeading: "Why Florence summers overwhelm a sealed crawl space",
    local: [
      "Florence humidity does not take a week off in July and August. Even a careful encapsulation still sees moisture from the ground at the edges, from plumbing, and from air that moves down from the house. Without something actively removing that moisture, humidity climbs back into the range that fogs ducts and softens wood.",
      "We see two versions of this under Florence homes, including houses off Irby Street and nearer Francis Marion University. One is a newly sealed crawl space that still smells damp because nobody sized a dryer for it. The other is a box-store dehumidifier on a board, hose disconnected, tank full, and the space as wet as the day it was plugged in.",
      "We install crawl space dehumidifiers across Florence, the Pee Dee, Columbia, and the Grand Strand. When a new circuit is required, that electrical work is handled by a licensed electrician. The unit itself is placed for airflow and for a drain that actually leaves the crawl space.",
    ],
    signsHeading: "Signs the crawl space needs drying, not just sealing",
    signs: [
      "Humidity that stays high after a vapor barrier or encapsulation",
      "Condensation returning on ducts, pipes, or joists",
      "A musty smell that comes back every summer",
      "A household dehumidifier under the house that is full, frosted, or unplugged",
      "Moisture-meter readings in the framing that stay elevated",
      "An existing crawl-space unit that short-cycles or no longer drains",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "Readings and a size",
        body: "We measure the crawl space and the humidity in it. Capacity is chosen from those numbers, not from a guess based on the square footage of the house above.",
      },
      {
        title: "Placement and power",
        body: "The unit goes where air can move through the space, on a stable base, with power that can carry it. If the crawl space needs a new circuit, a licensed electrician does that work.",
      },
      {
        title: "A drain that does not depend on you",
        body: "Condensate leaves by gravity or by a pump to a suitable discharge. You should not have to crawl under the house to empty a tank.",
      },
      {
        title: "A check against the readings",
        body: "We confirm the unit is removing water and that humidity is moving the right direction. Monitoring can watch it after we leave, which matters in a Florence summer when a quiet failure is easy to miss.",
      },
    ],
    photoShot:
      "A crawl-space dehumidifier in a Florence encapsulation, drain line routed out, with the humidity readout visible.",
    bridgesHeading: "Drying works best as part of a system",
    bridges: [
      {
        slug: "crawl-space-encapsulation",
        body: "A dehumidifier in an open, vented crawl space is fighting the weather. Encapsulation closes the vents and the soil first, so the unit is drying a contained space instead of the outdoors.",
      },
      {
        slug: "crawl-space-moisture-monitoring",
        body: "These units fail quietly. A full tank, a tripped breaker, or a clogged drain looks like nothing until the smell returns. Monitoring is how you know the dryer is still doing the job.",
      },
      {
        slug: "crawl-space-vapor-barrier",
        body: "If the soil is uncovered, the dehumidifier spends its energy on vapor that a liner would have stopped. We cover the ground when that is the source, then dry what remains.",
      },
    ],
    faqs: [
      {
        q: "Can I use a regular dehumidifier under the house?",
        a: "You can plug one in, and it will collect some water until the bucket fills or the unit ices up. Crawl-space units are built for cooler temperatures, long runtimes, and a permanent drain. That is the equipment we install in Florence homes.",
      },
      {
        q: "What humidity should a Florence crawl space be?",
        a: "A widely used target is to hold the space under about 60 percent relative humidity, and drier is often better for the wood. We take readings before and after and tell you what your crawl space is actually doing, rather than promising a single number for every house.",
      },
      {
        q: "Does a sealed crawl space still need a dehumidifier?",
        a: "In this climate, almost always. Sealing slows moisture coming in. The dehumidifier removes moisture that is already there and the amount that still gets in. We will tell you if a particular space is dry enough to skip it. That is the exception.",
      },
      {
        q: "Where does the water go?",
        a: "Out of the crawl space, through a drain line to a suitable discharge, by gravity where the slope allows and by a condensate pump where it does not. The line is part of the installation, not an accessory you figure out later.",
      },
      {
        q: "How much does crawl space dehumidifier installation cost?",
        a: "It depends on the capacity the space needs, the drain route, and whether electrical work is required. The inspection produces a specific price for your house.",
      },
    ],
    related: [
      "crawl-space-encapsulation",
      "crawl-space-moisture-monitoring",
      "crawl-space-vapor-barrier",
    ],
  },
  {
    slug: "crawl-space-moisture-monitoring",
    name: "Crawl Space Moisture Monitoring",
    group: "moisture",
    gbpCategory: "Waterproofing service",
    gbpDescription:
      "Crawl space moisture monitoring in Florence, SC. Track humidity and moisture conditions under your home over time so a failing pump, dehumidifier, or new leak is caught early instead of after damage is done.",
    metaTitle: "Crawl Space Moisture Monitoring in Florence, SC",
    metaDescription:
      "Crawl space moisture monitoring in Florence, SC. Know when humidity climbs or a dehumidifier or sump pump stops, before the musty smell and the soft floor come back.",
    h1: "Crawl Space Moisture Monitoring in Florence, SC",
    lede: "Keep a record of the humidity under your home, so a failed fan, a dead pump, or a new leak shows up while it is still a small problem.",
    intro: [
      "Encapsulation, a dehumidifier, and a sump pump only protect a house while they are running. All three live out of sight. A tripped breaker, a stuck float, or a drain line that clogged after a storm can sit for weeks. By the time someone smells the crawl space again, the wood has been damp for a while.",
      "Moisture monitoring watches the conditions in the crawl space over time. Humidity and moisture readings turn 'I think it's fine' into a record. When the numbers move, you can find out why before the floors, the smell, or the framing show it.",
      "Monitoring is also useful before any system is installed. A few weeks of readings tell a clearer story than one visit on a dry afternoon. That matters in Florence, where a crawl space can look acceptable in April and run wet from June through September.",
    ],
    localHeading: "Why monitoring matters more in Florence",
    local: [
      "The Pee Dee's humidity swings with the season and with the storms. A crawl space that is fine on a mild week can climb quickly when dew points stay high, or after a tropical rain that leaves water under the house. If the only check is a yearly peek with a flashlight, those weeks are invisible.",
      "Florence homeowners usually meet us after something has already announced itself: a smell, a cupping floor, a pump they can hear running constantly, or a dehumidifier they forgot was down there. Houses along Jeffries Creek see the same swing after a wet week. Monitoring is how the next change gets caught at the reading, not at the repair.",
      "We set up monitoring on crawl spaces across Florence and the surrounding Pee Dee towns, including homes where another company did the original encapsulation, and in Columbia and Myrtle Beach. What gets watched depends on the space: humidity at a minimum, and the equipment that is supposed to be controlling it.",
    ],
    signsHeading: "Who gets the most from monitoring",
    signs: [
      "A new encapsulation, dehumidifier, or sump pump that nobody plans to crawl in and check",
      "A second home, a rental, or a house that sits empty part of the year",
      "A crawl space that has been wet before and came back",
      "A dehumidifier or pump that has failed once already",
      "A house heading to sale, where a record of dry conditions is worth having",
      "Anyone who wants to understand the crawl space before choosing a larger repair",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "A decision about what to watch",
        body: "We look at the crawl space and the equipment in it. Humidity is the baseline. Pumps, dehumidifiers, and known wet spots tell us what else is worth tracking.",
      },
      {
        title: "Monitoring in the space",
        body: "Sensors go where the readings represent the crawl space, not in a dead corner or on top of a vent. You can follow the conditions without making a trip under the house.",
      },
      {
        title: "A reason to act early",
        body: "When readings leave the range we set, the next step is specific: a drain line, a breaker, a new water path, or a service visit. The goal is a small correction instead of a second encapsulation.",
      },
    ],
    photoShot:
      "A moisture sensor mounted in a sealed Florence crawl space beside the dehumidifier, with a phone showing the humidity history.",
    bridgesHeading: "Monitoring protects the work around it",
    bridges: [
      {
        slug: "crawl-space-dehumidifier-installation",
        body: "A dehumidifier can stop removing water and look identical from the living room. Monitoring is the check on whether it is actually holding the humidity down through a Florence summer.",
      },
      {
        slug: "sump-pump-installation",
        body: "Pumps fail, floats stick, and discharge lines clog. The crawl space looks the same until the next hard rain. Watching the space tells you the pump did its job, or that it did not.",
      },
      {
        slug: "crawl-space-encapsulation",
        body: "A liner and closed vents are doing their job when the humidity stays steady. If it climbs, the seal or the dryer needs attention. Monitoring is what makes that visible.",
      },
    ],
    faqs: [
      {
        q: "Do I need monitoring if the crawl space was just encapsulated?",
        a: "You need it if you want to know the system is working without crawling under the house. The liner does not call you when the dehumidifier trips. Monitoring is the part that does. It is optional, and it is the piece we recommend most often after a Florence install.",
      },
      {
        q: "Can you monitor a system someone else installed?",
        a: "Yes. We can add monitoring to an existing encapsulation, dehumidifier, or sump pump after we look at the space and confirm what is worth watching.",
      },
      {
        q: "What will I actually see?",
        a: "Humidity and moisture conditions over time, so a slow climb is visible, not just a single reading from the day someone was under the house. The exact display depends on the equipment we install. We walk through that when we set it up.",
      },
      {
        q: "Is monitoring a substitute for encapsulation or drainage?",
        a: "It tells you what the crawl space is doing. It does not stop water or seal the soil. If the readings show a wet space, the fix is still encapsulation, a dehumidifier, a drain, or a repair. Monitoring is how you choose that fix with evidence, and how you keep it honest afterward.",
      },
    ],
    related: [
      "crawl-space-dehumidifier-installation",
      "crawl-space-encapsulation",
      "sump-pump-installation",
    ],
  },
  {
    slug: "french-drain-installation",
    name: "Interior Crawl Space Drainage",
    group: "water",
    gbpCategory: "Drainage service",
    gbpDescription:
      "Interior crawl space drainage in Florence, SC. A perforated drain along the inside of the crawl space collects water and carries it to a sump, so storm water stops sitting under the house.",
    metaTitle: "Interior Crawl Space Drainage in Florence, SC",
    metaDescription:
      "Interior crawl space drainage in Florence, SC. A drain along the inside of the crawl space collects storm water and carries it to a sump before the space is sealed.",
    h1: "Interior Crawl Space Drainage in Florence, SC",
    lede: "Collect storm water inside the crawl space and carry it to a sump, instead of letting it sit on the soil under the house.",
    intro: [
      "Interior crawl space drainage is a perforated pipe set in washed gravel along the inside of the crawl space. People often call that pipe a French drain. Water in the soil finds the gravel, enters the pipe, and is carried to a sump where the crawl space cannot empty by gravity.",
      "The drain runs where the water actually enters, then ties to a basin at the low point. A trench in a standard place, ignoring the path the water uses, is how these systems fail. The pump, the basin, and the discharge line are their own drainage services. This page is the interior drain.",
      "Drainage comes before a vapor barrier or encapsulation. A liner laid over standing water hides the water. It does not remove it. Once the water has a way out, sealing and drying can hold the space between storms.",
    ],
    localHeading: "How rain ends up under Florence homes",
    local: [
      "Florence gets heavy rain on ground that is often flat. Water that cannot soak in or run off moves to the low edge of the house. Crawl-space vents, gaps at the foundation, and settled soil do the rest. After a storm, homeowners find standing water under the floor, or a band of wet soil that never quite dries.",
      "The same pattern shows up in established neighborhoods near Dargan Street and on newer lots along Third Loop Road where the yard was graded toward the house. Gutters that dump at the foundation make it worse. An interior drain is the fix when that water is already under the house.",
      "We install interior crawl space drains across Florence, the Pee Dee, Columbia, and Myrtle Beach. On the visit we trace where the water enters the crawl space and where the discharge can leave without running back under the house.",
    ],
    signsHeading: "Signs a drain belongs in the plan",
    signs: [
      "Standing water or soggy soil in the crawl space after rain",
      "Water that ponds against the foundation and then disappears under the house",
      "A yard area that stays wet for days",
      "Efflorescence, staining, or consistently damp masonry along the crawl space wall",
      "A vapor barrier or encapsulation that got wet again after a storm",
      "Musty air and soft floors that track with rainfall, not just with summer humidity",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "Finding the water, not assuming it",
        body: "We look at the crawl space, the grade, the gutters, and where the soil stays wet after rain. The drain goes where the water is, inside the crawl space, outside along the foundation, or both.",
      },
      {
        title: "A layout and a discharge",
        body: "Depth, slope, and the place the water comes out are decided before anyone digs. The discharge has to leave the house and stay gone. Moving the puddle ten feet is not a drain.",
      },
      {
        title: "Pipe, gravel, and a clean path",
        body: "Perforated pipe is set in gravel so soil water can reach it, with the line sloped to a daylight outlet or a sump basin. Filter fabric is used where the surrounding soil would otherwise fill the gravel.",
      },
      {
        title: "The rest of the moisture plan",
        body: "Once liquid water is handled, a vapor barrier, encapsulation, or dehumidifier can do its job. If the floor or the supports have already been damaged, that repair is scoped at the same time.",
      },
    ],
    photoShot:
      "A French drain in a Florence crawl space: perforated pipe in gravel before it is covered, running to a sump basin.",
    bridgesHeading: "Drainage is the step the other work depends on",
    bridges: [
      {
        slug: "sump-pump-installation",
        body: "A French drain collects water. If the outlet is uphill or the crawl space is the low point, a sump pump is what lifts that water out. The two are designed together so the pipe has somewhere to go.",
      },
      {
        slug: "crawl-space-encapsulation",
        body: "Encapsulation keeps humid air and soil vapor out. It assumes liquid water is already handled. We drain the space first, then seal it, so the liner is not floating after the next storm.",
      },
      {
        slug: "foundation-repair",
        body: "Soil that stays saturated loses strength, and that shows up as movement in floors and foundations. A drain that keeps water away from the footing is often part of keeping a structural repair stable.",
      },
    ],
    faqs: [
      {
        q: "Is a French drain the same thing as a sump pump?",
        a: "A French drain collects water and carries it. A sump pump lifts water out of a basin when gravity cannot. Florence crawl spaces often need both: the drain gathers water along the wall, and the pump sends it outside.",
      },
      {
        q: "Should the drain be inside the crawl space or in the yard?",
        a: "Inside, when water is already under the house and needs to be intercepted at the crawl space wall. In the yard, when surface or soil water is flowing toward the foundation and can be caught before it gets there. We recommend the one that matches the path the water is taking. Some houses need both.",
      },
      {
        q: "Will a French drain stop my crawl space from flooding?",
        a: "It will if groundwater or water entering at the perimeter is the cause, and if the pipe has a working discharge. It will not fix a broken supply line, a grade that dumps roof water at the wall, or a pump that has failed. The inspection separates those.",
      },
      {
        q: "Can you install a drain and then encapsulate?",
        a: "That is the usual order in Florence when a crawl space both floods and runs humid. Drainage first, then the liner, the closed vents, and the dehumidifier. Doing it backwards means pulling up a new liner to fix the water.",
      },
      {
        q: "How much does French drain installation cost in Florence?",
        a: "Length, depth, access under the house, and whether a sump pump is part of the discharge all change the price. You get a written scope after we see where the water is going.",
      },
    ],
    related: ["sump-pump-installation", "crawl-space-encapsulation", "foundation-repair"],
  },
  {
    slug: "sump-pump-installation",
    name: "Sump Pump Installation",
    group: "water",
    gbpCategory: "Drainage service",
    gbpDescription:
      "Sump pump installation in Florence, SC. A sump pit and pump that automatically remove water from your crawl space and discharge it away from your home, often paired with a French drain.",
    metaTitle: "Sump Pump Installation in Florence, SC",
    metaDescription:
      "Sump pump installation for crawl spaces in Florence, SC. A basin, a pump, and a discharge line that send storm water away from the house when the lot will not drain itself.",
    h1: "Sump Pump Installation in Florence, SC",
    lede: "Pump water out of the crawl space automatically, and send it far enough from the foundation that it does not come back.",
    intro: [
      "When the crawl space is the low point, water will sit there until something removes it. A sump pump sits in a basin at that low point. A float turns the pump on as water rises, and a discharge line carries the water outside, well away from the house.",
      "The pump is usually the outlet for a French drain. The drain collects water along the crawl space wall and brings it to the basin. The pump does the part gravity cannot. Installing a pump with no collection system, or a drain with nowhere to go, leaves half the job undone.",
      "Storms that fill a Florence crawl space are often the storms that knock out power. We plan the discharge and talk through backup power, because a pump that cannot run at the moment it is needed is a pump that was not finished.",
    ],
    localHeading: "Sump pumps in Florence crawl spaces",
    local: [
      "A lot of Florence lots are too flat for water to leave a crawl space on its own. After a hard rain, or when the ground is already saturated, water comes through the vents and the foundation joints and stays. Homeowners describe a crawl space that is dry for months and then ankle-deep after one storm. Low lots near Lynches River hold water the same way the in-town blocks do.",
      "We also replace pumps that have been under these houses for years, including older installs off Palmetto Street: units that short-cycle, basins full of silt, and discharge lines that pop out a foot from the foundation and soak the same soil the pump just emptied. The new installation includes where the water goes, not only the pump in the hole.",
      "We install and replace sump pumps across Florence, the Pee Dee, Columbia, and Myrtle Beach. If the circuit is new, a licensed electrician handles the power. The basin, the pump, the check valve, and the discharge are scoped as one system.",
    ],
    signsHeading: "Signs you need a sump pump",
    signs: [
      "Standing water in the crawl space after rain, with no low side for it to drain to",
      "A French drain or a low corner that fills and stays full",
      "A pump that is noisy, short-cycling, or no longer keeps up",
      "A discharge line that empties against the foundation",
      "Water that returns every time the water table is high or a tropical system passes",
      "A musty, wet crawl space even though a pump is visible under the house",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "The low point, confirmed",
        body: "The basin goes where water collects, or where a new drain will deliver it. We do not set a pump in a convenient corner and hope the water finds it.",
      },
      {
        title: "Basin, pump, and switch",
        body: "A sump basin is set below the crawl space grade, with a pump and float sized for the amount of water the space sees. A check valve keeps discharged water from running straight back down the pipe.",
      },
      {
        title: "Discharge away from the house",
        body: "The line leaves the crawl space and ends where water can get away from the foundation. Dumping it at the footing refills the same soil.",
      },
      {
        title: "Power, including when the power is out",
        body: "The pump is on a suitable circuit. We walk through battery or backup options, because the storms that flood Florence crawl spaces are the ones that take the lights with them.",
      },
    ],
    photoShot:
      "A sump basin and pump in a Florence crawl space, discharge line leaving through the foundation wall, with the French drain tied into the basin.",
    bridgesHeading: "A pump is one piece of keeping the space dry",
    bridges: [
      {
        slug: "french-drain-installation",
        body: "The drain is what gathers water from along the walls and brings it to the pump. A single pit in the middle of a wet crawl space misses the water still held at the perimeter.",
      },
      {
        slug: "crawl-space-encapsulation",
        body: "Once water is being removed, encapsulation keeps soil vapor and humid air from taking over between storms. The pump handles the floods. The seal handles the humidity.",
      },
      {
        slug: "crawl-space-moisture-monitoring",
        body: "You will not hear a pump fail. Monitoring and a periodic check are how you know it ran during the last storm, or that it did not.",
      },
    ],
    faqs: [
      {
        q: "When does a Florence crawl space need a sump pump?",
        a: "When water collects there and cannot leave by gravity. Flat lots, low crawl spaces, and storms that push water through the vents are the usual reasons. If the water can daylight down a slope, a drain alone may be enough. We say which one your lot will support.",
      },
      {
        q: "Will the pump run all the time?",
        a: "It runs when water lifts the float. A pump that never stops is telling you the water source is constant, the check valve has failed, or the discharge is recycling water back to the house. That is a service problem, not normal operation.",
      },
      {
        q: "What happens when the power goes out?",
        a: "A standard pump stops. Storms that fill crawl spaces in Florence often cause outages, so we talk through a battery backup or another form of backup power as part of the installation, and we tell you what your space justifies.",
      },
      {
        q: "Can you replace the pump I already have?",
        a: "Yes. We look at the basin, the float, the check valve, and the discharge, because the failed part is often not the pump itself. Replacing a pump onto a buried discharge that ends at the foundation does not fix the crawl space.",
      },
      {
        q: "How much does sump pump installation cost?",
        a: "Basin work, the pump, the length of the discharge, electrical, and whether a French drain is feeding the basin all change the price. The inspection ends with a scope for your house.",
      },
    ],
    related: [
      "french-drain-installation",
      "crawl-space-encapsulation",
      "crawl-space-moisture-monitoring",
    ],
  },
  {
    slug: "foundation-repair",
    name: "Foundation Repair",
    group: "structure",
    gbpCategory: "Foundation repair service",
    gbpDescription:
      "Foundation repair in Florence, SC. We inspect for the cause of cracks, settling, and sticking doors, and recommend a repair plan that addresses the cause, including the moisture that often contributes.",
    metaTitle: "Foundation Repair in Florence, SC",
    metaDescription:
      "Foundation repair in Florence, SC. We trace cracks, sticking doors, and settlement to a cause, including crawl space moisture and drainage, before recommending a repair.",
    h1: "Foundation Repair in Florence, SC",
    lede: "Find out why the house is cracking, sticking, or sloping, then repair the cause, including the moisture under and around it.",
    intro: [
      "Foundation movement shows up upstairs long before anyone looks at the footing. Doors that suddenly stick, cracks that stair-step through brick, a floor that slopes toward one corner, and gaps opening at the trim are the usual reasons Florence homeowners call. Those are symptoms. The repair has to match the cause.",
      "Around here the cause is often tied to water. Soil that stays wet loses the ability to support what it once held. Soil that washes out from under a footing leaves a gap. In a crawl space, the same moisture rots the wood posts, girders, and joists that are holding the floor, which feels like a foundation problem from the living room and is a crawl-space problem from below.",
      "We inspect both. Drainage, humidity, and the condition of the supports are part of a foundation visit, because a structural repair sitting in the same wet soil tends to be a repair you make twice. You get an explanation of what moved, why, and which repair fits, including when the right move is to monitor rather than to build.",
    ],
    localHeading: "Foundation problems we see in Florence homes",
    local: [
      "Florence houses span a wide range of construction. Older homes near downtown Florence and Evans Street often sit on piers and crawl spaces. Later brick homes may have a crawl space, a slab, or a mix. The symptoms overlap, and the repairs do not. A crack in a crawl-space foundation wall, a pier that has sunk, and a slab that has settled are three different jobs.",
      "What they share, in this climate, is water. Heavy rain, gutters discharging at the footing, and crawl spaces that stay humid for months show up again and again when we trace a sticking door or a new crack. Treating the crack and leaving the water is how the crack reopens.",
      "We do foundation inspections and repairs across Florence, the Pee Dee, Columbia, and Myrtle Beach. The visit covers the inside, the outside grade, and the crawl space. You leave with a cause, not a list of products.",
    ],
    signsHeading: "Signs that deserve a foundation inspection",
    signs: [
      "Stair-step cracks in brick, or cracks in the foundation wall that are widening",
      "Doors and windows that stick, or that used to latch and no longer do",
      "Floors that slope, bounce, or feel soft along one side of the house",
      "Gaps between walls and the ceiling, the floor, or the trim",
      "A porch, chimney, or garage that is separating from the house",
      "Soil washed out from under a footing, or a crawl space pier that is no longer carrying load",
      "Chronic wet soil or standing water along the foundation",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "Documentation, not a glance",
        body: "We look at cracks, floors, doors, the grade around the house, and the crawl space. Moisture, drainage, and the condition of wood supports are written down with the structural symptoms.",
      },
      {
        title: "A cause you can follow",
        body: "Settlement, eroded or saturated soil, and rotted or failed crawl-space supports each point to a different repair. We tell you which one we are looking at, and what we would need to see to be sure.",
      },
      {
        title: "A repair matched to that cause",
        body: "The recommendation names the work: drainage, new or supplemental supports, repair of damaged wood, or a foundation stabilization method appropriate to how the house is built. We do not prescribe a system before the inspection.",
      },
      {
        title: "Moisture control so the repair can last",
        body: "If water or humidity helped cause the movement, encapsulation, a French drain, or a sump pump is part of protecting the repair. Structural work and moisture work are scoped together when they need to be.",
      },
    ],
    photoShot:
      "A Florence foundation inspection: a stair-step brick crack measured, and the crawl space pier or girder below the same area of the house.",
    bridgesHeading: "Foundation work and moisture work are often the same project",
    bridges: [
      {
        slug: "sagging-floor-repair",
        body: "A sloping floor over a crawl space is often failed joists, girders, or piers, not a footing that has dropped. Floor repair addresses that structure. Foundation repair addresses the masonry and the footings. The inspection says which one your house needs, and sometimes it needs both.",
      },
      {
        slug: "french-drain-installation",
        body: "Saturated soil beside a footing is a common reason Florence foundations move. A drain that keeps water from sitting there is part of the repair, not a separate nice-to-have.",
      },
      {
        slug: "crawl-space-encapsulation",
        body: "Dry wood holds. A crawl space left humid will keep rotting the supports under a floor you just repaired. When the inspection shows that pattern, encapsulation is how the structural work is protected.",
      },
    ],
    faqs: [
      {
        q: "How do I know if a crack in my Florence home is serious?",
        a: "Hairline cracks from ordinary shrinkage are common. Cracks that widen, stair-step through brick, or show up alongside sticking doors and a sloping floor are the ones to inspect. The crack's shape is a clue. The crawl space and the drainage usually hold the answer.",
      },
      {
        q: "Can crawl space moisture cause foundation problems?",
        a: "It contributes in two ways we see regularly. Constantly wet soil can lose strength or wash out from under supports. Damp crawl spaces rot the wood that holds the floor, which feels like foundation movement inside the house. Both are reasons a foundation visit includes the crawl space.",
      },
      {
        q: "Do you repair crawl space foundations and slab foundations?",
        a: "Tell us how the house is built. Crawl-space foundation walls, piers, and the wood structure they carry are the core of this work. If your home is on a slab, say so when you call and we will tell you whether the problem is one we repair.",
      },
      {
        q: "What happens during a foundation inspection?",
        a: "We look at the symptoms you can see, then at the structure and the moisture under and around the house. You get a plain explanation of the cause and a written recommendation. Some houses need repair now. Some need drainage and a plan to watch the crack.",
      },
      {
        q: "How much does foundation repair cost in Florence?",
        a: "It depends on the cause, how much of the house is affected, and whether drainage or crawl-space repair is required to make the structural work hold. There is no honest flat price before that inspection.",
      },
    ],
    related: ["sagging-floor-repair", "french-drain-installation", "crawl-space-encapsulation"],
  },
  {
    slug: "sagging-floor-repair",
    name: "Sagging and Uneven Floor Repair",
    group: "structure",
    gbpCategory: "Foundation repair service",
    gbpDescription:
      "Sagging and uneven floor repair (floor leveling) in Florence, SC. We find why floors have dropped, often moisture-damaged or settled supports, and restore support so floors can be leveled and stay that way.",
    metaTitle: "Sagging Floor Repair in Florence, SC",
    metaDescription:
      "Sagging and uneven floor repair in Florence, SC. We level crawl-space floors by repairing the joists, girders, and supports underneath, then address the moisture that weakened them.",
    h1: "Sagging & Uneven Floor Repair in Florence, SC",
    lede: "Lift and re-support floors that sag, slope, or bounce, by repairing the structure under them and the moisture that weakened it.",
    intro: [
      "In a Florence house built over a crawl space, a sagging floor is usually a problem you can see from underneath. Joists and girders soften when they stay damp. Piers and posts settle or rot at the bottom. The floor above follows whatever dropped. From the living room it feels like a low spot, a bounce, or a door that drags.",
      "Floor leveling, in this kind of house, means restoring support and bringing the floor back toward level where the structure can take it. It is a structural repair: sistered or replaced wood, new or supplemental posts, and piers that are carrying load again. It is not a coating poured over the finished floor, and it is not the process used to raise a concrete slab.",
      "Moisture is why so many of these floors sag in the first place. A repair that leaves the crawl space wet is a repair with an expiration date. When the inspection shows damp wood or wet soil, encapsulation, drainage, or a dehumidifier is scoped with the leveling so the new supports stay dry.",
    ],
    localHeading: "Why floors sag in Florence crawl space homes",
    local: [
      "The houses where we do this work are the crawl-space homes across Florence: older pier houses near Lucas Street and the ranches with a low wood floor over dirt. Years of humid air, a missing or torn ground cover, and the occasional storm that leaves water under the house take the strength out of the lumber. The floor does not fail on a Tuesday. It eases down until furniture rolls and trim no longer meets the floor.",
      "Sometimes the wood is still sound and a pier or a masonry support has settled. Sometimes both have happened, and the low spot in the hallway is sitting over a girder that is rotten at one end and unsupported at the other. The crawl space tells us which, and the repair follows that, not a standard package of jacks.",
      "We repair sagging floors across Florence, the Pee Dee, Columbia, and Myrtle Beach. If your home is on a concrete slab rather than a crawl space, tell us. That is a different kind of leveling, and we would rather say so before a visit than after.",
    ],
    signsHeading: "Signs the floor structure needs repair",
    signs: [
      "Floors that slope, dip, or feel soft or bouncy",
      "Gaps that have opened under baseboards",
      "Tile cracks or flooring seams that keep separating in the same spot",
      "Doors that drag or no longer latch because the opening racked",
      "A girder, joist, or post under the house that is cracked, crushed, or soft",
      "Masonry piers that have settled, leaned, or lost contact with the beam",
    ],
    stepsHeading: "What's included",
    steps: [
      {
        title: "The structure, measured",
        body: "We get under the house and look at joists, girders, posts, and piers, and we note where the floor above has dropped. Moisture readings tell us whether the wood failed because it got wet.",
      },
      {
        title: "The thing that actually failed",
        body: "Rotted lumber, an undersized or broken girder, and a settled pier are different repairs. We name which one is holding the low spot, including when more than one is involved.",
      },
      {
        title: "Support, then a careful lift",
        body: "Damaged members are repaired or supplemented, and the floor is raised gradually toward level where it is safe to do that. Old plaster, tile, and plumbing can limit how far a floor should move. We say so before we lift.",
      },
      {
        title: "A dry crawl space under the new work",
        body: "If moisture caused the damage, the repair includes keeping the crawl space dry: a vapor barrier or encapsulation, drainage if water is entering, and humidity control. Otherwise the next board rots the same way.",
      },
    ],
    photoShot:
      "Supplemental supports under a girder in a Florence crawl space, with a level reference showing the floor above being brought back up.",
    bridgesHeading: "Leveling the floor and drying the crawl space",
    bridges: [
      {
        slug: "foundation-repair",
        body: "Some low floors are a footing or a foundation wall that moved. Some are the wood between that wall and the subfloor. Foundation repair and floor repair meet in the crawl space, and the inspection separates them.",
      },
      {
        slug: "crawl-space-encapsulation",
        body: "Wet wood is why a lot of Florence floors sag. Encapsulation is how the crawl space stops supplying that moisture after the structure has been repaired.",
      },
      {
        slug: "crawl-space-moisture-monitoring",
        body: "A repaired floor should stay where it was set. Monitoring is a simple way to know the crawl space under it is still dry, instead of discovering the next sag when a door starts to stick again.",
      },
    ],
    faqs: [
      {
        q: "Why do floors sag in Florence houses?",
        a: "In crawl-space homes, the usual reasons are wood that has stayed damp long enough to lose strength, and piers or posts that have settled or rotted so they no longer carry the beam. Both are common where the crawl space was vented, uncovered, and occasionally wet. The inspection shows which one you have.",
      },
      {
        q: "Is this the same as leveling a concrete slab?",
        a: "This is structural work under a wood floor: joists, girders, posts, and piers. Slab leveling is a different process for houses built on concrete. Tell us which foundation you have and we will tell you if we are the right company for it.",
      },
      {
        q: "Can a sagging floor be brought back to level?",
        a: "Many can, lifted gradually onto sound supports. How far it should go depends on the condition of the wood and on the finishes and plumbing above it. We will tell you what is realistic for your house rather than promising a perfectly flat floor in every case.",
      },
      {
        q: "Will the floor sag again?",
        a: "It can, if the crawl space stays wet and the next beam rots. That is why moisture control is part of the recommendation whenever damp wood is what we find. A dry crawl space is what lets the repair stay put.",
      },
      {
        q: "How much does sagging floor repair cost in Florence?",
        a: "It depends on how much structure has to be repaired or added, how far the floor has dropped, access in the crawl space, and whether drainage or encapsulation is part of keeping it dry. The price comes after we are under the house.",
      },
    ],
    related: ["foundation-repair", "crawl-space-encapsulation", "crawl-space-moisture-monitoring"],
  },
  ...EXTRA_SERVICES,
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const servicesByGroup = () =>
  (Object.keys(GROUPS) as ServiceGroup[]).map((key) => ({
    key,
    ...GROUPS[key],
    services: SERVICES.filter((s) => s.group === key),
  }));
