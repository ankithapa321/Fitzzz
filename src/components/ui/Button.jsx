import { ArrowRight } from "lucide-react";
import SmartLink from "./SmartLink";

const BASE =
  "group/btn relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-4 text-[15px] font-bold transition-all duration-500 ease-premium";

const VARIANTS = {
  primary: "btn-shine bg-brand-btn text-white shadow-glow hover:bg-brand-hover",
  ghost: "border border-white/30 text-white backdrop-blur hover:border-brand hover:bg-brand/10",
  outline: "border border-line bg-white text-navy hover:border-navy",
  white: "bg-white text-navy hover:bg-mist",
  whiteOutline: "border border-white/40 text-white hover:bg-white/10",
};

/**
 * Rounded pill button. Renders a link when `href` is given (router-aware).
 * `icon` replaces the trailing arrow (pass a Lucide component), `arrow={false}` hides it.
 */
export default function Button({ href, variant = "primary", arrow = true, icon: Icon, className = "", children, ...props }) {
  const content = (
    <>
      {Icon && <Icon className="h-[18px] w-[18px]" />}
      <span>{children}</span>
      {arrow && !Icon && <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover/btn:translate-x-1" />}
    </>
  );
  const cls = `${BASE} ${VARIANTS[variant]} ${className}`;
  return href ? (
    <SmartLink href={href} className={cls} {...props}>
      {content}
    </SmartLink>
  ) : (
    <button className={cls} {...props}>
      {content}
    </button>
  );
}
