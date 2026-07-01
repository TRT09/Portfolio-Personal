import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { DeploymentApproach } from "@/components/sections/DeploymentApproach";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { CurrentlyBuilding } from "@/components/sections/CurrentlyBuilding";
import { EngineeringPrinciples } from "@/components/sections/EngineeringPrinciples";
import { WhyEnterprise } from "@/components/sections/WhyEnterprise";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <DeploymentApproach />
        <FeaturedProjects />
        <CurrentlyBuilding />
        <EngineeringPrinciples />
        <WhyEnterprise />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
