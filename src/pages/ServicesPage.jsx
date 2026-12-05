// /services — overview of every service.
import PageHero from "../components/page/PageHero";
import { CallBand } from "../components/page/Blocks";
import ServicesGrid from "../components/sections/ServicesGrid";
import Process from "../components/sections/Process";
import Brands from "../components/sections/Brands";
import usePageTitle from "./usePageTitle";

export default function ServicesPage() {
  usePageTitle("Appliance Repair Services");
  return (
    <>
      <PageHero
        crumbs={[["Services"]]}
        eyebrow="Our Services"
        title="Repair for every appliance"
        accent="appliance"
        image="kitchenWide"
        intro="Kitchen or laundry room, gas or electric, any major brand. Pick your appliance to see the problems we fix."
      />
      <ServicesGrid showHeader={false} />
      <Process />
      <Brands />
      <CallBand />
    </>
  );
}
