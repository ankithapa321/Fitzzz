import { Clock, MapPin, Phone } from "lucide-react";
import Reveal from "../../ui/Reveal";
import BookingForm from "./BookingForm";
import { COMPANY } from "../../../data/company";

const CONTACTS = [
  { Icon: Phone, label: "Call or text", value: COMPANY.phone, href: COMPANY.phoneHref },
  { Icon: Clock, label: "Hours", value: COMPANY.hours },
  { Icon: MapPin, label: "Based in", value: COMPANY.city },
];

/** Navy section: contact details on the left, booking form on the right. */
export default function Booking({ defaultAppliance = "" }) {
  return (
    <section id="book" className="bg-navy-gradient relative isolate overflow-hidden py-20 text-[#cfdce8] md:py-28">
      <div className="absolute -right-48 -top-48 -z-10 h-[600px] w-[600px] rounded-full bg-brand/15 blur-[100px]" />

      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal x={-50}>
          <span className="eyebrow !text-brand">Book a Repair</span>
          <h2 className="section-title mb-5 !text-white">
            Let’s get your appliance <span className="accent">working again</span>
          </h2>
          <p className="mb-10 text-lg text-[#a9bccf]">Send us a few details and we’ll call you back to confirm your appointment. Need help now? Just call.</p>
          <ul className="grid gap-5">
            {CONTACTS.map(({ Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="grid h-[54px] w-[54px] place-items-center rounded-2xl border border-white/10 bg-white/[.07] text-brand">
                  <Icon className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <div>
                  <small className="block text-[13px] font-semibold uppercase tracking-widest text-[#8da3b9]">{label}</small>
                  {href ? (
                    <a href={href} className="text-lg font-bold text-white hover:text-brand">{value}</a>
                  ) : (
                    <span className="text-lg font-bold text-white">{value}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal x={50}>
          <BookingForm defaultAppliance={defaultAppliance} />
        </Reveal>
      </div>
    </section>
  );
}
