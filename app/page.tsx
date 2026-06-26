import Nav from "@/src/components/Nav";
import Hero from "@/src/components/Hero";
import Philosophy from "@/src/components/Philosophy";
import ToddlerProgram from "@/src/components/ToddlerProgram";
import KidsProgram from "@/src/components/KidsProgram";
import SpecializedClasses from "@/src/components/SpecializedClasses";
import WhyChooseUs from "@/src/components/WhyChooseUs";
import Gallery from "@/src/components/Gallery";
// import WeeklySchedule from "@/src/components/WeeklySchedule"; // Hidden — may come back later
import LocationContact from "@/src/components/LocationContact";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="pt-16">
        <Hero />
        <Philosophy />
        <ToddlerProgram />
        <KidsProgram />
        <SpecializedClasses />
        <WhyChooseUs />
        <Gallery />
        {/* <WeeklySchedule /> */}
        <LocationContact />
      </main>
    </>
  );
}
