/* ──────────────────────────────────────────────────────────────
   Services. Each entry gets its own page at /<slug>
   (e.g. /refrigerator-repair) via pages/SlugPage.jsx.
   `icon` is a name from components/ui/Icon.jsx; `image` is a key in data/images.js.
   ────────────────────────────────────────────────────────────── */

export const SERVICES = [
  {
    slug: "refrigerator-repair",
    image: "fridge", // key in data/images.js
    title: "Refrigerator Repair",
    short: "Cooling, leaks, compressors",
    icon: "Refrigerator",
    intro:
      "A warm fridge puts your groceries and your budget at risk. We diagnose cooling, defrost and water problems on all types: French-door, side-by-side, top- and bottom-freezer, and built-in.",
    problems: ["Not cooling or too warm", "Freezer works, fridge doesn’t", "Leaking water inside or underneath", "Loud buzzing or clicking", "Frost build-up on the back wall", "Water dispenser not working"],
  },
  {
    slug: "washer-repair",
    image: "washer", // key in data/images.js
    title: "Washer Repair",
    short: "Drain, spin, leaks, noise",
    icon: "WashingMachine",
    intro:
      "From front-load to top-load and stackable units, we fix the washers South Florida families rely on every day, often in a single visit.",
    problems: ["Won’t drain or spin", "Leaking onto the floor", "Shaking or walking during spin", "Door or lid won’t lock", "Not filling with water", "Error codes on the display"],
  },
  {
    slug: "dryer-repair",
    image: "dryer", // key in data/images.js
    title: "Dryer Repair",
    short: "No heat, drum, vents",
    icon: "Wind",
    intro:
      "A dryer that won’t heat is more than an inconvenience. It can be a safety issue. We repair gas and electric dryers and check venting while we’re there.",
    problems: ["No heat or low heat", "Takes too long to dry", "Drum won’t turn", "Squeaking or thumping", "Shuts off mid-cycle", "Won’t start at all"],
  },
  {
    slug: "dishwasher-repair",
    image: "dishwasher", // key in data/images.js
    title: "Dishwasher Repair",
    short: "Not cleaning or draining",
    icon: "Utensils",
    intro:
      "Dirty dishes after a full cycle? Standing water? We repair pumps, spray arms, door latches and control boards on all major dishwasher brands.",
    problems: ["Dishes still dirty", "Standing water in the tub", "Leaking from the door", "Won’t start or latch", "Not drying", "Strange smells or noises"],
  },
  {
    slug: "oven-range-repair",
    image: "oven", // key in data/images.js
    title: "Oven & Range Repair",
    short: "Gas & electric",
    icon: "CookingPot",
    intro:
      "Uneven baking, an oven that won’t heat, or a burner that won’t light: we repair gas and electric ranges, wall ovens and double ovens.",
    problems: ["Oven not heating", "Uneven or wrong temperature", "Igniter clicking, no flame", "Broken bake or broil element", "Control panel not responding", "Door won’t close properly"],
  },
  {
    slug: "cooktop-repair",
    image: "cooktop", // key in data/images.js
    title: "Cooktop Repair",
    short: "Burners, igniters, glass",
    icon: "Flame",
    intro: "Gas, electric and induction cooktops: we restore even heat and safe ignition so you can get back to cooking.",
    problems: ["Burner won’t light or heat", "Constant igniter clicking", "Induction errors", "Uneven flame", "Knobs or switches failing", "Cracked glass top"],
  },
  {
    slug: "microwave-repair",
    image: "microwave", // key in data/images.js
    title: "Microwave Repair",
    short: "Built-in & over-the-range",
    icon: "Microwave",
    intro: "We repair built-in and over-the-range microwaves, including vent fans and lights, so you don’t have to remove the whole unit.",
    problems: ["Runs but doesn’t heat", "Turntable won’t spin", "Sparking inside", "Keypad not working", "Vent fan or light out", "Door switch problems"],
  },
  {
    slug: "ice-maker-repair",
    image: "ice", // key in data/images.js
    title: "Ice Maker Repair",
    short: "No ice, leaks, jams",
    icon: "Snowflake",
    intro: "In the Florida heat, ice matters. We fix built-in and standalone ice makers that stop producing, jam or leak.",
    problems: ["No ice production", "Small or hollow cubes", "Ice clumping or jamming", "Leaking water", "Bad-tasting ice", "Dispenser not working"],
  },
  {
    slug: "freezer-repair",
    image: "freezer", // key in data/images.js
    title: "Freezer Repair",
    short: "Chest & upright",
    icon: "ThermometerSnowflake",
    intro: "Protect what’s stored in your chest or upright freezer. We restore proper temperature and stop frost and leaks.",
    problems: ["Not freezing", "Too much frost", "Running constantly", "Door seal failing", "Loud noises", "Water on the floor"],
  },
  {
    slug: "wine-cooler-repair",
    image: "wine", // key in data/images.js
    title: "Wine Cooler Repair",
    short: "Temperature & fans",
    icon: "Wine",
    intro: "Your collection deserves steady temperatures. We service freestanding and built-in wine and beverage coolers.",
    problems: ["Temperature swings", "Not cooling", "Fan noise", "Condensation inside", "Display or controls failing", "Lights not working"],
  },
];

export const serviceBySlug = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));
export const servicePath = (slug) => `/${slug}`;

/* Shown on every service page */
export const WHAT_TO_EXPECT =
  "Your technician arrives in a scheduled window, diagnoses the problem and gives you a clear, upfront quote. Nothing is repaired until you approve it. Once fixed, we test the appliance in front of you and clean up the work area.";
