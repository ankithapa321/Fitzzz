import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ChevronDown, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../ui/Logo";
import Button from "../ui/Button";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import { COMPANY, NAV } from "../../data/company";
import { serviceBySlug } from "../../data/services";

/** Sticky header: shrinks on scroll, Services mega menu, mobile menu toggle. */
export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /* Shrink on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close menus whenever the page changes */
  useEffect(() => {
    setMegaOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  /* Lock page scroll while the mobile menu is open; Esc closes menus */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && (setMegaOpen(false), setMenuOpen(false));
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (item) => {
    if (item.href === "/") return pathname === "/";
    if (item.mega) return pathname.startsWith("/services") || Boolean(serviceBySlug[pathname.slice(1)]);
    return pathname.startsWith(item.href);
  };

  const linkCls = (item) =>
    `group relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2.5 text-[15px] font-semibold transition-colors ${
      isActive(item) ? "text-navy" : "text-ink hover:text-navy"
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-[100] border-b backdrop-blur-xl backdrop-saturate-150 transition-all duration-500 ease-premium ${
          scrolled ? "border-line bg-white/90 shadow-[0_10px_30px_-18px_rgb(9_44_76/0.35)]" : "border-transparent bg-white/85"
        }`}
      >
        <div className={`container-x flex items-center justify-between transition-all duration-500 ease-premium ${scrolled ? "h-[70px]" : "h-[84px]"}`}>
          <Logo />

          {/* ── Desktop navigation ── */}
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
            {NAV.map((item) =>
              item.mega ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                  // Keyboard: open while focus is inside, close when it leaves
                  onFocus={() => setMegaOpen(true)}
                  onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMegaOpen(false)}
                >
                  {/* Click goes straight to /services; hover shows the mega menu */}
                  <Link to={item.href} onClick={() => setMegaOpen(false)} aria-haspopup="true" aria-expanded={megaOpen} className={linkCls(item)}>
                    {item.label}
                    <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`} />
                    <Underline active={isActive(item)} />
                  </Link>
                  <AnimatePresence>{megaOpen && <MegaMenu onNavigate={() => setMegaOpen(false)} />}</AnimatePresence>
                </div>
              ) : (
                <Link key={item.href} to={item.href} className={linkCls(item)}>
                  {item.label}
                  <Underline active={isActive(item)} />
                </Link>
              )
            )}
          </nav>

          {/* ── Phone, CTA and burger ── */}
          <div className="flex items-center gap-4">
            <a
              href={COMPANY.phoneHref}
              aria-label={`Call us at ${COMPANY.phone}`}
              className="hidden items-center gap-2.5 whitespace-nowrap rounded-full border border-line py-1.5 pl-1.5 pr-4 text-[15px] font-bold text-navy transition-colors hover:border-navy lg:flex"
            >
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-mist text-brand-btn">
                <span className="absolute inset-0 animate-ping-soft rounded-full border-2 border-brand" />
                <Phone className="h-4 w-4" />
              </span>
              Call Us
            </a>
            <span className="hidden sm:block">
              <Button href="/contact" arrow={false} className="whitespace-nowrap !px-6 !py-3.5">
                Book Repair
              </Button>
            </span>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className={`relative h-[46px] w-[46px] rounded-xl transition-colors duration-300 xl:hidden ${menuOpen ? "bg-navy" : "bg-mist"}`}
            >
              <span className={`absolute left-[13px] right-[13px] top-4 h-0.5 rounded transition-[transform,opacity,background-color] ${menuOpen ? "bg-white" : "bg-navy"} duration-300 ${menuOpen ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute left-[13px] right-[13px] top-[22px] h-0.5 rounded transition-[transform,opacity,background-color] ${menuOpen ? "bg-white" : "bg-navy"} ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`absolute left-[13px] right-[13px] top-7 h-0.5 rounded transition-[transform,opacity,background-color] ${menuOpen ? "bg-white" : "bg-navy"} duration-300 ${menuOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>{menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}</AnimatePresence>
    </>
  );
}

/** Orange underline that draws in on hover / stays for the active page. */
function Underline({ active }) {
  return (
    <span
      className={`absolute bottom-1 left-3.5 right-3.5 h-0.5 origin-left rounded bg-brand transition-transform duration-500 ease-premium ${
        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
      }`}
    />
  );
}
