import { useEffect, useRef } from "react";
import { GoArrowUpRight } from "react-icons/go";
import { FaGithub } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    image: "/images/ProjectImages/MiniGroceryPOS.png",
    title: "Mini Grocery POS",
    description:
      "A full-stack Point of Sale web application built on the PERN stack with inventory tracking, fast checkout workflows, sales reporting, and responsive cashier controls.",
    skills: ["PostgreSQL", "Express", "React", "Node.js", "Tailwind CSS"],
    liveUrl: "https://mini-grocery-pos-two.vercel.app",
    githubUrl: "https://github.com/paedDev/Mini-Grocery-Pos",
  },
  {
    image: "/images/ProjectImages/Motorent.png",
    title: "MOTORENT",
    description:
      "A full-stack motorcycle rental platform powered by MERN architecture, featuring a real-time availability engine, curated fleet browsing, and seamless ride booking.",
    skills: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: null,
    githubUrl: null,
  },
  {
    image: "/images/ProjectImages/AetherGymTracker.png",
    title: "Aether Gym Tracker",
    description:
      "A full-stack workout and gym tracking web application built with the PERN stack for logging training sessions, tracking progressive overload, and monitoring fitness progress.",
    skills: ["PostgreSQL", "Express", "React", "Node.js", "Tailwind CSS"],
    liveUrl: null,
    githubUrl: "https://github.com/paedDev/AETHER-GYM",
  },
  {
    image: "/images/ProjectImages/MyztBloomPortfolio.png",
    title: "MyztBloom Portfolio",
    description:
      "A responsive full-stack web portfolio built with the PERN stack, showcasing interactive project galleries, smooth UI transitions, and dynamic content management.",
    skills: ["PostgreSQL", "Express", "React", "Node.js", "Tailwind CSS"],
    liveUrl: null,
    githubUrl: null,
  },
  {
    image: "/images/ProjectImages/Mojito.png",
    title: "MOJITO",
    description:
      "An interactive, motion-driven brand landing page built with smooth GSAP scroll animations, fluid transitions, and a clean responsive layout.",
    skills: ["React", "Tailwind CSS", "GSAP"],
    liveUrl: "https://mojito-website-red.vercel.app",
    githubUrl: "https://github.com/paedDev/Mojito-website",
  },
  {
    image: "/images/ProjectImages/PetitionSystem2.png",
    title: "Petition System",
    description:
      "A full-stack school petition platform enabling students to create, sign, and track campus initiatives with real-time signature updates and secure backend management.",
    skills: ["React", "Tailwind CSS", "GSAP", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://petition-system-in-school-nnoc.vercel.app/",
    githubUrl: "https://github.com/paedDev/Simple-petition-system-for-school",
  },
  {
    image: "/images/ProjectImages/HospitalManagement.png",
    title: "HMS Management",
    description:
      "A hospital and clinic appointment management system featuring 24/7 online patient booking, real-time slot availability, doctor schedule controls, and role-based admin dashboards.",
    skills: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: null,
    githubUrl: "https://github.com/paedDev/Hospital-Management-System",
  },
];

const Works = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("#works-header", {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      });
      gsap.from("#works-cta", {
        x: 60,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      });
      gsap.utils.toArray(".project-card").forEach((card, index) => {
        const image = card.querySelector(".project-image");
        const description = card.querySelector(".project-description");
        const isEven = index % 2 === 0;

        gsap.from(image, {
          x: isEven ? -60 : 60,
          opacity: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: card, start: "top 85%", once: true },
        });
        gsap.from(description, {
          x: isEven ? 60 : -60,
          opacity: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: card, start: "top 85%", once: true },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full max-w-full mx-auto flex flex-col justify-center px-4 md:px-10 lg:px-20 overflow-hidden py-10 relative"
    >
      <div
        id="works-header"
        className="flex flex-col justify-center gap-2 lg:gap-4 uppercase"
      >
        <p className="text-[12px] lg:text-xs font-bold text-gray-400 tracking-[0.25em]">
          Portfolio
        </p>
        <h2
          id="works-title"
          className="text-5xl md:text-7xl lg:text-9xl font-bold font-display text-gray-900 tracking-tight"
        >
          <span className="block">SELECTED</span>
          <span>WORKS</span>
        </h2>
      </div>

      <div
        id="works-cta"
        className="flex items-center justify-center lg:justify-end mt-8 lg:-mt-12 font-bold text-gray-900"
      >
        <a
          href="https://github.com/paedDev?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-6 py-4 text-xs tracking-[.25em] uppercase border border-gray-900 rounded-full hover:bg-gray-900 hover:text-white transition-all duration-300 hover:scale-105"
        >
          View All Projects
          <GoArrowUpRight size={20} />
        </a>
      </div>

      <div className="flex flex-col gap-12 lg:gap-16 mt-12 max-w-7xl mx-auto w-full">
        {PROJECTS.map((project, index) => (
          <div
            id={`project-${index}`}
            key={project.title}
            className="project-card grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 mt-6 lg:mt-12 max-w-7xl mx-auto w-full"
          >
            <div
              className={`project-image order-1 lg:col-span-3 ${
                index % 2 === 0 ? "lg:order-1" : "lg:order-2"
              } relative`}
            >
              <img
                src={project.image}
                alt={`${project.title} project preview`}
                className="relative w-full h-[40vh] md:h-[60vh] lg:h-[80vh] object-cover object-center border border-gray-300 rounded-lg shadow-lg transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>

            <div
              id={`project-description-${index}`}
              className={`flex flex-col project-description justify-center order-2 lg:col-span-2 ${
                index % 2 === 0 ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <h3 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-gray-900 mb-4 tracking-tight">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-5 font-medium text-sm lg:text-base leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 border border-gray-300 rounded-md bg-white text-gray-600 uppercase text-[11px] font-bold tracking-wide"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-6">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 tracking-wider hover:text-gray-600 font-bold underline underline-offset-4 uppercase inline-flex items-center gap-1 w-fit transition-colors"
                  >
                    View Live
                    <GoArrowUpRight size={18} />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 tracking-wider hover:text-gray-900 font-bold underline underline-offset-4 uppercase inline-flex items-center gap-1.5 w-fit transition-colors"
                  >
                    <FaGithub size={16} />
                    Source Code
                  </a>
                )}

                {!project.liveUrl && !project.githubUrl && (
                  <a
                    href="#contact"
                    className="text-gray-600 tracking-wider hover:text-gray-900 font-bold underline underline-offset-4 uppercase inline-flex items-center gap-1 w-fit transition-colors"
                  >
                    Demo on Request
                    <GoArrowUpRight size={18} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Works;
