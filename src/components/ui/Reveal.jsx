import { motion } from "framer-motion";

/**
 * Fades its children into view once, when scrolled to.
 * Default lifts up; pass x={-50} / x={50} to slide in from a side, or scale.
 */
export default function Reveal({ children, delay = 0, y = 36, x = 0, scale = 1, className = "", as = "div", ...props }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: x ? 0 : y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </Tag>
  );
}
