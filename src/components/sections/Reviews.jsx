import { Quote, Star } from "lucide-react";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import { COMPANY } from "../../data/company";
import { REVIEWS } from "../../data/content";

/**
 * Review cards. Edit the reviews in data/content.js.
 * Cards with `sample: true` show a small "Sample" tag until replaced.
 */
export default function Reviews({ showLink = false }) {
  return (
    <section className="bg-mist py-20 md:py-28">
      <div className="container-x">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Reviews</span>
            <h2 className="section-title mb-5">
              Homeowners <span className="accent">love</span> working with us
            </h2>
            <p className="text-lg text-muted">Real words from neighbors across Homestead and South Miami-Dade.</p>
          </Reveal>

          <Reveal delay={0.1}>
            <a
              href={COMPANY.homeAdvisorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-[18px] border border-line bg-white px-6 py-4 shadow-[0_2px_8px_rgb(9_44_76/0.06)] transition hover:-translate-y-1 hover:shadow-soft"
            >
              <Stars />
              <span>
                <strong className="block text-navy">See all reviews</strong>
                <small className="text-[13px] text-muted">on HomeAdvisor →</small>
              </span>
            </a>
          </Reveal>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal
              as="figure"
              key={i}
              delay={i * 0.1}
              className="relative flex flex-col gap-5 rounded-[18px] border border-line bg-white px-8 pb-8 pt-9 transition-shadow duration-500 hover:shadow-soft"
            >
              {r.sample && (
                <span className="absolute left-8 top-3.5 rounded-md bg-mist px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-muted">Sample</span>
              )}
              <Quote className="absolute right-7 top-6 h-12 w-12 text-brand/20" />
              <Stars />
              <blockquote className="flex-1 text-base text-ink">{r.text}</blockquote>
              <figcaption className="flex items-center gap-3.5 border-t border-line pt-5">
                <span className="grid h-[46px] w-[46px] place-items-center rounded-full bg-navy font-bold text-white">{r.name.charAt(0)}</span>
                <span>
                  <strong className="block text-[15px] text-navy">{r.name}</strong>
                  <small className="text-[13px] text-muted">
                    {r.town} · {r.appliance}
                  </small>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>

        {showLink && (
          <Reveal className="mt-12 text-center">
            <Button href="/reviews" variant="outline">
              Read more reviews
            </Button>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function Stars() {
  return (
    <div className="flex gap-0.5 text-brand" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </div>
  );
}
