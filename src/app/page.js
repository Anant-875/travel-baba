import Banner from "./components/home-components/Banner";
import ThingsToDoSection from "./components/home-components/ThingsToDoSection";
import WhereToGoSection from "./components/home-components/WhereToGoSection";
import EventsSection from "./components/home-components/EventsSection";
import PlanYourTripSection from "./components/home-components/PlaneYourTripSection";
import PerfectStaySection from "./components/home-components/PerfectStaySection";


export default function Home() {
  return (
  <>
  
  <Banner />

  <ThingsToDoSection />

  <WhereToGoSection />

  <EventsSection />

  <PlanYourTripSection />

  <PerfectStaySection />
    </>
  );
}
