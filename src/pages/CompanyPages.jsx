/* Company pages: About, Service Area, Reviews, FAQ, Contact. */
import { useSearchParams } from "react-router-dom";
import PageHero from "../components/page/PageHero";
import { CallBand, StoryBlock } from "../components/page/Blocks";
import WhyUs from "../components/sections/WhyUs";
import Process from "../components/sections/Process";
import ServiceArea from "../components/sections/ServiceArea";
import ServicesGrid from "../components/sections/ServicesGrid";
import TrustStrip from "../components/sections/TrustStrip";
import Reviews from "../components/sections/Reviews";
import FAQ from "../components/sections/FAQ";
import Booking from "../components/sections/contact/Booking";
import usePageTitle from "./usePageTitle";
import { ABOUT, COMPANY } from "../data/company";

/* ── /about-us ─────────────────────────────────────────────── */
export function AboutPage() {
  usePageTitle("About Us");
  return (
    <>
      <PageHero
        crumbs={[["About Us"]]}
        eyebrow="About Us"
        title="Local, honest, and here to help"
        accent="and here to help"
        image="tools"
        intro={`Owner-led appliance repair serving ${COMPANY.region} since ${COMPANY.founded}.`}
      />
      <StoryBlock
        eyebrow="Our Story"
        title={`Built on word of mouth since ${COMPANY.founded}`}
        accent="word of mouth"
        paragraphs={ABOUT.story}
        image="kitchenWide"
        values={ABOUT.values}
      />
      <WhyUs />
      <Process />
      <CallBand />
    </>
  );
}

/* ── /service-area ─────────────────────────────────────────── */
export function ServiceAreaPage() {
  usePageTitle("Service Area");
  return (
    <>
      <PageHero
        crumbs={[["Service Area"]]}
        eyebrow="Service Area"
        title="Appliance repair across South Miami-Dade"
        accent="South Miami-Dade"
        image="laundry"
        intro="From Homestead to Kendall, our technicians are on the road every day."
      />
      <ServiceArea />
      <ServicesGrid tone="bg-mist" />
      <CallBand />
    </>
  );
}

/* ── /reviews ──────────────────────────────────────────────── */
export function ReviewsPage() {
  usePageTitle("Customer Reviews");
  return (
    <>
      <PageHero
        crumbs={[["Reviews"]]}
        eyebrow="Reviews"
        title="Trusted by our neighbors"
        accent="our neighbors"
        image="laundryPair"
        intro={`${COMPANY.bbbRating} rated by the Better Business Bureau, with no complaints on file.`}
      />
      <TrustStrip />
      <Reviews />
      <CallBand title="Join our happy customers" />
    </>
  );
}

/* ── /faq ──────────────────────────────────────────────────── */
export function FaqPage() {
  usePageTitle("FAQ");
  return (
    <>
      <PageHero
        crumbs={[["FAQ"]]}
        eyebrow="FAQ"
        title="Questions, answered"
        accent="answered"
        image="toolsClose"
        intro="Everything you might want to know before booking. Still unsure? Just give us a call."
      />
      <FAQ showHeader={false} tone="bg-white" />
      <CallBand title="Still have a question?" text="Call us and talk to a real person, not a call center." />
    </>
  );
}

/* ── /contact  (?appliance=Washer%20Repair pre-selects the appliance) ── */
export function ContactPage() {
  usePageTitle("Book a Repair");
  const [params] = useSearchParams();
  return (
    <>
      <PageHero
        crumbs={[["Contact"]]}
        eyebrow="Contact"
        title="Book your repair"
        accent="repair"
        image="technician"
        intro="Request an appointment online or call us directly. We’ll confirm your time window by phone."
        cta="Fill in the form"
        ctaHref="#book"
      />
      <Booking defaultAppliance={params.get("appliance") ?? ""} />
      <ServiceArea />
    </>
  );
}
