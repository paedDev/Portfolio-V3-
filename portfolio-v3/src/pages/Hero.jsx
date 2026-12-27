import { useEffect, useRef } from "react";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaGithub, FaLinkedin } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtle entrance animation on mount (targets wrapper elements so it never fights the scroll scrub)
      gsap.from(".hero-enter", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".hero-photo-enter", {
        scale: 0.94,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        delay: 0.2,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      // Master timeline with ScrollTrigger
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=500",
          scrub: 1,
        },
      });

      tl.fromTo(".move-left", { x: 0 }, { x: 100, duration: 1 }, 0)
        .fromTo(".move-right", { x: 0 }, { x: -100, duration: 1 }, 0)
        .fromTo(
          "#description",
          { y: 0, opacity: 1 },
          { y: -20, opacity: 0, duration: 1 },
          0,
        )
        .fromTo(
          ".move-up",
          { y: 0, opacity: 1 },
          {
            y: -100,
            duration: 1,
            ease: "power2.out",
            stagger: 0.2,
            opacity: 0,
          },
          0,
        )
        .fromTo(
          ".move-left2right",
          { y: 0, x: 0, opacity: 1 },
          {
            y: -100,
            x: -50,
            duration: 1,
            ease: "power2.out",
            stagger: 0.2,
            opacity: 0,
          },
          0,
        )
        .fromTo(
          ".move-bottom",
          { y: 0, opacity: 1 },
          { y: 100, duration: 1, ease: "power2.out", stagger: 0.2, opacity: 0 },
          0,
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="max-w-5xl mx-auto min-h-[100svh] lg:h-screen px-5 sm:px-6 pt-24 pb-24 lg:py-12 relative flex flex-col space-y-6 sm:space-y-8 justify-center overflow-hidden"
    >
      {/* Availability Badge */}
      <div className="hero-enter inline-flex items-center gap-2.5 w-fit max-w-full rounded-full border border-gray-200 bg-gray-50/90 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wide text-gray-700">
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="leading-snug">
          Available for Full-Stack &amp; IT Roles · Philippines / Remote
        </span>
      </div>

      <h1 className="hero-enter uppercase font-bold leading-none tracking-tight">
        <div className="flex flex-col font-display text-[3.5rem] sm:text-7xl lg:text-9xl name">
          <span className="move-left inline-block">JAN NOEL</span>
          <span className="move-right inline-block">Sablaon</span>
          <span className="move-left inline-block">PAED</span>
        </div>
      </h1>

      {/* Description */}
      <div className="hero-enter">
        <p
          id="description"
          className="max-w-lg text-sm sm:text-base lg:text-lg font-semibold tracking-wider text-gray-800"
        >
          Creative Full-Stack Web Developer. Crafting immersive digital
          experiences and scalable architectures for the modern web.
        </p>
      </div>

      {/* Hero CTAs */}
      <div className="hero-enter flex flex-wrap items-center gap-3 sm:gap-4">
        <a
          href="#works"
          className="group inline-flex items-center gap-2 border border-gray-900 bg-gray-900 text-white px-6 sm:px-7 py-3 transition-colors hover:bg-white hover:text-gray-900 cursor-pointer"
        >
          <span className="block font-semibold tracking-widest text-xs sm:text-sm lg:text-base">
            EXPLORE WORK
          </span>
          <FiArrowRight className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1" />
        </a>

        <a
          href="/Resume_Paed.pdf"
          download="Resume_Paed.pdf"
          className="group inline-flex items-center gap-2 border border-gray-300 px-5 sm:px-6 py-3 text-gray-800 transition-colors hover:border-gray-900 hover:text-gray-900 cursor-pointer"
        >
          <FiDownload className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          <span className="block font-semibold uppercase tracking-widest text-xs sm:text-sm lg:text-base">
            Download Resume
          </span>
        </a>
      </div>

      {/* Socials */}
      <div className="hero-enter absolute bottom-5 right-5 sm:bottom-6 sm:right-6 flex flex-col items-end justify-center space-y-2 sm:space-y-3">
        <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-gray-500">
          Socials
        </h2>
        <div className="flex">
          <a
            href="https://github.com/paedDev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex items-center justify-center px-3 sm:px-4 py-2 sm:py-3 text-gray-800 transition-all duration-300 hover:scale-110 hover:text-gray-500"
          >
            <FaGithub className="size-5 lg:size-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/jan-noel-s-paed-paed-115358347/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex items-center justify-center px-3 sm:px-4 py-2 sm:py-3 text-gray-800 transition-all duration-300 hover:scale-110 hover:text-blue-600"
          >
            <FaLinkedin className="size-5 lg:size-6" />
          </a>
        </div>
      </div>

      {/* Images Section */}
      <div className="absolute right-8 top-10 move-up z-10 hidden lg:block">
        <img
          src="/images/hero-profile-grad.jpg"
          alt="Jan Noel Profile - Graduation"
          className="hero-photo-enter h-56 w-40 object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer rotate-2"
        />
      </div>

      <div className="absolute right-56 top-28 move-left2right z-20 hidden lg:block">
        <img
          src="/images/hero-profile-1.jpg"
          alt="Jan Noel Profile - Casual"
          className="hero-photo-enter h-48 w-32 object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer -rotate-[1.5deg]"
        />
      </div>

      <div className="absolute right-14 bottom-36 move-bottom z-10 hidden lg:block">
        <img
          src="/images/hero-profile-2.jpg"
          alt="Jan Noel Profile - Professional"
          className="hero-photo-enter h-52 w-44 object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer rotate-3"
        />
      </div>
    </section>
  );
};

export default Hero;
