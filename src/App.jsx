
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WelcomeScreen from "./components/WelcomeScreen";

import { PreferencesProvider } from "./context/PreferencesContext";

function App() {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("intro");

    if (seen === "true") return;

    setShowIntro(true);

    const timer = setTimeout(() => {
      setShowIntro(false);
      localStorage.setItem("intro", "true");
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <PreferencesProvider>
      <div className="min-h-screen bg-neutral-950 font-sans text-white">
        <WelcomeScreen show={showIntro} />

        <div
          aria-hidden={showIntro}
          className={`transition-opacity duration-700 ${
            showIntro
              ? "pointer-events-none opacity-0"
              : "opacity-100"
          }`}
        >
          <Navbar />

          <main>
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <Contact />
          </main>

          <Footer />
        </div>
      </div>
    </PreferencesProvider>
  );
}

export default App;
