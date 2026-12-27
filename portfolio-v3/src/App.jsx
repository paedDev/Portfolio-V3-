import Navbar from "./components/Navbar";
import Hero from "./pages/Hero";
import Techstack from "./pages/Techstack";
import LogoLoop from "./pages/LogoLoop";
import Experience from "./pages/Experience";
import Works from "./pages/Works";
import Services from "./pages/Services";
import Footer from "./components/Footer";
import PickACardCTA from "./pages/PickACardCTA";

const App = () => {
  return (
    <main className="relative w-full max-w-[100vw] overflow-x-hidden">
      <Navbar />
      <Hero />
      <Techstack />
      <LogoLoop />

      {/* Dark backdrop ensures rounded Works corners transition seamlessly from Experience */}
      <div className="bg-gray-950">
        {/* LAYER 1: Experience (Z-10)
            Pinned horizontal scroll on desktop (lg+); vertical timeline on mobile/tablet
        */}
        <section
          id="experience"
          className="relative z-10"
          aria-label="Experience Journey"
        >
          <Experience />
        </section>

        {/* LAYER 2: Works (Z-20)
            On desktop (lg+), -mt-[100vh] slides Works up over the pinned Experience section.
            On mobile/tablet (< lg), Works sits naturally below Experience with no overlap.
        */}
        <section
          id="works"
          className="relative z-20 lg:-mt-[100vh] bg-white shadow-[0_-20px_50px_rgba(0,0,0,0.5)] rounded-t-[40px] lg:rounded-t-[80px]"
          aria-label="Selected Works"
        >
          <Works />
        </section>
      </div>

      {/* Layer 3: Services, CTA & Footer */}
      <section id="services" aria-label="Core Services">
        <Services />
      </section>

      <PickACardCTA />
      <Footer />
    </main>
  );
};

export default App;
