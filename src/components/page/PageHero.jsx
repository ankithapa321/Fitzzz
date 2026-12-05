import { motion } from "framer-motion";
import { ChevronRight, Phone } from "lucide-react";
import SmartLink from "../ui/SmartLink";
import Button from "../ui/Button";
import { COMPANY } from "../../data/company";
import { photo } from "../../data/images";

const ease = [0.22, 1, 0.36, 1];

/**
 * Navy banner at the top of every inner page.
 * crumbs: [["Services", "/services"], ["Washer Repair"]]
 * `accent` must be part of `title`; it renders in orange italic.
 */
export default function PageHero({ crumbs = [], eyebrow, title, accent, intro, image, cta = "Book a Repair", ctaHref = "/contact" }) {
  const parts = accent && title.includes(accent) ? title.split(accent) : [title];

  return (
    <section className="bg-navy-gradient relative isolate overflow-hidden pb-28 pt-12 text-[#cfdce8] md:pb-36 md:pt-20">
      {/* Background photo (key from data/images.js) with a slow zoom + navy overlay */}
      {image && (
        <>
          <motion.img
            src={photo(image, 1800)}
            alt=""
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.4, ease }}
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy/60" />
        </>
      )}
      <div className="grid-pattern absolute inset-0 -z-10 opacity-50" />
      <div className="absolute -right-20 top-10 -z-10 h-96 w-96 animate-float-slow rounded-full bg-brand/25 blur-[90px]" />

      <div className="container-x">
        {/* Breadcrumbs */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mb-10 flex flex-wrap items-center gap-1.5 text-sm"
        >
          <SmartLink href="/" className="transition-colors hover:text-white">Home</SmartLink>
          {crumbs.map(([label, href]) => (
            <span key={label} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-brand" />
              {href ? (
                <SmartLink href={href} className="transition-colors hover:text-white">{label}</SmartLink>
              ) : (
                <span className="text-white">{label}</span>
              )}
            </span>
          ))}
        </motion.nav>

        <motion.span initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05, ease }} className="eyebrow !text-brand">
          {eyebrow}
        </motion.span>

        <h1 className="max-w-4xl font-display text-[clamp(2.4rem,6vw,4.4rem)] font-semibold leading-[1.06] tracking-tight text-white">
          <span className="block overflow-hidden pb-1">
            <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.12 }}>
              {parts[0]}
              {parts.length > 1 && <em className="accent">{accent}</em>}
              {parts[1]}
            </motion.span>
          </span>
        </h1>

        {intro && (
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease }} className="mt-6 max-w-2xl text-lg text-[#b6c7d8]">
            {intro}
          </motion.p>
        )}

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4, ease }} className="mt-9 flex flex-wrap gap-3.5">
          <Button href={ctaHref}>{cta}</Button>
          <Button href={COMPANY.phoneHref} variant="ghost" icon={Phone}>
            {COMPANY.phone}
          </Button>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <svg className="absolute -bottom-px left-0 h-16 w-full text-white md:h-20" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 80V40C240 0 480 0 720 30s480 50 720 10v40Z" />
      </svg>
    </section>
  );
}
