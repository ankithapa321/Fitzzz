import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { COMPANY } from "../../data/company";

/** Scroll progress bar (top of the page) + floating call button (bottom-right). */
export default function FloatingCall() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div aria-hidden style={{ scaleX }} className="fixed left-0 top-0 z-[200] h-[3px] w-full origin-left bg-gradient-to-r from-brand to-[#ffb088]" />
      <a
        href={COMPANY.phoneHref}
        aria-label={`Call ${COMPANY.name}`}
        className={`fixed bottom-5 right-5 z-[80] grid h-[60px] w-[60px] place-items-center rounded-full bg-brand-btn text-white shadow-[0_16px_30px_-8px_rgb(200_74_12/0.6)] transition-transform duration-500 ease-premium ${
          visible ? "scale-100" : "scale-0"
        }`}
      >
        <span className="absolute inset-0 animate-ping-soft rounded-full border-2 border-brand" />
        <Phone className="h-6 w-6" />
      </a>
    </>
  );
}
