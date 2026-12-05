import { MapPin } from "lucide-react";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import { COMPANY } from "../../data/company";
import { TOWNS } from "../../data/content";

/** Town chips + Google Map embed. */
export default function ServiceArea() {
  return (
    <section id="map" className="bg-white py-20 md:py-28">
      <div className="container-x grid items-center gap-16 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal x={-50}>
          <span className="eyebrow">Service Area</span>
          <h2 className="section-title mb-5">
            Proudly serving <span className="accent">South Miami-Dade</span>
          </h2>
          <p className="text-lg text-muted">
            Based in Homestead, our technicians cover the surrounding communities every day. Don’t see your town? Call us. We likely cover it.
          </p>

          <ul className="my-8 flex flex-wrap gap-2.5">
            {TOWNS.map((t) => (
              <li
                key={t}
                className="group inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-all duration-300 ease-premium hover:-translate-y-1 hover:border-navy hover:bg-navy hover:text-white"
              >
                <MapPin className="h-3.5 w-3.5 text-brand-btn group-hover:text-brand" />
                {t}
              </li>
            ))}
          </ul>

          <Button href="/contact">Check Availability</Button>
        </Reveal>

        <Reveal scale={0.94} className="relative aspect-[4/5] overflow-hidden rounded-[28px] border-[6px] border-white bg-mist shadow-lift sm:aspect-[5/4]">
          <iframe
            title={`${COMPANY.name} service area map: ${COMPANY.city}`}
            src={COMPANY.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-full w-full border-0 saturate-[.85]"
          />
          <div className="absolute bottom-5 left-5 flex max-w-[calc(100%-40px)] items-center gap-3.5 rounded-2xl bg-white px-5 py-4 shadow-soft">
            <span className="relative grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-brand-btn text-white">
              <span className="absolute inset-0 animate-ping-soft rounded-full border-2 border-brand" />
              <MapPin className="h-5 w-5" />
            </span>
            <span>
              <strong className="block text-[15px] text-navy">{COMPANY.name}</strong>
              <small className="text-[13px] text-muted">{COMPANY.city}</small>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
