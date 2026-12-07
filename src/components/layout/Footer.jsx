import { Link } from "react-router-dom";
import Logo from "../ui/Logo";
import Button from "../ui/Button";
import { COMPANY, FOOTER_LINKS } from "../../data/company";
import { SERVICES, servicePath } from "../../data/services";

const linkCls = "transition-all duration-300 hover:pl-2 hover:text-brand";

export default function Footer() {
  return (
    <footer className="bg-navy-deep pt-20 text-[15px] text-[#8da3b9]">
      <div className="container-x">
        <div className="grid gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* ── Brand ── */}
          <div>
            <Logo light />
            <p className="my-6 max-w-xs">
              Honest, skilled appliance repair for {COMPANY.region} since {COMPANY.founded}.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={COMPANY.bbbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-lg border border-white/10 py-1.5 pl-1.5 pr-3.5 text-[13px] text-[#cfdce8] transition-colors hover:border-brand hover:text-white"
              >
                <span className="rounded-md bg-white p-1">
                  <img src={COMPANY.bbbLogo} alt="BBB A+ rated" className="h-10 w-auto" />
                </span>
                <span><b className="text-brand">{COMPANY.bbbRating}</b> BBB Rating ↗</span>
              </a>
              <span className="rounded-lg border border-white/10 px-3.5 py-2.5 text-[13px] text-[#cfdce8]">Licensed · Miami-Dade</span>
            </div>
          </div>

          {/* ── Services ── */}
          <div>
            <h4 className="mb-5 font-bold text-white">Services</h4>
            <ul className="grid gap-3">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link to={servicePath(s.slug)} className={linkCls}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Company ── */}
          <div>
            <h4 className="mb-5 font-bold text-white">Company</h4>
            <ul className="grid gap-3">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className={linkCls}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ── */}
          <div>
            <h4 className="mb-5 font-bold text-white">Get in touch</h4>
            <ul className="grid gap-3">
              <li><a href={COMPANY.phoneHref} className="hover:text-brand">{COMPANY.phone}</a></li>
              <li>{COMPANY.hours}</li>
              <li>{COMPANY.city}</li>
            </ul>
            <Button href="/contact" arrow={false} className="mt-6">Book Repair</Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-[13.5px]">
          <span>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</span>
          <span>
            Designed by{" "}
            <a href="https://artxdevllc.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-white transition-colors hover:text-brand">
              ArtxDev
            </a>
          </span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-white">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
