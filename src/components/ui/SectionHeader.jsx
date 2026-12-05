import Reveal from "./Reveal";

/**
 * Eyebrow + headline + intro. Put the words to emphasise in `accent`
 * (they must appear inside `title`) to render them in orange italic.
 */
export default function SectionHeader({ eyebrow, title, accent, text, light = false, center = false, className = "" }) {
  const parts = accent && title.includes(accent) ? title.split(accent) : [title];
  return (
    <div className={`${center ? "mx-auto text-center" : ""} mb-14 max-w-2xl md:mb-16 ${className}`}>
      <Reveal>
        <span className={`eyebrow ${center ? "justify-center" : ""} ${light ? "!text-brand" : ""}`}>{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={`section-title mb-5 ${light ? "!text-white" : ""}`}>
          {parts[0]}
          {parts.length > 1 && <span className="accent">{accent}</span>}
          {parts[1]}
        </h2>
      </Reveal>
      {text && (
        <Reveal delay={0.16}>
          <p className={`text-lg leading-relaxed ${light ? "text-[#a9bccf]" : "text-muted"}`}>{text}</p>
        </Reveal>
      )}
    </div>
  );
}
