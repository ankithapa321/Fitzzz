import { motion } from "framer-motion";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { PROCESS } from "../../data/content";

/** "How it works": four numbered steps joined by a line that draws in. */
export default function Process() {
  return (
    <section className="bg-navy py-20 text-[#cfdce8] md:py-28">
      <div className="container-x">
        <SectionHeader
          center
          light
          eyebrow="How It Works"
          title="Back up and running in four simple steps"
          accent="four simple steps"
          text="No runaround, no guesswork. Just a clear path from “it’s broken” to “it works.”"
        />

        <div className="relative grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connecting line (desktop) */}
          <div className="absolute left-[12%] right-[12%] top-9 hidden h-0.5 overflow-hidden bg-white/10 lg:block">
            <motion.span
              className="block h-full origin-left bg-gradient-to-r from-brand to-[#ffb088]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            />
          </div>

          {PROCESS.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.12} className="group relative text-center">
              <div className="relative mx-auto mb-6 grid h-[72px] w-[72px] place-items-center rounded-full border border-white/15 bg-navy-soft font-display text-[26px] text-white transition-all duration-500 ease-premium group-hover:-translate-y-1.5 group-hover:bg-brand-btn">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mb-2.5 font-display text-[22px] font-semibold text-white">{step.title}</h3>
              <p className="mx-auto max-w-[250px] text-[15px] text-[#a9bccf]">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
