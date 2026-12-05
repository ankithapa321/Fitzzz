import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import Button from "../../ui/Button";
import { COMPANY } from "../../../data/company";
import { SERVICES } from "../../../data/services";

/**
 * Booking request form.
 * TODO before launch: send `data` somewhere real inside handleSubmit
 * (Formspree, EmailJS, a CRM webhook…). It only shows a success message now.
 */
export default function BookingForm({ defaultAppliance = "" }) {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});
  const [appliance, setAppliance] = useState(defaultAppliance);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const next = { name: !data.name?.trim(), phone: !data.phone?.trim(), appliance: !data.appliance };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    // await fetch("https://formspree.io/f/XXXX", { method: "POST", body: JSON.stringify(data), headers: { "Content-Type": "application/json" } });
    setSent(true);
  };

  const err = (k) => (errors[k] ? "has-error" : "");

  return (
    <form onSubmit={handleSubmit} noValidate className="relative rounded-[28px] bg-white p-6 shadow-lift sm:p-11">
      <h3 className="font-display text-[28px] font-semibold text-navy">Request service</h3>
      <p className="mb-7 mt-1.5 text-[15px] text-muted">We usually reply within one business hour.</p>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="f-name" label="Full name" className={err("name")} name="name" autoComplete="name" />
        <Field id="f-phone" label="Phone number" className={err("phone")} name="phone" type="tel" autoComplete="tel" />

        <div className="relative sm:col-span-2">
          <select
            id="f-appliance"
            name="appliance"
            value={appliance}
            onChange={(e) => setAppliance(e.target.value)}
            data-filled={appliance ? "true" : "false"}
            className={`field-input field-select ${err("appliance")}`}
          >
            <option value="" disabled hidden />
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title.replace(" Repair", "")}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
          <label htmlFor="f-appliance" className="field-label">Appliance</label>
        </div>

        <Field id="f-zip" label="ZIP code" name="zip" inputMode="numeric" autoComplete="postal-code" wrapClass="sm:col-span-2" />

        <div className="relative sm:col-span-2">
          <textarea id="f-msg" name="message" placeholder=" " rows={4} className="field-input resize-y" />
          <label htmlFor="f-msg" className="field-label">What’s going on? (brand, symptoms)</label>
        </div>
      </div>

      <Button type="submit" className="mt-6 w-full">Request Appointment</Button>
      <p className="mt-3.5 text-center text-[13px] text-muted">
        Prefer to talk? Call <a href={COMPANY.phoneHref} className="font-bold text-navy">{COMPANY.phone}</a>
      </p>

      {/* ── Success overlay ── */}
      <AnimatePresence>
        {sent && (
          <motion.div
            role="status"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 grid place-items-center rounded-[28px] bg-white p-10 text-center"
          >
            <div>
              <div className="mx-auto mb-5 grid h-[76px] w-[76px] place-items-center rounded-full bg-brand/15 text-brand-btn">
                <motion.span initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.25, type: "spring", stiffness: 260, damping: 14 }}>
                  <Check className="h-9 w-9" strokeWidth={2.4} />
                </motion.span>
              </div>
              <h3 className="font-display text-[28px] font-semibold text-navy">Request received!</h3>
              <p className="mt-2 text-muted">Thanks. We’ll call you shortly to confirm your appointment.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

/** Text input with a floating label. */
function Field({ id, label, className = "", wrapClass = "", ...props }) {
  return (
    <div className={`relative ${wrapClass}`}>
      <input id={id} placeholder=" " className={`field-input ${className}`} {...props} />
      <label htmlFor={id} className="field-label">{label}</label>
    </div>
  );
}
