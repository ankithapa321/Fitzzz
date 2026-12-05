/* Reusable content blocks for inner pages (service pages, About…). */
import { ArrowRight, Check, Clock, Phone, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import { COMPANY } from "../../data/company";
import { SERVICES, WHAT_TO_EXPECT, servicePath } from "../../data/services";
import { alt, photo } from "../../data/images";

/** Service page body: problems we fix (left) + sticky booking card (right). */
export function ServiceDetail({ service }) {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-[1.5fr_1fr]">
        {/* ── Content ── */}
        <div>
          {/* Service photo */}
          <Reveal scale={0.96} className="group relative mb-10 aspect-[16/9] overflow-hidden rounded-[24px] bg-mist">
            <img
              src={photo(service.image, 1200)}
              alt={alt(service.image)}
              className="h-full w-full object-cover transition-transform duration-[1.6s] ease-premium group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/50 via-transparent to-transparent" />
          </Reveal>

          <Reveal className="mb-8 flex items-center gap-4">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-navy text-brand">
              <Icon name={service.icon} className="h-8 w-8" />
            </span>
            <span className="eyebrow !mb-0">{service.short}</span>
          </Reveal>

          <Reveal>
            <h2 className="section-title mb-5">
              {service.title.replace(" Repair", "")} problems we <span className="accent">fix</span>
            </h2>
            <p className="mb-10 text-lg text-muted">{service.intro}</p>
          </Reveal>

          <ul className="grid gap-3.5 sm:grid-cols-2">
            {service.problems.map((p, i) => (
              <Reveal
                as="li"
                key={p}
                delay={i * 0.06}
                className="flex items-center gap-3.5 rounded-2xl border border-line bg-white p-4 transition-shadow duration-500 hover:shadow-soft"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand-btn">
                  <Check className="h-4 w-4" strokeWidth={2.4} />
                </span>
                <span className="font-semibold text-navy">{p}</span>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-12 rounded-[22px] bg-mist p-8">
            <h3 className="mb-3 font-display text-2xl font-semibold text-navy">What to expect</h3>
            <p className="text-muted">{WHAT_TO_EXPECT}</p>
          </Reveal>
        </div>

        {/* ── Sticky booking card ── */}
        <aside>
          <div className="sticky top-28">
            <Reveal x={50} className="bg-navy-gradient overflow-hidden rounded-[28px] p-8 text-[#cfdce8] shadow-lift">
              <h3 className="font-display text-[26px] font-semibold text-white">Need {service.title.toLowerCase()}?</h3>
              <p className="mb-7 mt-2">Book a technician today. Serving {COMPANY.region}.</p>
              <ul className="mb-8 grid gap-3.5 text-sm">
                <li className="flex items-center gap-3"><Clock className="h-5 w-5 text-brand" /> {COMPANY.hours}</li>
                <li className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 text-brand" /> Licensed &amp; {COMPANY.bbbRating} BBB rated</li>
              </ul>
              <Button href={`/contact?appliance=${encodeURIComponent(service.title)}`} className="w-full">
                Book this repair
              </Button>
              <Button href={COMPANY.phoneHref} variant="ghost" icon={Phone} className="mt-3 w-full">
                {COMPANY.phone}
              </Button>

              <div className="mt-9 border-t border-white/10 pt-7">
                <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Other services</h4>
                <ul className="grid gap-2.5">
                  {SERVICES.filter((s) => s.slug !== service.slug)
                    .slice(0, 5)
                    .map((s) => (
                      <li key={s.slug}>
                        <Link to={servicePath(s.slug)} className="flex items-center justify-between text-sm transition-all duration-300 hover:pl-1.5 hover:text-brand">
                          {s.title} <ArrowRight className="h-4 w-4" />
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </aside>
      </div>
    </section>
  );
}

/** About page: story paragraphs (left) + numbered value cards (right). */
export function StoryBlock({ eyebrow, title, accent, paragraphs = [], values = [], image }) {
  const parts = accent && title.includes(accent) ? title.split(accent) : [title];
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-x grid gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal x={-50}>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-title mb-6">
            {parts[0]}
            {parts.length > 1 && <span className="accent">{accent}</span>}
            {parts[1]}
          </h2>
          <div className="grid gap-5 text-lg text-muted">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {image && (
            <div className="group mt-10 aspect-[16/10] overflow-hidden rounded-[24px]">
              <img
                src={photo(image, 1000)}
                alt={alt(image)}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.6s] ease-premium group-hover:scale-105"
              />
            </div>
          )}
        </Reveal>

        <div className="grid gap-5">
          {values.map((v, i) => (
            <Reveal
              key={v.title}
              x={50}
              delay={i * 0.12}
              className="rounded-[22px] border border-line bg-white p-8 transition-shadow duration-500 hover:shadow-soft"
            >
              <span className="mb-3 block font-display text-4xl text-brand">0{i + 1}</span>
              <h3 className="mb-2 font-display text-2xl font-semibold text-navy">{v.title}</h3>
              <p className="text-muted">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Orange call-to-action band used near the bottom of inner pages. */
export function CallBand({ title = "Appliance acting up?", text = "Book a visit today and get it fixed by a local pro." }) {
  return (
    <section className="bg-white py-20">
      <div className="container-x">
        <Reveal scale={0.94} className="relative isolate overflow-hidden rounded-[28px] bg-brand-btn px-8 py-14 text-white md:px-16">
          <img src={photo("laundryPair", 1400)} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-20 mix-blend-multiply" />
          <div className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-brand blur-[70px]" />
          <div className="absolute -bottom-24 left-10 -z-10 h-64 w-64 rounded-full bg-navy/40 blur-[70px]" />
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-semibold md:text-[42px]">{title}</h2>
              <p className="mt-3 text-lg text-white/85">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3.5">
              <Button href="/contact" variant="white">Book Online</Button>
              <Button href={COMPANY.phoneHref} variant="whiteOutline" icon={Phone}>
                {COMPANY.phone}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
