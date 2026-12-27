import { useEffect, useRef } from "react";
import { GoArrowUpRight } from "react-icons/go";
import { FaGithub } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    image: "/images/ProjectImages/MiniGroceryPOS.png",
    title: "Mini Grocery POS (SariPOS)",
    description:
      "Offline-capable Philippine mini grocery Point of Sale web app with barcode/camera/USB scanning, GCash & bills handling, utang credit tracking, inventory control, and daily profit summaries.",
    skills: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://paed.vercel.app/",
    githubUrl: "https://github.com/paedDev/Mini-Grocery-Pos",
  },
  {
    image: "/images/ProjectImages/Motorent.png",
    title: "MotoRent",
    description:
      "Interactive 3D motorcycle and electric trike rental showroom featuring 3D vehicle inspection, real-time fleet availability, hub specs, and streamlined ride booking.",
    skills: ["React", "Three.js", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://motorent-six.vercel.app/",
    githubUrl: null,
  },
  {
    image: "/images/ProjectImages/AetherGymTracker.png",
    title: "Aether Gym Tracker",
    description:
      "Full-stack gym portal and member platform featuring 60-second rotating QR check-ins, live POS-synced Whey Bar menu with Cash/GCash pricing, membership tiers, and an AI concierge.",
    skills: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://aethergym.vercel.app/",
    githubUrl: "https://github.com/paedDev/AETHER-GYM",
  },
  {
    image: "/images/ProjectImages/MyztBloomPortfolio.png",
    title: "MyztBloom Portfolio",
    description:
      "Editorial visual art and illustration studio portfolio featuring a live commission slot tracker, filterable artwork archive, client dashboard, and Studio AI assistant.",
    skills: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://myztbloom-portfolio.vercel.app/",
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

const getDomainLabel = (url) => {
  if (!url) return "preview.local";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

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

      <div className="flex flex-col gap-16 lg:gap-24 mt-12 max-w-7xl mx-auto w-full">
        {PROJECTS.map((project, index) => {
          const previewHref = project.liveUrl || project.githubUrl;
          const domainLabel = getDomainLabel(previewHref);
          const indexLabel = String(index + 1).padStart(2, "0");

          const frameContent = (
            <>
              <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-3.5 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                </div>
                <span className="ml-2 truncate text-[11px] font-medium tracking-wide text-gray-500">
                  {domainLabel}
                </span>
                {previewHref && (
                  <GoArrowUpRight
                    size={14}
                    className="ml-auto shrink-0 text-gray-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gray-900"
                  />
                )}
              </div>
              <div className="aspect-[16/10] w-full overflow-hidden bg-gray-100">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </>
          );

          return (
            <div
              id={`project-${index}`}
              key={project.title}
              className="project-card grid grid-cols-1 lg:grid-cols-5 items-center gap-6 lg:gap-10 mt-6 lg:mt-12 max-w-7xl mx-auto w-full"
            >
              <div
                className={`project-image order-1 lg:col-span-3 ${
                  index % 2 === 0 ? "lg:order-1" : "lg:order-2"
                } relative`}
              >
                {previewHref ? (
                  <a
                    href={previewHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title}`}
                    className="group block overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg transition-all duration-500 hover:border-gray-300 hover:shadow-xl"
                  >
                    {frameContent}
                  </a>
                ) : (
                  <div className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
                    {frameContent}
                  </div>
                )}
              </div>

              <div
                id={`project-description-${index}`}
                className={`flex flex-col project-description justify-center order-2 lg:col-span-2 ${
                  index % 2 === 0 ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <span className="text-xs font-bold tracking-[0.25em] text-gray-400 mb-2">
                  {indexLabel}
                </span>
                <h3 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-gray-900 mb-4 tracking-tight leading-[1.05]">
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
          );
        })}
      </div>
    </div>
  );
};

export default Works;
