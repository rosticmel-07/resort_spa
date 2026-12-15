import Hero from "@/components/Hero";
import AerialSpots from "@/components/AerialSpots";
import HousesShowcase from "@/components/HousesShowcase";
import AvailabilityFinder from "@/components/AvailabilityFinder";
import Territory from "@/components/Territory";
import Events from "@/components/Events";
import Location from "@/components/Location";
import Faq from "@/components/Faq";
import DayStory from "@/components/DayStory";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AerialSpots />
      <HousesShowcase />
      <AvailabilityFinder />
      <Territory />
      <Events />
      <Location />
      <Faq />
      <DayStory />
    </>
  );
}
