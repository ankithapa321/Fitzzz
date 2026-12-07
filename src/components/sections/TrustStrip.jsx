import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";
import { TRUST_ITEMS } from "../../data/content";
import { COMPANY } from "../../data/company";

const LINKS = { bbb: COMPANY.bbbUrl };

/** White card that overlaps the bottom of the hero above it. */
export default function TrustStrip() {
  return (
    <section className="relative z-10 -mt-[70px]">
      <div className="container-x">
        <div className="grid divide-y divide-line rounded-[28px] border border-line bg-white shadow-lift sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {TRUST_ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.09} className="group relative flex items-center gap-4 px-7 py-7">
              {item.link === "bbb" ? (
                <span className="grid h-[60px] w-[52px] shrink-0 place-items-center transition-transform duration-500 ease-premium group-hover:scale-105">
                  <img src={COMPANY.bbbLogo} alt="BBB A+ rated" className="h-[60px] w-auto" />
                </span>
              ) : (
                <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-2xl bg-mist text-brand-btn transition-all duration-500 ease-premium group-hover:-rotate-6 group-hover:scale-105 group-hover:bg-navy group-hover:text-brand">
                  <Icon name={item.icon} />
                </span>
              )}
              <span>
                {item.link ? (
                  <a href={LINKS[item.link]} target="_blank" rel="noopener noreferrer" className="block text-[17px] font-bold text-navy after:absolute after:inset-0 hover:text-brand-btn">
                    {item.title} ↗
                  </a>
                ) : (
                  <strong className="block text-[17px] text-navy">{item.title}</strong>
                )}
                <small className="text-[13.5px] text-muted">{item.text}</small>
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
