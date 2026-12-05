/* ──────────────────────────────────────────────────────────────
   All website photos in one place.

   These are free stock photos from Unsplash (free for commercial
   use, no attribution required). To use the business's OWN photos
   (recommended — real techs, real van, real jobs):
     1. put the file in /public/images/   e.g. public/images/team.jpg
     2. change the value here to "/images/team.jpg"
   Components call photo(key, width) so sizes stay optimised.
   ────────────────────────────────────────────────────────────── */

const unsplash = (id) => `https://images.unsplash.com/photo-${id}`;

export const IMAGES = {
  /* Appliances (used on service cards + service pages) */
  fridge: { src: unsplash("1536353284924-9220c464e262"), alt: "Stainless steel French-door refrigerator" },
  washer: { src: unsplash("1626806787461-102c1bfaaea1"), alt: "White front-load washing machine" },
  dryer: { src: unsplash("1638949493140-edb10b7be2f3"), alt: "Row of washers and dryers in a laundry room" },
  dishwasher: { src: unsplash("1736390755053-f57997f7931b"), alt: "Loading dishes into a dishwasher" },
  oven: { src: unsplash("1584269600519-112d071b35e6"), alt: "Stainless steel wall oven" },
  cooktop: { src: unsplash("1728509741559-44172bcd86b3"), alt: "Blue flame on a gas cooktop burner" },
  microwave: { src: unsplash("1626143508000-4b5904e5e84a"), alt: "Silver microwave on a marble countertop" },
  ice: { src: unsplash("1590430752967-d0e116909be1"), alt: "Pile of clear ice cubes" },
  freezer: { src: unsplash("1722603929403-de9e80c46a9a"), alt: "Refrigerator freezer with its door open" },
  wine: { src: unsplash("1749983030057-801e003ad976"), alt: "Wine bottles inside a wine cooler" },

  /* People, tools and rooms (hero, about, page banners) */
  technician: { src: unsplash("1625148230889-8195e85aae6b"), alt: "Technician holding a power tool" },
  tools: { src: unsplash("1540103711724-ebf833bde8d1"), alt: "Assorted repair hand tools" },
  toolsClose: { src: unsplash("1581783898377-1c85bf937427"), alt: "Hammer and screwdriver" },
  kitchen: { src: unsplash("1556911220-bff31c812dba"), alt: "Modern white kitchen with marble island" },
  kitchenWide: { src: unsplash("1617228069096-4638a7ffc906"), alt: "Modern kitchen with island and large window" },
  laundry: { src: unsplash("1778731660248-044f78e8c1fb"), alt: "Modern laundry room with matching washer and dryer" },
  laundryPair: { src: unsplash("1626806819282-2c1dc01a5e0c"), alt: "Washer and dryer side by side" },
};

/**
 * Returns a sized image URL. Local files ("/images/…") are returned as-is.
 * photo("kitchen", 1600) → https://images.unsplash.com/…?w=1600&q=75&auto=format&fit=crop
 */
export function photo(key, width = 1200) {
  const src = IMAGES[key]?.src ?? key;
  return src.startsWith("http") ? `${src}?w=${width}&q=75&auto=format&fit=crop` : src;
}

export const alt = (key) => IMAGES[key]?.alt ?? "";
