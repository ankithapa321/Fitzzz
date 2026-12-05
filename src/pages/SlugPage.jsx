import { useParams } from "react-router-dom";
import ServicePage from "./ServicePage";
import { NotFound } from "./UtilityPages";
import { serviceBySlug } from "../data/services";

/** Resolves top-level slugs ("/refrigerator-repair", "/washer-repair"…) to a template. */
export default function SlugPage() {
  const { slug } = useParams();
  // `key` remounts the page so state (open FAQ, etc.) resets between pages.
  if (serviceBySlug[slug]) return <ServicePage key={slug} page={serviceBySlug[slug]} />;
  return <NotFound />;
}
