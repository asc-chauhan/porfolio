import { useEffect, useState } from "react";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SocialSidebar from "./components/SocialSidebar";
import ParticleBackground from "./components/Particles";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import CustomCursor from "./components/CustomCursor";
import Terminal from "./components/Terminal";
import GateScreen from "./components/GateScreen";
import BootLoader from "./components/BootLoader";
import SectionDivider from "./components/SectionDivider";
import StatusBadge from "./components/StatusBadge";

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [showGate, setShowGate] = useState(true);
  const [booting, setBooting] = useState(false);
  const [ready, setReady] = useState(false);

  const handleUnlock = () => {
    setUnlocked(true);
    setBooting(true);
    setTimeout(() => setShowGate(false), 500);
  };

  const handleBootComplete = () => {
    setBooting(false);
    setReady(true);
  };

  useEffect(() => {
    if (!ready) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, [ready]);

  return (
    <>
      {/* Gate screen - slot machine */}
      {showGate && (
        <div
          className={`transition-opacity duration-500 ${
            unlocked ? "opacity-0" : "opacity-100"
          }`}
        >
          <GateScreen onUnlock={handleUnlock} />
        </div>
      )}

      {/* Boot loader - after slot machine, before portfolio */}
      {booting && <BootLoader onComplete={handleBootComplete} />}

      {/* Main portfolio - hidden until boot complete */}
      <div
        className={`transition-opacity duration-700 portfolio-unlocked ${
          ready ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <CustomCursor />
        <ScrollProgress />
        <ParticleBackground />
        <Navbar />
        <SocialSidebar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
        <Terminal />
        <BackToTop />
      </div>
    </>
  );
}
