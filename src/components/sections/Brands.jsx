import { BRANDS } from "../../data/content";

/** Endless scrolling strip of brand names (pauses on hover). */
export default function Brands() {
  return (
    <section className="pause-on-hover overflow-hidden border-y border-line bg-white py-14" aria-label="Brands we service">
      <p className="mb-6 text-center text-[13px] font-bold uppercase tracking-[0.16em] text-muted">We repair all major brands</p>
      <div className="marquee-mask">
        <div className="flex w-max animate-marquee">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span key={i} aria-hidden={i >= BRANDS.length} className="whitespace-nowrap px-10 font-display text-3xl text-[#9aabbd] transition-colors hover:text-navy">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
