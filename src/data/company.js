/* ──────────────────────────────────────────────────────────────
   Company details, navigation and About-page copy.
   Edit text, links and contact details here — components only
   render it.
   ────────────────────────────────────────────────────────────── */

// TODO: confirm the phone number and opening hours with the owner.
export const COMPANY = {
  name: "Fitz Appliance",
  tagline: "Repair Experts",
  owner: "Fritz Etienne",
  phone: "(305) 508-9720",
  phoneHref: "tel:+13055089720",
  hours: "Mon – Sat, 8 AM – 6 PM",
  city: "Homestead, FL 33033",
  region: "Homestead & South Miami-Dade",
  founded: 2015,
  bbbRating: "A+",
  bbbLogo: "/images/bbb-seal.webp", // light copy of public/images/bbb-logo.png
  bbbUrl: "https://www.bbb.org/us/fl/homestead/profile/appliance-repair/mr-appliance-of-homestead-0633-90431092",
  license: "Miami-Dade County licensed",
  homeAdvisorUrl: "https://www.homeadvisor.com/rated.FitzAppliance.163161254.html",
  mapEmbed: "https://maps.google.com/maps?q=Homestead,+FL&t=&z=11&ie=UTF8&iwloc=&output=embed",
};

/* ── Navigation ──────────────────────────────────────────────────
   `mega: true` opens the Services mega menu on desktop and an
   accordion on mobile (items come from data/services.js).        */
export const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", mega: true },
  { label: "About", href: "/about-us" },
  { label: "Service Area", href: "/service-area" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS = [
  { label: "About Us", href: "/about-us" },
  { label: "All Services", href: "/services" },
  { label: "Service Area", href: "/service-area" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

/* ── About page ──────────────────────────────────────────────────
   TODO: replace the story with the owner's own words.            */
export const ABOUT = {
  story: [
    `${COMPANY.name} was founded by ${COMPANY.owner} in ${COMPANY.founded} with a simple idea: treat every customer’s home the way you’d want your own treated.`,
    `What started as one technician and a van has grown into a trusted name across ${COMPANY.region}, earning an ${COMPANY.bbbRating} rating with the Better Business Bureau along the way.`,
    "Today we repair every major household appliance, from refrigerators and washers to ovens, dishwashers and ice makers.",
  ],
  values: [
    { title: "Honesty first", text: "Clear quotes, straight answers, and no upselling parts you don’t need." },
    { title: "Craftsmanship", text: "We find the root cause so the same problem doesn’t come back next month." },
    { title: "Local commitment", text: "We live and work here. Our reputation in Homestead is everything." },
  ],
};
