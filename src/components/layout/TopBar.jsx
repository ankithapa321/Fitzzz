import { Clock, MapPin } from "lucide-react";
import { COMPANY } from "../../data/company";

/** Thin dark strip above the header (hidden on phones). */
export default function TopBar() {
  return (
    <div className="hidden bg-navy-deep text-[13.5px] text-[#a9bccf] sm:block">
      <div className="container-x flex min-h-[42px] items-center justify-between gap-4">
        <ul className="flex gap-7">
          <li className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-brand" /> {COMPANY.hours}
          </li>
          <li className="hidden items-center gap-2 md:flex">
            <MapPin className="h-4 w-4 text-brand" /> Serving {COMPANY.region}
          </li>
        </ul>
        <a href={COMPANY.phoneHref} className="font-bold transition-colors hover:text-white">
          Call: {COMPANY.phone}
        </a>
      </div>
    </div>
  );
}
