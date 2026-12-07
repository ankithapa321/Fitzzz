/* ──────────────────────────────────────────────────────────────
   Section copy for the home page and shared blocks.
   ────────────────────────────────────────────────────────────── */

/* ── Trust strip ─────────────────────────────────────────────── */
export const TRUST_ITEMS = [
  { icon: "Award", title: "A+ BBB Rating", text: "No complaints on file", link: "bbb" },
  { icon: "ShieldCheck", title: "Licensed Local Pros", text: "Miami-Dade licensed" },
  { icon: "CalendarCheck", title: "Since 2015", text: "10+ years in Homestead" },
  { icon: "Wrench", title: "All Major Brands", text: "Residential appliances" },
];

/* ── How it works ────────────────────────────────────────────── */
export const PROCESS = [
  { title: "Book", text: "Call or book online and tell us what your appliance is doing." },
  { title: "Diagnose", text: "A technician arrives in your window and pinpoints the real problem." },
  { title: "Approve", text: "You get a clear, upfront quote before any work begins." },
  { title: "Repair", text: "We fix it, test it and leave your space as clean as we found it." },
];

/* ── Why choose us ───────────────────────────────────────────── */
export const WHY_POINTS = [
  { title: "Upfront, honest pricing", text: "You approve the quote before we pick up a tool. No hidden fees." },
  { title: "Repair over replace", text: "We’ll tell you straight when a repair makes sense and when it doesn’t." },
  { title: "Respect for your home", text: "On time, shoe covers on, work area cleaned when we’re done." },
];

export const STATS = [
  { value: 2015, from: 1990, suffix: "", label: "Year founded" },
  { value: 10, from: 0, suffix: "+", label: "Years serving Homestead" },
  { value: 10, from: 0, suffix: "+", label: "Appliance types" },
];

/* ── Brands ──────────────────────────────────────────────────── */
export const BRANDS = ["Whirlpool", "Samsung", "LG", "GE", "Frigidaire", "Maytag", "KitchenAid", "Bosch", "Kenmore", "Electrolux", "Sub-Zero", "Viking"];

/* ── Service area ────────────────────────────────────────────── */
export const TOWNS = ["Homestead", "Florida City", "Cutler Bay", "Palmetto Bay", "Redland", "Princeton", "Naranja", "Leisure City", "Goulds", "Kendall"];

/* ── Reviews ─────────────────────────────────────────────────────
   SAMPLE placeholders. Replace with real, verbatim reviews (with
   permission) from HomeAdvisor / Google, then set sample: false. */
/* Where reviews come from. Ratings/counts as shown on each site (Dec 2026);
   update them when new reviews come in. HomeAdvisor's 4.2 = average of its 5 reviews. */
export const REVIEW_SOURCES = {
  google: {
    name: "Google",
    rating: 5.0,
    count: 3,
    url: "https://www.google.com/maps/search/?api=1&query=Fitz%27s+Appliance+LLC+Homestead+FL",
  },
  homeadvisor: {
    name: "HomeAdvisor",
    rating: 4.2,
    count: 5,
    url: "https://www.homeadvisor.com/rated.FitzAppliance.163161254.html",
  },
};

/* Real customer reviews, copied from the source sites.
   source: "google" | "homeadvisor" — controls the logo on the card.
   Names are shortened to first name + last initial. Long reviews get a "Read more" toggle.
   The first 3 show on the home page. */
export const REVIEWS = [
  {
    source: "google",
    name: "Richard M.",
    rating: 5,
    date: "2025",
    service: "Samsung oven repair",
    title: "Incredible service and people you can actually trust",
    text: "I honestly can’t say enough good things about Fitz’s Appliance. They came to fix my Samsung oven yesterday, and I was blown away by how fast, professional, and knowledgeable they were. They showed up on time, got straight to work, and had everything running perfectly before I even realized it. They’re friendly, polite, and clearly know exactly what they’re doing. You just feel instantly at ease with them. They even left the area spotless afterward, which says a lot about how much pride they take in their work. And the price? Super fair — especially for this level of service. I’ve used them more than once now, and every single time they’ve been consistent and reliable. They’re the kind of people who make you realize you don’t need appliance insurance… you just need their phone number. If you’re anywhere in Miami-Dade, Broward, or Palm Beach County, do yourself a favor and call Fitz’s Appliance. They’re that good, honest, hardworking, and genuinely great people who deserve all the success in the world.",
  },
  {
    source: "homeadvisor",
    name: "Richard M.",
    rating: 5,
    date: "Apr 2024",
    service: "Sub-Zero refrigerator repair",
    text: "I had a major problem with my Sub-Zero fridge and I contacted Fitz's Appliance. They are so so good and professional. They spend all the time needed, no rush until the work was perfectly completed. They had to replace many parts and they came from the original Sub-Zero manufacture. Price was the lowest and the most honest of all the other 3 companies that I called […] I highly recommend Fitz's Appliance to everyone in case you need a beyond good appliance repair company.",
  },
  {
    source: "google",
    name: "Arun B.",
    rating: 5,
    date: "2025",
    service: "Dishwasher repair",
    title: "Great price",
    text: "Use them and thank me later - Topnotch Service !!",
  },
  {
    source: "homeadvisor",
    name: "Donald T.",
    rating: 5,
    date: "Oct 2026",
    service: "Oven or stovetop repair",
    text: "Yes really good job",
  },
  {
    source: "google",
    name: "Jean M.",
    rating: 5,
    date: "2025",
    service: "Appliance repair",
    text: "Fritz was [on] time and did a great job.",
  },
  {
    source: "homeadvisor",
    name: "Christelle H.",
    rating: 5,
    date: "Apr 2024",
    service: "Appliance repair",
    text: "Reliable, fast and efficient. Highly recommended",
  },
];

/* ── FAQ ─────────────────────────────────────────────────────── */
export const FAQS = [
  { q: "How quickly can you come out?", a: "We schedule most repairs within the same week, and often sooner. Call us and we’ll give you the earliest available window." },
  { q: "Is there a fee for diagnosing the problem?", a: "There is a service call fee for the visit and diagnosis. If you go ahead with the repair, we’ll explain how it’s applied, and you always see the full quote before work begins." },
  { q: "Which brands do you repair?", a: "All major residential brands, including Whirlpool, Samsung, LG, GE, Frigidaire, Maytag, KitchenAid, Bosch, Kenmore and more." },
  { q: "Should I repair or replace my appliance?", a: "A good rule: if the repair costs less than half the price of a new unit and the appliance isn’t near the end of its life, repairing usually makes sense. We’ll give you an honest recommendation either way." },
  { q: "Are you licensed?", a: "Yes. We hold a Miami-Dade County business license and carry an A+ rating with the Better Business Bureau." },
  { q: "What areas do you serve?", a: "Homestead, Florida City, Cutler Bay, Palmetto Bay, Redland, Princeton, Naranja, Leisure City, Goulds, Kendall and nearby South Miami-Dade communities." },
];
