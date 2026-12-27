import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const experienceData = [
  {
    title: "Freelance Web Developer & System Integrator",
    company: "Self-Employed",
    duration: "2024 - Present",
    description:
      "Designing and deploying full-stack MERN/PERN web apps (POS, Hospital Management, e-commerce, real-time polling) with PostgreSQL, MongoDB, and Drizzle ORM, plus an ESP32/Blynk IoT Wind Turbine Monitoring System.",
  },
  {
    title: "Production Operator (OJT / Internship)",
    company: "Actron Technology Corp. — Taipei, Taiwan",
    duration: "Mar 2026 - Nov 2026",
    description:
      "Operated automotive electronic assembly equipment specializing in precision soldering, conducted Visual Measurement (VM) quality inspections, executed routine machine maintenance, and trained incoming personnel.",
  },
  {
    title: "Technical Support / Network Ops Intern",
    company: "Commverge Solutions — Makati, PH",
    duration: "Sep 2025 - Dec 2025",
    description:
      "Resolved software, hardware, and network incidents via Zoho ticketing. Managed DSL provisioning (DSLUtil), supported eSIM AAA authentication, executed diagnostics in Xshell, and collaborated with engineering teams.",
  },
  {
    title: "B.S. in Computer Engineering",
    company: "University of the Cordilleras",
    duration: "Graduated 2026",
    description:
      "Built foundational engineering skills across hardware, software architecture, and networking (Cisco NetAcad 1–3, Cybersecurity Essentials). Engineered an IoT telemetry monitoring system capstone.",
  },
];

const Experience = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const linesRef = useRef([]);
  const dotsRef = useRef([]);
  const descRefs = useRef([]);
  const progressBarRef = useRef(null);
  const mobileCardsRef = useRef([]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Desktop (>= 1024px): Pinned dark horizontal timeline + Works slide-over buffer
    mm.add("(min-width: 1024px)", () => {
      const container = containerRef.current;
      const section = sectionRef.current;
      if (!container || !section) return;

      const getScrollAmount = () =>
        -Math.max(0, container.scrollWidth - window.innerWidth);

      const cards = cardsRef.current.filter(Boolean);
      const lines = linesRef.current.filter(Boolean);
      const dots = dotsRef.current.filter(Boolean);
      const descs = descRefs.current.filter(Boolean);

      // Initial states (keep first card visible so section never looks blank)
      cards.forEach((card, i) => {
        gsap.set(card, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 32 });
      });
      lines.forEach((line, i) => {
        gsap.set(line, {
          scaleX: i === 0 ? 1 : 0,
          transformOrigin: "left center",
        });
      });
      dots.forEach((dot, i) => {
        gsap.set(dot, {
          scale: i === 0 ? 1 : 0,
          opacity: i === 0 ? 1 : 0,
          transformOrigin: "center center",
        });
      });
      descs.forEach((desc, i) => {
        gsap.set(desc, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 10 });
      });
      if (progressBarRef.current) {
        gsap.set(progressBarRef.current, {
          scaleX: 0,
          transformOrigin: "left center",
        });
      }

      // TRIGGER 1: THE PIN (holds section + extra 100vh for Works slide-over)
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${container.scrollWidth + window.innerHeight}`,
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
      });

      // TRIGGER 2: THE ANIMATION (Horizontal Scroll)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${container.scrollWidth}`,
          scrub: 1.2,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, { scaleX: self.progress });
            }

            // Per-card animations (index 0 stays visible from entry)
            cards.forEach((card, i) => {
              if (i === 0) return;
              const total = cards.length;
              const start = (i / (total + 1)) * 0.72;
              const fadeEnd = start + 0.16;
              const lineEnd = fadeEnd + 0.1;
              const descEnd = lineEnd + 0.1;
              const p = self.progress;

              const cardP = Math.min(
                Math.max((p - start) / (fadeEnd - start), 0),
                1,
              );
              gsap.set(card, { opacity: cardP, y: 32 * (1 - cardP) });

              if (dots[i]) {
                gsap.set(dots[i], { scale: cardP, opacity: cardP });
              }

              const lineP = Math.min(
                Math.max((p - fadeEnd) / (lineEnd - fadeEnd), 0),
                1,
              );
              if (lines[i]) {
                gsap.set(lines[i], { scaleX: lineP });
              }

              const descP = Math.min(
                Math.max((p - lineEnd) / (descEnd - lineEnd), 0),
                1,
              );
              if (descs[i]) {
                gsap.set(descs[i], {
                  opacity: descP,
                  y: 10 * (1 - descP),
                });
              }
            });
          },
        },
      });

      tl.to(container, { x: getScrollAmount, ease: "none" });
    });

    // Mobile & Tablet (< 1024px): Clean vertical timeline entrance (no pin)
    mm.add("(max-width: 1023px)", () => {
      const mobileCards = mobileCardsRef.current.filter(Boolean);
      mobileCards.forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 24,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            once: true,
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="w-full bg-gray-950 relative lg:h-screen lg:overflow-hidden"
    >
      {/* Desktop Progress bar */}
      <div className="hidden lg:block absolute top-0 left-0 w-full h-[2px] bg-gray-800 z-20">
        <div
          ref={progressBarRef}
          className="h-full bg-white"
          style={{ transformOrigin: "left center" }}
        />
      </div>

      {/* Header */}
      <div className="px-6 pt-20 pb-10 sm:px-10 md:px-14 lg:p-0 lg:absolute lg:left-16 xl:left-20 lg:top-10 z-10 lg:pointer-events-none">
        <h3 className="uppercase font-bold text-xs tracking-[0.25em] text-gray-500 mb-2">
          CAREER JOURNEY
        </h3>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-normal font-display text-white leading-none">
          EXPERIENCE
        </h2>
      </div>

      {/* Mobile & Tablet (< 1024px): Vertical Career Timeline */}
      <div className="lg:hidden px-6 pb-20 sm:px-10 md:px-14">
        <div className="relative max-w-2xl mx-auto pl-8 sm:pl-10 space-y-10">
          <div
            className="absolute left-[7.5px] top-2 bottom-2 w-px bg-gradient-to-b from-gray-500 via-gray-700 to-gray-900"
            aria-hidden="true"
          />

          {experienceData.map((item, index) => (
            <article
              key={item.title}
              ref={(el) => (mobileCardsRef.current[index] = el)}
              className="relative text-white"
            >
              {/* Timeline dot */}
              <div
                className="absolute -left-8 sm:-left-10 top-1.5 w-4 h-4 rounded-full border border-gray-400 bg-gray-950 flex items-center justify-center"
                aria-hidden="true"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-mono text-gray-500 tracking-widest">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="border border-gray-700 px-2.5 py-0.5 text-gray-300 rounded-sm text-xs font-mono">
                    {item.duration}
                  </span>
                </div>
                <h4 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-snug text-white">
                  {item.title}
                </h4>
                <h5 className="uppercase text-gray-400 tracking-[0.2em] text-xs leading-relaxed">
                  {item.company}
                </h5>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Desktop (>= 1024px): Pinned Horizontal Scrolling Track */}
      <div className="hidden lg:flex w-full h-full items-center pt-12">
        <div
          ref={containerRef}
          className="flex flex-nowrap w-max items-center"
          style={{
            paddingLeft: "clamp(180px, 19vw, 280px)",
            paddingRight: "clamp(120px, 15vw, 240px)",
            gap: "0",
          }}
        >
          {experienceData.map((item, index) => {
            const isTop = index % 2 === 0;
            const isLast = index === experienceData.length - 1;

            const cardContent = (
              <div
                ref={(el) => (cardsRef.current[index] = el)}
                className="text-white space-y-2.5"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-gray-500 tracking-widest">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="border border-gray-700 px-3 py-0.5 inline-block text-gray-300 rounded-sm text-xs font-mono">
                    {item.duration}
                  </p>
                </div>
                <h4 className="font-display text-2xl font-bold tracking-tight leading-snug">
                  {item.title}
                </h4>
                <h5 className="uppercase text-gray-400 tracking-[0.25em] text-[11px]">
                  {item.company}
                </h5>
                <p
                  ref={(el) => (descRefs.current[index] = el)}
                  className="text-gray-400 text-xs leading-relaxed max-w-[360px]"
                >
                  {item.description}
                </p>
              </div>
            );

            return (
              <div
                key={item.title}
                className="flex flex-col items-center shrink-0 w-[420px] xl:w-[460px]"
              >
                {/* TOP content */}
                <div className="h-[240px] xl:h-[260px] flex flex-col justify-end pb-6 w-full px-8">
                  {isTop && cardContent}
                </div>

                {/* Center timeline axis */}
                <div className="flex items-center w-full relative h-8">
                  {/* Connector line (animated) */}
                  <div
                    ref={(el) => (linesRef.current[index] = el)}
                    className="flex-1 h-px bg-gray-400"
                    style={{ transformOrigin: "left center" }}
                  />

                  {/* Dot (animated) */}
                  <div
                    ref={(el) => (dotsRef.current[index] = el)}
                    className="shrink-0 z-10"
                    style={{ transformOrigin: "center center" }}
                  >
                    <div className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                  </div>

                  {/* Static track to next card */}
                  <div
                    className={`flex-1 h-px ${
                      isLast
                        ? "bg-gradient-to-r from-gray-800 to-transparent"
                        : "bg-gray-800"
                    }`}
                  />
                </div>

                {/* BOTTOM content */}
                <div className="h-[240px] xl:h-[260px] flex flex-col justify-start pt-6 w-full px-8">
                  {!isTop && cardContent}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop Scroll hint */}
      <div className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 items-center gap-2 text-gray-500 text-xs tracking-widest uppercase">
        <span>Scroll</span>
        <svg width="24" height="10" viewBox="0 0 24 10" fill="none">
          <path
            d="M0 5h22M18 1l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};

export default Experience;
