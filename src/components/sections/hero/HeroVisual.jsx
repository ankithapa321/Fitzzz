import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, Search, Wrench } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/**
 * Looping repair story drawn in SVG:
 *   broken    → washer shakes, drum stutters, error code + blinking "!"
 *   repairing → wrench swings in and tightens a bolt, sparks fly
 *   fixed     → drum spins smoothly, water sloshes, green check pops
 * Keyframes (.fx-*) live at the bottom of index.css.
 */
const PHASES = [
  { key: "broken", label: "Diagnosing the problem", Icon: Search, ms: 3000, code: "E-04", light: "#FF702E" },
  { key: "repairing", label: "Repairing on site", Icon: Wrench, ms: 3400, code: "FIX", light: "#FFB547" },
  { key: "fixed", label: "Running like new", Icon: CircleCheck, ms: 3800, code: "OK", light: "#2EB872" },
];

const GREEN = "#2EB872";

export default function HeroVisual() {
  const [i, setI] = useState(0);
  const phase = PHASES[i];

  useEffect(() => {
    const t = setTimeout(() => setI((n) => (n + 1) % PHASES.length), phase.ms);
    return () => clearTimeout(t);
  }, [i, phase.ms]);

  const broken = phase.key === "broken";
  const repairing = phase.key === "repairing";
  const fixed = phase.key === "fixed";

  return (
    <div className="relative mx-auto w-full max-w-[480px] pb-6 pr-6">
      {/* Orange offset block */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1.2, ease, delay: 0.6 }}
        className="absolute bottom-0 left-6 right-0 top-6 rounded-[32px] bg-brand"
        aria-hidden="true"
      />

      {/* Card */}
      <motion.div
        initial={{ clipPath: "inset(100% 0% 0% 0% round 32px)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)" }}
        transition={{ duration: 1.3, ease, delay: 0.3 }}
        className="relative aspect-square overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-b from-[#134672] to-navy-deep shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] sm:aspect-[4/5] lg:aspect-auto lg:h-[min(520px,calc(100svh-290px))] lg:min-h-[400px]"
      >
        {/* Soft spotlight behind the machine */}
        <div className="absolute left-1/2 top-[42%] h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2878c8]/25 blur-[60px]" />

        <svg
          viewBox="-30 20 470 420"
          className="absolute inset-x-0 top-0 h-[84%] w-full"
          role="img"
          aria-label="Animated illustration of a washing machine being repaired"
        >
          <defs>
            <clipPath id="hv-window">
              <circle cx="200" cy="250" r="72" />
            </clipPath>
            <linearGradient id="hv-body" x1="0" x2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#e9eef4" />
            </linearGradient>
          </defs>

          {/* Floor shadow */}
          <ellipse cx="200" cy="402" rx="150" ry="12" fill="#000" opacity="0.28" />

          {/* ── Washer (shakes while broken) ── */}
          <g className={broken ? "fx-shake" : ""}>
            {/* feet */}
            <rect x="100" y="380" width="26" height="12" rx="3" fill="#0F3A61" />
            <rect x="274" y="380" width="26" height="12" rx="3" fill="#0F3A61" />

            {/* body */}
            <rect x="80" y="60" width="240" height="322" rx="22" fill="url(#hv-body)" />
            <line x1="80" y1="122" x2="320" y2="122" stroke="#d9e1ea" strokeWidth="2" />

            {/* controls */}
            <circle cx="118" cy="91" r="13" fill="#092C4C" />
            <line x1="118" y1="91" x2="118" y2="81" stroke="#FF702E" strokeWidth="3" strokeLinecap="round" />
            <rect x="150" y="78" width="84" height="26" rx="6" fill="#092C4C" />
            <text x="162" y="96" fontFamily="ui-monospace, monospace" fontSize="13" fontWeight="700" fill={phase.light}>
              {phase.code}
            </text>
            <circle cx="220" cy="91" r="4.5" fill={phase.light} className={broken ? "fx-blink" : ""} />
            <circle cx="262" cy="91" r="7" fill="#d9e1ea" />
            <circle cx="288" cy="91" r="7" fill="#d9e1ea" />

            {/* door ring + glass */}
            <circle cx="200" cy="250" r="90" fill="#dfe6ee" />
            <circle cx="200" cy="250" r="80" fill="#c9d3de" />
            <circle cx="200" cy="250" r="72" fill="#0d3558" />

            {/* drum + clothes (tumbling) */}
            <g clipPath="url(#hv-window)">
              <g className={fixed ? "fx-spin" : repairing ? "" : "fx-spin-stutter"}>
                <circle cx="200" cy="250" r="72" fill="transparent" />
                <ellipse cx="172" cy="278" rx="28" ry="16" fill="#FF702E" />
                <ellipse cx="228" cy="228" rx="24" ry="14" fill="#cfdce8" />
                <ellipse cx="214" cy="288" rx="19" ry="11" fill="#5b8fc0" />
                <ellipse cx="178" cy="226" rx="15" ry="9" fill="#ffffff" opacity="0.85" />
              </g>

              {/* water + bubbles once fixed */}
              <motion.g animate={{ opacity: fixed ? 1 : 0, y: fixed ? 0 : 30 }} transition={{ duration: 0.8, ease }}>
                <path
                  className="fx-wave"
                  d="M110 282 q15 -7 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V340 H110 Z"
                  fill="#7fb3e0"
                  opacity="0.45"
                />
                {[
                  [178, 0],
                  [204, 0.7],
                  [226, 1.3],
                  [192, 1.8],
                ].map(([x, d]) => (
                  <circle key={x} cx={x} cy="315" r="4" fill="#fff" opacity="0.8" className="fx-bubble" style={{ animationDelay: `${d}s` }} />
                ))}
              </motion.g>
            </g>

            {/* glass highlight */}
            <path d="M150 205 a68 68 0 0 1 60 -26" stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.3" />
            {/* door handle */}
            <rect x="282" y="236" width="10" height="28" rx="5" fill="#c9d3de" />

            {/* service bolt */}
            <polygon points="296,346 302,349.5 302,356.5 296,360 290,356.5 290,349.5" fill="#5A6B7D" />
          </g>

          {/* ── Wrench (repairing) ── */}
          <AnimatePresence>
            {repairing && (
              <motion.g key="wrench" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }} transition={{ duration: 0.5, ease }}>
                <g className="fx-wrench" style={{ transformBox: "view-box", transformOrigin: "296px 353px" }}>
                  <circle cx="296" cy="353" r="15" fill="none" stroke="#FF702E" strokeWidth="9" />
                  <rect x="309" y="346" width="96" height="14" rx="7" fill="#FF702E" />
                  <rect x="380" y="349" width="18" height="8" rx="4" fill="#C84A0C" />
                </g>
                {/* sparks */}
                {[
                  "M280 338 l-12 -12",
                  "M276 352 l-16 0",
                  "M281 366 l-11 10",
                ].map((d, k) => (
                  <path key={d} d={d} stroke="#FFB547" strokeWidth="3" strokeLinecap="round" className="fx-spark" style={{ animationDelay: `${k * 0.15}s` }} />
                ))}
              </motion.g>
            )}
          </AnimatePresence>

          {/* ── Status badge (top right) ── */}
          <AnimatePresence mode="wait">
            {broken && (
              <motion.g key="warn" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ duration: 0.4, ease }}>
                <circle cx="326" cy="58" r="20" fill="#FF702E" className="fx-blink-soft" />
                <rect x="323.5" y="45" width="5" height="16" rx="2.5" fill="#fff" />
                <circle cx="326" cy="68" r="3" fill="#fff" />
              </motion.g>
            )}
            {fixed && (
              <motion.g key="ok" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 300, damping: 16 }}>
                <circle cx="326" cy="58" r="22" fill={GREEN} />
                <path d="M315 58 l7 7 l14 -14" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </motion.g>
            )}
          </AnimatePresence>
        </svg>

        {/* ── Caption: current step ── */}
        <div className="absolute inset-x-0 bottom-5 flex justify-center px-5">
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-navy-deep/80 py-2 pl-2 pr-4 backdrop-blur">
            <span
              className="grid h-8 w-8 place-items-center rounded-full transition-colors duration-500"
              style={{ background: fixed ? GREEN : "#FF702E" }}
            >
              <phase.Icon className="h-4 w-4 text-white" strokeWidth={2.4} />
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={phase.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="text-sm font-semibold text-white"
              >
                {phase.label}
              </motion.span>
            </AnimatePresence>
            <span className="ml-1 flex gap-1" aria-hidden="true">
              {PHASES.map((p, k) => (
                <span key={p.key} className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-5 bg-brand" : "w-1.5 bg-white/25"}`} />
              ))}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
