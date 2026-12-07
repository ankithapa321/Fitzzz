import { useState } from "react";
import { Quote, Star } from "lucide-react";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import { SourceBadge, sourceLogo } from "../ui/SourceLogo";
import { REVIEWS, REVIEW_SOURCES } from "../../data/content";
import { COMPANY } from "../../data/company";

/**
 * Real customer reviews with a Google / HomeAdvisor badge on each card,
 * plus rating summaries that link to each site.
 * Edit reviews and ratings in data/content.js. `limit` caps the cards (home page).
 */
export default function Reviews({ showLink = false, limit }) {
  const list = limit ? REVIEWS.slice(0, limit) : REVIEWS;

  return (
    <section className="bg-mist py-20 md:py-28">
      <div className="container-x">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Reviews</span>
            <h2 className="section-title mb-5">
              Homeowners <span className="accent">love</span> working with us
            </h2>
            <p className="text-lg text-muted">Real reviews from our customers on Google and HomeAdvisor.</p>
          </Reveal>

          {/* Rating summaries */}
          <Reveal delay={0.1} className="flex flex-wrap gap-4">
            {Object.entries(REVIEW_SOURCES).map(([key, s]) => {
              const Logo = sourceLogo(key);
              return (
                <a
                  key={key}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-[18px] border border-line bg-white px-5 py-4 shadow-[0_2px_8px_rgb(9_44_76/0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-soft"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-mist">
                    <Logo className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="flex items-center gap-2">
                      <strong className="font-display text-2xl leading-none text-navy">{s.rating.toFixed(1)}</strong>
                      <Stars rating={s.rating} />
                    </span>
                    <small className="mt-1 block text-[13px] text-muted">
                      {s.count} {s.name} reviews →
                    </small>
                  </span>
                </a>
              );
            })}

            {/* BBB accreditation */}
            <a
              href={COMPANY.bbbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-[18px] border border-line bg-white px-5 py-4 shadow-[0_2px_8px_rgb(9_44_76/0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#005A78] text-[11px] font-black tracking-tight text-white">BBB</span>
              <span>
                <strong className="block font-display text-2xl leading-none text-navy">{COMPANY.bbbRating}</strong>
                <small className="mt-1 block text-[13px] text-muted">BBB rating →</small>
              </span>
            </a>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((r, i) => (
            <Reveal
              as="figure"
              key={`${r.source}-${r.name}`}
              delay={(i % 3) * 0.1}
              className="relative flex flex-col gap-5 rounded-[18px] border border-line bg-white p-8 transition-shadow duration-500 hover:shadow-soft"
            >
              <div className="flex items-center justify-between gap-3">
                <SourceBadge source={r.source} />
                <span className="text-[12.5px] text-muted">{r.date}</span>
              </div>
              <Quote className="absolute bottom-24 right-7 h-12 w-12 text-brand/10" />
              <Stars rating={r.rating} />
              <ReviewText title={r.title} text={r.text} />
              <figcaption className="flex items-center gap-3.5 border-t border-line pt-5">
                <span className="grid h-[46px] w-[46px] place-items-center rounded-full bg-navy font-bold text-white">{r.name.charAt(0)}</span>
                <span>
                  <strong className="block text-[15px] text-navy">{r.name}</strong>
                  <small className="text-[13px] text-muted">{r.service}</small>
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

/** Review body: optional bold title; long text is clamped with a Read more toggle. */
function ReviewText({ title, text }) {
  const [open, setOpen] = useState(false);
  const long = text.length > 260;
  return (
    <div className="flex-1">
      {title && <p className="mb-2 font-display text-lg font-semibold leading-snug text-navy">{title}</p>}
      <blockquote className={`text-base text-ink ${long && !open ? "line-clamp-6" : ""}`}>“{text}”</blockquote>
      {long && (
        <button onClick={() => setOpen((v) => !v)} className="mt-2 text-sm font-bold text-brand-btn hover:underline">
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}

function Stars({ rating = 5 }) {
  const full = Math.round(rating);
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < full ? "fill-[#FBBC04] text-[#FBBC04]" : "fill-line text-line"}`} />
      ))}
    </div>
  );
}
