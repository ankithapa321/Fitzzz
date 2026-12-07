// Home page — each section lives in its own file under components/sections.
// Reorder or remove sections here.
import Hero from "../components/sections/hero/Hero";
import TrustStrip from "../components/sections/TrustStrip";
import ServicesGrid from "../components/sections/ServicesGrid";
import Process from "../components/sections/Process";
import WhyUs from "../components/sections/WhyUs";
import Brands from "../components/sections/Brands";
import Reviews from "../components/sections/Reviews";
import ServiceArea from "../components/sections/ServiceArea";
import FAQ from "../components/sections/FAQ";
import Booking from "../components/sections/contact/Booking";
import usePageTitle from "./usePageTitle";

export default function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesGrid limit={7} />
      <Process />
      <WhyUs showLink />
      <Brands />
      <Reviews showLink limit={3} />
      <ServiceArea />
      <FAQ />
      <Booking />
    </>
  );
}
