import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../ui/Button";
import { COMPANY, NAV } from "../../data/company";
import { SERVICES, servicePath } from "../../data/services";

const ease = [0.22, 1, 0.36, 1];

/** Full-screen menu with a circular wipe; Services opens as an accordion. */
export default function MobileMenu({ onClose }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const linkCls = "flex w-full items-center justify-between border-b border-line py-4 font-display text-[26px] text-navy";

  return (
    <motion.div
      initial={{ clipPath: "circle(0% at calc(100% - 46px) 46px)" }}
      animate={{ clipPath: "circle(150% at calc(100% - 46px) 46px)" }}
      exit={{ clipPath: "circle(0% at calc(100% - 46px) 46px)" }}
      transition={{ duration: 0.7, ease }}
      className="fixed inset-0 z-[90] overflow-y-auto bg-white px-6 pb-10 pt-28 xl:hidden"
    >
      {NAV.map((item, i) => (
        <motion.div key={item.href} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease }}>
          {item.mega ? (
            <>
              <button onClick={() => setServicesOpen((v) => !v)} aria-expanded={servicesOpen} className={linkCls}>
                {item.label}
                <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {servicesOpen && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="overflow-hidden"
                  >
                    <li>
                      <Link to="/services" onClick={onClose} className="block border-l-2 border-brand py-3 pl-3.5 font-bold text-navy">
                        All services
                      </Link>
                    </li>
                    {SERVICES.map((s) => (
                      <li key={s.slug}>
                        <Link
                          to={servicePath(s.slug)}
                          onClick={onClose}
                          className="block border-l-2 border-line py-3 pl-3.5 font-semibold text-muted hover:border-brand hover:text-navy"
                        >
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </>
          ) : (
            <Link to={item.href} onClick={onClose} className={linkCls}>
              {item.label}
            </Link>
          )}
        </motion.div>
      ))}

      <Button href={COMPANY.phoneHref} icon={Phone} className="mt-7 w-full">
        Call {COMPANY.phone}
      </Button>
      <Button href="/contact" variant="outline" arrow={false} onClick={onClose} className="mt-3 w-full">
        Book Online
      </Button>
    </motion.div>
  );
}
