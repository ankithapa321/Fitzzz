import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Icon from "../ui/Icon";
import { SERVICES, servicePath } from "../../data/services";

const ease = [0.22, 1, 0.36, 1];

/** Two-column Services dropdown shown under the header on desktop. */
export default function MegaMenu({ onNavigate }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.35, ease }}
      className="absolute left-1/2 top-full w-[660px] -translate-x-1/2 pt-3.5"
    >
      <div className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-white p-5 shadow-lift">
        {SERVICES.map((s, i) => (
          <motion.div key={s.slug} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03, duration: 0.35, ease }}>
            <Link to={servicePath(s.slug)} onClick={onNavigate} className="group/item flex items-center gap-3.5 rounded-xl p-3 transition-colors hover:bg-mist">
              <span className="grid h-[42px] w-[42px] place-items-center rounded-[11px] bg-mist text-navy transition-colors duration-300 group-hover/item:bg-navy group-hover/item:text-brand">
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
              <span>
                <strong className="block text-[14.5px] text-navy">{s.title}</strong>
                <small className="text-[12.5px] text-muted">{s.short}</small>
              </span>
            </Link>
          </motion.div>
        ))}

        <div className="col-span-2 mt-2.5 flex items-center justify-between rounded-xl bg-navy px-5 py-4 text-sm text-[#cfdce8]">
          <span>Not sure what’s wrong? We’ll diagnose it.</span>
          <Link to="/services" onClick={onNavigate} className="inline-flex items-center gap-1.5 font-bold text-brand">
            All services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
