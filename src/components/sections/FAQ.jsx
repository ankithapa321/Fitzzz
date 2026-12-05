import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { FAQS } from "../../data/content";

/** Accordion. Pass `items` to show a custom list (e.g. on service pages). */
export default function FAQ({ items = FAQS, showHeader = true, tone = "bg-mist" }) {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className={`py-20 md:py-28 ${tone}`}>
      <div className="container-x">
        {showHeader && <SectionHeader center eyebrow="FAQ" title="Questions, answered" accent="answered" text="Here’s what homeowners usually ask before booking." />}

        <div className="mx-auto grid max-w-3xl gap-3.5">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal
                key={item.q}
                delay={i * 0.06}
                className={`rounded-[18px] border bg-white transition-[border-color,box-shadow] duration-500 ${isOpen ? "border-transparent shadow-soft" : "border-line"}`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left text-base font-bold text-navy md:px-7 md:text-[17px]"
                >
                  {item.q}
                  <span
                    className={`grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full transition-all duration-500 ease-premium ${
                      isOpen ? "rotate-[135deg] bg-brand-btn text-white" : "bg-mist text-navy"
                    }`}
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.4} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-muted md:px-7">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
