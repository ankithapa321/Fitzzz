import {
  Award,
  CalendarCheck,
  CookingPot,
  Flame,
  Microwave,
  Refrigerator,
  ShieldCheck,
  Snowflake,
  ThermometerSnowflake,
  Utensils,
  WashingMachine,
  Wind,
  Wine,
  Wrench,
} from "lucide-react";

// Maps the icon names used in data/*.js to components.
// To add one: import it from lucide-react and list it here.
const ICONS = {
  Award,
  CalendarCheck,
  CookingPot,
  Flame,
  Microwave,
  Refrigerator,
  ShieldCheck,
  Snowflake,
  ThermometerSnowflake,
  Utensils,
  WashingMachine,
  Wind,
  Wine,
  Wrench,
};

export default function Icon({ name, className = "h-6 w-6", strokeWidth = 1.7 }) {
  const C = ICONS[name] || Wrench;
  return <C className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
