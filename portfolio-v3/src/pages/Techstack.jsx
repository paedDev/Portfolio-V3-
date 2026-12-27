import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GithubCalendar from "@/components/GithubCalendar";

gsap.registerPlugin(ScrollTrigger);

const STACK = {
  frontend: [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "HTML / CSS",
    "GSAP",
    "Three.js",
    "Vite",
  ],
  backend: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Drizzle ORM", "JWT"],
  tools: ["REST APIs", "Axios", "Postman", "Git", "GitHub", "VS Code", "ESP32 / IoT"],
};

const SkillList = ({ items }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li
        key={item}
        className="inline-block rounded-sm border border-gray-300 px-3 py-1 text-xs font-bold uppercase text-gray-700"
      >
        {item}
      </li>
    ))}
  </ul>
);

const Techstack = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".fade-in",
        { y: 40, opacity: 0 },
        {
          duration: 0.8,
          y: 0,
          opacity: 1,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            once: true,
          },
        },
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="techstack"
      ref={containerRef}
      aria-labelledby="techstack-heading"
      className="min-h-screen max-w-7xl mx-auto py-12 md:py-20 px-4 sm:px-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        <div className="flex flex-col space-y-6 md:space-y-8">
          <span className="block uppercase text-gray-500 font-bold tracking-widest text-xs fade-in">
            Philosophy
          </span>
          <h2
            id="techstack-heading"
            className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-[0.85] max-w-lg uppercase fade-in"
          >
            Crafting Scalable, Impactful Web Applications.
          </h2>
          <div className="h-0.5 w-32 bg-gray-800 fade-in" aria-hidden="true" />
          <p className="text-base md:text-lg font-semibold text-gray-600 max-w-[45ch] leading-relaxed fade-in">
            Development is not just about writing clean code; it's about telling
            a brand's story and providing robust solutions through memorable
            digital experiences.
          </p>
          <span className="font-bold tracking-widest text-sm text-gray-900 fade-in uppercase">
            FULL-STACK MERN / PERN ARCHITECTURE
          </span>
        </div>

        <div className="flex flex-col w-full">
          <span className="block uppercase text-gray-500 font-bold tracking-widest text-xs mb-4 md:mb-6 fade-in">
            Tech Stack / Tools
          </span>

          <div className="flex flex-col gap-4 w-full fade-in">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 space-y-4 bg-gray-50 border border-gray-200 rounded-lg p-5 md:p-6 fade-in">
                <h3 className="font-display text-lg lg:text-xl font-bold tracking-wider text-gray-900">
                  FRONTEND & UI
                </h3>
                <SkillList items={STACK.frontend} />
              </div>

              <div className="flex-1 space-y-4 bg-gray-50 border border-gray-200 rounded-lg p-5 md:p-6 fade-in">
                <h3 className="font-display text-lg lg:text-xl font-bold tracking-wider text-gray-900">
                  BACKEND & DATABASE
                </h3>
                <SkillList items={STACK.backend} />
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 md:p-6 space-y-3 fade-in">
              <h3 className="font-display text-lg lg:text-xl tracking-wider font-bold">
                TOOLS & SYSTEMS
              </h3>
              <SkillList items={STACK.tools} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 md:mt-16 w-full overflow-x-auto fade-in">
        <GithubCalendar />
      </div>
    </section>
  );
};

export default Techstack;
