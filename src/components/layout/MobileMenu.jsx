import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarCheck, ChevronDown, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Icon from "../ui/Icon";
import { COMPANY, NAV } from "../../data/company";
import { SERVICES, servicePath, serviceBySlug } from "../../data/services";

const ease = [0.22, 1, 0.36, 1];

/**
 * Phone / tablet menu: a dark drawer that slides in from the right over a
 * blurred backdrop (same pattern as the ArtxDev site). Numbered links;
 * "Services" opens the Services page, its arrow opens the service list.
 */
export default function MobileMenu({ onClose }) {
  const { pathname } = useLocation();
  const [servicesOpen, setServicesOpen] = useState(false);

  const isActive = (item) => {
    if (item.href === "/") return pathname === "/";
    if (item.mega) return pathname.startsWith("/services") || Boolean(serviceBySlug[pathname.slice(1)]);
    return pathname.startsWith(item.href);
  };

  const linkCls = (item) =>
    `flex flex-1 items-center gap-3.5 py-3.5 font-display text-[22px] transition-[color,padding] duration-300 hover:pl-2 hover:text-brand ${
      isActive(item) ? "text-brand" : "text-white"
    }`;

  const num = (i, item) => (
    <span className={`min-w-[20px] font-sans text-[11px] font-bold tracking-wider ${isActive(item) ? "text-brand" : "text-white/35"}`}>
      {String(i + 1).padStart(2, "0")}
    </span>
  );

  return (
    <div className="xl:hidden">
      {/* Dimmed, blurred page behind the drawer — tap to close */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 z-[98] cursor-pointer bg-navy-deep/55 backdrop-blur-[3px]"
      />

      {/* Drawer */}
      <motion.aside
        initial={{ x: "105%" }}
        animate={{ x: 0 }}
        exit={{ x: "105%" }}
        transition={{ duration: 0.55, ease }}
        aria-label="Menu"
        className="fixed bottom-0 right-0 top-0 z-[99] flex w-[min(86vw,380px)] flex-col gap-7 overflow-y-auto overscroll-contain rounded-tl-[22px] border-l border-white/10 bg-gradient-to-b from-navy to-navy-deep px-6 pb-7 pt-[108px] shadow-[-30px_0_60px_rgb(6_30_53/0.55)]"
      >
        {/* glowing orange edge + corner glow */}
        <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 top-0 w-0.5 bg-gradient-to-b from-transparent via-brand/70 to-transparent" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-[360px] w-full bg-[radial-gradient(circle_at_100%_100%,rgb(255_112_46/0.2),transparent_70%)]" />

        <nav className="relative flex flex-col" aria-label="Mobile">
          {NAV.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease }}
              className="border-b border-white/10"
            >
              {item.mega ? (
                <>
                  <div className="flex items-center">
                    <Link to={item.href} onClick={onClose} className={linkCls(item)}>
                      {num(i, item)}
                      {item.label}
                    </Link>
                    <button
                      onClick={() => setServicesOpen((v) => !v)}
                      aria-expanded={servicesOpen}
                      aria-controls="mobile-services"
                      aria-label={servicesOpen ? "Hide services list" : "Show services list"}
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        servicesOpen ? "rotate-180 border-brand bg-brand text-navy-deep" : "border-white/20 text-white"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {servicesOpen && (
                      <motion.div
                        id="mobile-services"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease }}
                        className="overflow-hidden"
                      >
                        <ul className="grid gap-1.5 pb-4 pt-1">
                          {SERVICES.map((s, j) => (
                            <motion.li
                              key={s.slug}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.06 + j * 0.03, duration: 0.35, ease }}
                            >
                              <Link
                                to={servicePath(s.slug)}
                                onClick={onClose}
                                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-2.5 py-2 text-[14px] font-semibold text-white transition-colors hover:border-brand hover:bg-brand/10"
                              >
                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10 text-brand transition-colors group-hover:bg-brand group-hover:text-navy-deep [&_svg]:h-4 [&_svg]:w-4">
                                  <Icon name={s.icon} />
                                </span>
                                {s.title}
                              </Link>
                            </motion.li>
                          ))}
                        </ul>
                        <Link
                          to="/services"
                          onClick={onClose}
                          className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-[13px] font-bold text-navy-deep"
                        >
                          View all services <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link to={item.href} onClick={onClose} className={linkCls(item)}>
                  {num(i, item)}
                  {item.label}
                </Link>
              )}
            </motion.div>
          ))}
        </nav>

        {/* Call + Book pinned to the bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6, ease }}
          className="relative mt-auto grid gap-3"
        >
          <a
            href={COMPANY.phoneHref}
            className="flex items-center justify-center gap-2.5 rounded-full bg-brand-btn px-6 py-3.5 font-bold text-white transition-colors hover:bg-brand-hover"
          >
            <Phone className="h-4 w-4" /> Call {COMPANY.phone}
          </a>
          <Link
            to="/contact"
            onClick={onClose}
            className="flex items-center justify-center gap-2.5 rounded-full border border-white/40 px-6 py-3.5 font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-navy"
          >
            <CalendarCheck className="h-4 w-4" /> Book Online
          </Link>
          <p className="text-center text-[12.5px] text-white/50">{COMPANY.hours}</p>
        </motion.div>
      </motion.aside>
    </div>
  );
}
