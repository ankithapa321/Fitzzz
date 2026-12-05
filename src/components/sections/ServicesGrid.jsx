import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";
import Icon from "../ui/Icon";
import { COMPANY } from "../../data/company";
import { SERVICES, servicePath } from "../../data/services";
import { alt, photo } from "../../data/images";

/**
 * Grid of service cards.
 *  Home:          <ServicesGrid limit={7} />   (7 cards + "Something else?" card)
 *  Services page: <ServicesGrid showHeader={false} />
 */
export default function ServicesGrid({ limit, showHeader = true, tone = "bg-white" }) {
  const list = limit ? SERVICES.slice(0, limit) : SERVICES;

  // Moves the orange spotlight with the cursor
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section id="services" className={`py-20 md:py-28 ${tone}`}>
      <div className="container-x">
        {showHeader && (
          <SectionHeader
            center
            eyebrow="Our Services"
            title="Expert repair for every appliance in your home"
            accent="appliance"
            text="From the kitchen to the laundry room, our technicians fix the problem at the source and test it before we leave."
          />
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 0.09} className="h-full">
              <Link
                to={servicePath(s.slug)}
                onPointerMove={onMove}
                className="card-rise group relative isolate flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-white transition-all duration-500 ease-premium hover:-translate-y-2 hover:border-transparent hover:shadow-soft"
              >
                {/* Photo (zooms on hover) + icon badge */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={photo(s.image, 640)}
                    alt={alt(s.image)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-premium group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />
                  <span className="absolute -bottom-6 left-6 grid h-[52px] w-[52px] place-items-center rounded-2xl border-4 border-white bg-navy text-brand shadow-soft transition-all duration-500 ease-premium group-hover:-rotate-6 group-hover:border-navy-soft group-hover:bg-brand group-hover:text-white">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-6 pb-7 pt-10">
                  <h3 className="mb-2.5 font-display text-[22px] font-semibold text-navy transition-colors duration-500 group-hover:text-white">{s.title}</h3>
                  <p className="flex-1 text-[14.5px] text-muted transition-colors duration-500 group-hover:text-[#a9bccf]">{s.intro.split(".")[0]}.</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-btn transition-all duration-500 group-hover:gap-3 group-hover:text-brand">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}

          {/* "Something else?" card (home page only) */}
          {limit && (
            <Reveal delay={0.27} className="h-full">
              <div className="relative isolate flex h-full min-h-[270px] flex-col justify-between overflow-hidden rounded-[18px] bg-brand-btn px-6 pb-7 pt-8 text-white">
                <img src={photo("toolsClose", 640)} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-15 mix-blend-luminosity" />
                <div>
                  <h3 className="mb-2.5 font-display text-[22px] font-semibold">Something else broken?</h3>
                  <p className="text-[14.5px] text-white/85">Cooktops, wine coolers, range hoods and more. Tell us what’s happening and we’ll take a look.</p>
                </div>
                <div>
                  <Link to="/services" className="inline-flex items-center gap-2 text-sm font-bold">
                    View all services <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href={COMPANY.phoneHref} className="mt-2 block text-sm text-white/85 underline-offset-4 hover:underline">
                    or call {COMPANY.phone}
                  </a>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
