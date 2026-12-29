import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import RepairsSection from "./components/RepairsSection";
import EstimateSection from "./components/EstimateSection";
import ProcessSection from "./components/ProcessSection";
import SideProjectsSection from "./components/SideProjectsSection";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = ["repairs", "estimate", "process", "side-projects"];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            current = id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 68;
      const top =
        element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0D1E3A] text-white selection:bg-[#2874B2] selection:text-white">
      <Navbar onScrollTo={handleScrollToSection} activeSection={activeSection} />

      <main className="flex-grow">
        <Hero onScrollTo={handleScrollToSection} />
        <RepairsSection />
        <EstimateSection />
        <ProcessSection />
        <SideProjectsSection />
      </main>

      <Footer />
    </div>
  );
}
