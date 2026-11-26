import AboutSection from "@/components/AboutSection";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Image from "next/image";
import ProjectsSlider from "@/components/ProjectsSlider";
import MeetOurTeam from "@/components/MeetOurTeam";
import ClientTestimonials from "@/components/ClientTestimonials";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <ProjectsSlider />
      <MeetOurTeam />
      <ClientTestimonials />
      <ContactSection />  
    </div>
  );
}
