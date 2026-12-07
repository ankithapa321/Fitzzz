import { useId } from "react";
import { Link, useLocation } from "react-router-dom";
import { COMPANY } from "../../data/company";

/**
 * Fitzs Appliance logo, redrawn as a crisp SVG from the original artwork:
 * blue chevron "F" + diamond between two red triangles, with the wordmark.
 * `light` = version for dark backgrounds (footer).
 */
export function LogoMark({ light = false, className = "h-11 w-11" }) {
  const id = useId().replace(/:/g, "");
  const blue = light ? ["#4FB6F5", "#1E8FD8"] : ["#1A9BE6", "#0067B1"];
  const red = ["#FF4F61", "#D9263B"];
  return (
    <svg viewBox="8 6 76 86" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`b${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={blue[0]} />
          <stop offset="1" stopColor={blue[1]} />
        </linearGradient>
        <linearGradient id={`r${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={red[0]} />
          <stop offset="1" stopColor={red[1]} />
        </linearGradient>
      </defs>
      {/* chevron "F" */}
      <path d="M46 10 L55 24 L41.5 46 L59.5 76 L51 88 L26 46 Z" fill={`url(#b${id})`} strokeLinejoin="round" />
      {/* inner diamond */}
      <path d="M59.5 31 L67 45 L59.5 59 L52 45 Z" fill={`url(#b${id})`} />
      {/* red triangles */}
      <path d="M12 68 L20 54 L28 68 Z" fill={`url(#r${id})`} />
      <path d="M64 68 L72 54 L80 68 Z" fill={`url(#r${id})`} />
    </svg>
  );
}

export default function Logo({ light = false }) {
  const { pathname } = useLocation();
  // Already on the home page: the link wouldn't navigate, so scroll back to the top instead.
  const onClick = () => pathname === "/" && window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-3" aria-label={`${COMPANY.name} home`}>
      <LogoMark light={light} className="h-12 w-11 transition-transform duration-500 ease-premium group-hover:-translate-y-0.5" />
      <span className="leading-none">
        <strong className="block whitespace-nowrap text-[21px] font-extrabold uppercase italic tracking-[0.06em]">
          <span className={light ? "text-white" : "text-[#0079C1]"}>Fitzs</span>{" "}
          <span className={light ? "text-[#FF5A6B]" : "text-[#D9263B]"}>Appliance</span>
        </strong>
        <small className={`mt-1.5 block whitespace-nowrap text-[10.5px] font-bold uppercase tracking-[0.28em] ${light ? "text-[#8da3b9]" : "text-muted"}`}>
          {COMPANY.tagline}
        </small>
      </span>
    </Link>
  );
}
