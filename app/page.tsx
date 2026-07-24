import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";
import { BackgroundEffects } from "@/components/ui/background-effects";
import { QuickLinksFab } from "@/components/ui/quick-links-fab";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#f0f0f0] overflow-hidden">
      <BackgroundEffects />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
      </main>
      <Contact />
      <QuickLinksFab />
    </div>
  );
}
