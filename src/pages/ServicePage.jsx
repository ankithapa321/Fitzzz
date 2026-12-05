// One template for every service page (/refrigerator-repair, /washer-repair, …).
import PageHero from "../components/page/PageHero";
import { CallBand, ServiceDetail } from "../components/page/Blocks";
import Brands from "../components/sections/Brands";
import FAQ from "../components/sections/FAQ";
import usePageTitle from "./usePageTitle";
import { FAQS } from "../data/content";

export default function ServicePage({ page }) {
  usePageTitle(`${page.title} in Homestead, FL`);
  return (
    <>
      <PageHero
        crumbs={[["Services", "/services"], [page.title]]}
        eyebrow={page.short}
        title={`${page.title} in Homestead`}
        accent="in Homestead"
        image={page.image}
        intro={page.intro}
        cta="Book this repair"
        ctaHref={`/contact?appliance=${encodeURIComponent(page.title)}`}
      />
      <ServiceDetail service={page} />
      <Brands />
      <FAQ items={FAQS.slice(0, 4)} />
      <CallBand title={`Book your ${page.title.toLowerCase()}`} />
    </>
  );
}
