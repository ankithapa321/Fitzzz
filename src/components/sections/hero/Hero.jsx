import { motion } from "framer-motion";
import { BadgeDollarSign, CalendarCheck, Phone, ShieldCheck } from "lucide-react";
import Button from "../../ui/Button";
import HeroVisual from "./HeroVisual";
import { COMPANY } from "../../../data/company";

const ease = [0.22, 1, 0.36, 1];

// Each line slides up out of a mask, one after another.
const HEADLINE = [
  <>Appliance repair,</>,
  <>
    done <em className="accent">right</em>
  </>,
  <>the first time.</>,
];

const HIGHLIGHTS = [
  { Icon: CalendarCheck, title: "Fast scheduling", text: "Same-week visits" },
  { Icon: ShieldCheck, title: "Licensed", text: "Miami-Dade County" },
  { Icon: BadgeDollarSign, title: "Upfront quotes", text: "No surprises" },
];

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease, delay },
});

export default function Hero() {
  return (
    <section className="bg-navy-gradient relative isolate overflow-hidden pb-32 pt-12 text-[#cfdce8] md:pt-16 lg:pt-12">
      {/* Background decoration */}
      <div className="grid-pattern absolute inset-0 -z-20 opacity-50" />
      <div className="absolute -right-20 top-20 -z-10 h-[420px] w-[420px] animate-float-slow rounded-full bg-brand/30 blur-[80px]" />
      <div className="absolute -bottom-32 -left-32 -z-10 h-[360px] w-[360px] animate-float-slow rounded-full bg-[#2878c8]/35 blur-[80px] [animation-direction:reverse]" />

      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.1fr_.9fr]">
        {/* ── Copy ── */}
        <div>
          <motion.a
            {...fadeUp(0)}
            href={COMPANY.bbbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[.07] py-1.5 pl-1.5 pr-4 text-sm text-white transition-colors hover:border-brand/60 hover:bg-white/[.12]"
          >
            <span className="rounded-lg bg-white p-1">
              <img src={COMPANY.bbbLogo} alt="BBB A+ rated" className="h-8 w-auto" />
            </span>
            {COMPANY.bbbRating} BBB rated · Serving South Florida since {COMPANY.founded}
          </motion.a>

          <h1 className="mb-5 font-display text-[44px] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[58px] xl:text-[64px]">
            {HEADLINE.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[.06em]">
                <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: 0.2 + i * 0.12 }}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...fadeUp(0.7)} className="mb-8 max-w-[540px] text-lg text-[#b6c7d8]">
            Fridge warm? Washer won’t drain? {COMPANY.name} sends a skilled, local technician to your door to diagnose and repair all major
            brands, with honest upfront pricing.
          </motion.p>

          <motion.div {...fadeUp(0.85)} className="mb-10 flex flex-wrap gap-3.5">
            <Button href="/contact">Schedule a Repair</Button>
            <Button href={COMPANY.phoneHref} variant="ghost" icon={Phone}>
              {COMPANY.phone}
            </Button>
          </motion.div>

          <motion.div {...fadeUp(1)} className="flex flex-wrap gap-x-9 gap-y-5 text-sm">
            {HIGHLIGHTS.map(({ Icon, title, text }) => (
              <div key={title} className="flex items-center gap-3">
                <Icon className="h-7 w-7 text-brand" strokeWidth={1.6} />
                <span>
                  <strong className="block text-base text-white">{title}</strong>
                  {text}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Photo ── */}
        <HeroVisual />
      </div>

      {/* Bottom wave */}
      <svg className="absolute -bottom-px left-0 h-20 w-full text-white" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 80V40C240 0 480 0 720 30s480 50 720 10v40Z" />
      </svg>
    </section>
  );
}
