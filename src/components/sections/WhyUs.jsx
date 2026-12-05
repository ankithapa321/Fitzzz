import { Check, Wrench } from "lucide-react";
import Reveal from "../ui/Reveal";
import Counter from "../ui/Counter";
import Button from "../ui/Button";
import { COMPANY } from "../../data/company";
import { STATS, WHY_POINTS } from "../../data/content";
import { alt, photo } from "../../data/images";

/** Illustration on the left, reasons + stats on the right. `showLink` adds "More about us". */
export default function WhyUs({ showLink = false }) {
  return (
    <section className="bg-mist py-20 md:py-28">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* ── Visual ── */}
        <Reveal x={-50} className="relative">
          {/* Photo: change "technician" in data/images.js to a real photo of the owner / van */}
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[28px] bg-navy">
            <img
              src={photo("technician", 900)}
              alt={alt("technician")}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1.6s] ease-premium group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent" />
            <span className="absolute right-6 top-6 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-bold text-navy backdrop-blur">
              <Wrench className="h-4 w-4 text-brand-btn" /> Owner-led since {COMPANY.founded}
            </span>
          </div>

          {/* Small second photo overlapping the corner */}
          <div className="absolute -left-6 -top-6 hidden h-36 w-36 overflow-hidden rounded-2xl border-[6px] border-mist shadow-lift lg:block">
            <img src={photo("tools", 400)} alt={alt("tools")} loading="lazy" className="h-full w-full object-cover" />
          </div>

          <div className="relative mx-4 -mt-10 flex max-w-[290px] items-center gap-4 rounded-[18px] bg-white p-6 shadow-lift sm:absolute sm:-right-7 sm:bottom-12 sm:m-0">
            <div className="font-display text-[44px] leading-none text-brand-btn">
              <Counter to={10} suffix="+" />
            </div>
            <p className="text-sm leading-snug text-muted">
              <strong className="block text-navy">Years of local service</strong>
              Owner-led in Homestead since {COMPANY.founded}
            </p>
          </div>
        </Reveal>

        {/* ── Content ── */}
        <div>
          <Reveal>
            <span className="eyebrow">Why {COMPANY.name}</span>
            <h2 className="section-title mb-5">
              A neighbor you can <span className="accent">trust</span> in your home
            </h2>
            <p className="text-lg text-muted">
              Founded by {COMPANY.owner}, {COMPANY.name} is a local, owner-led business. You get the care of a small shop with the skill of a
              seasoned pro.
            </p>
          </Reveal>

          <ul className="my-10 grid gap-6">
            {WHY_POINTS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={0.1 + i * 0.09} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-brand-btn shadow-[0_2px_8px_rgb(9_44_76/0.06)]">
                  <Check className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <h4 className="mb-1 text-[17px] font-bold text-navy">{p.title}</h4>
                  <p className="text-[15px] text-muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <div className="grid gap-4 sm:grid-cols-3">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={0.1 + i * 0.09} className="rounded-[18px] border border-line bg-white p-5">
                <div className="font-display text-[40px] leading-none text-navy">
                  <Counter to={s.value} from={s.from} />
                  <span className="text-brand">{s.suffix}</span>
                </div>
                <small className="text-[13.5px] text-muted">{s.label}</small>
              </Reveal>
            ))}
          </div>

          {showLink && (
            <Reveal delay={0.3}>
              <Button href="/about-us" variant="outline" className="mt-9">
                More about us
              </Button>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
