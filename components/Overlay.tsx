
"use client";

import { RefObject } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  ExternalLink,
  FileDown,
} from "lucide-react";

export default function Overlay({
  containerRef,
}: {
  containerRef: RefObject<HTMLDivElement>;
}) {
  const prefersReducedMotion = useReducedMotion();

 const { scrollYProgress } = useScroll({
  target: containerRef,
  offset: ["start start", "end end"],
  layoutEffect: false,
});

  // Scene 1 — Hero
  const heroOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.3],
    [1, 1, 0]
  );

  const heroY = useTransform(
    scrollYProgress,
    [0, 0.3],
    [0, -55]
  );

  // Scene 2 — Engineering Focus
  const focusOpacity = useTransform(
    scrollYProgress,
    [0.28, 0.4, 0.56, 0.66],
    [0, 1, 1, 0]
  );

  const focusY = useTransform(
    scrollYProgress,
    [0.28, 0.45, 0.66],
    [45, 0, -40]
  );

  // Scene 3 — Closing
  const contactOpacity = useTransform(
    scrollYProgress,
    [0.65, 0.78, 0.96],
    [0, 1, 1]
  );

  const contactY = useTransform(
    scrollYProgress,
    [0.65, 0.82],
    [45, 0]
  );

  const getMotionStyle = (opacity: any, y: any) =>
    prefersReducedMotion
      ? { opacity: 1, y: 0 }
      : { opacity, y };

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">

      {/* SCENE 1 — HERO */}
      <motion.section
        style={getMotionStyle(heroOpacity, heroY)}
        className="absolute inset-0 flex items-center"
      >
        <div className="mx-auto w-full max-w-7xl px-6 pb-12 pt-20 sm:px-10 md:px-16 lg:px-20">
          <div className="max-w-2xl text-center md:text-left">

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#60A5FA]/25 bg-[#60A5FA]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#BFDBFE] backdrop-blur-md sm:text-xs"
            >
              <span className="h-2 w-2 rounded-full bg-[#60A5FA]" />
              FULL-STACK DEVELOPER · INDIA
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-5xl font-bold leading-[1.02] tracking-[-0.055em] text-white sm:text-7xl md:text-7xl lg:text-8xl"
            >
              Harsh
              <span className="text-[#60A5FA]"> Mhatre.</span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-5 text-base font-medium text-white sm:text-xl md:text-2xl"
            >
              Full-Stack Developer
              <span className="mx-2 text-[#60A5FA]">/</span>
              <span className="text-zinc-300">
                Computer Engineering Student
              </span>
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42 }}
              className="mx-auto mt-5 max-w-xl text-sm leading-7 text-zinc-200 sm:text-base md:mx-0"
            >
              I build modern web applications and reliable backend systems,
              turning ideas into practical digital products with clean,
              maintainable code.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="pointer-events-auto mt-8 flex flex-col justify-center gap-3 min-[420px]:flex-row md:justify-start"
            >
              <a
                href="/Harsh_Mhatre_Resume.pdf"
                download="Harsh_Mhatre_Resume.pdf"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition duration-300 hover:-translate-y-1 hover:bg-[#DBEAFE]"
              >
                <FileDown className="h-4 w-4" />
                Download Resume
              </a>

              <a
                href="/Harsh_Mhatre_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-black/25 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#60A5FA]/60 hover:bg-[#60A5FA]/10"
              >
                Preview Resume
                <ExternalLink className="h-4 w-4" />
              </a>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mt-10 flex items-center justify-center gap-3 text-zinc-300 md:justify-start"
            >
              <span className="text-[10px] font-medium uppercase tracking-[0.22em]">
                Scroll to explore
              </span>

              <ArrowDown
                className={`h-4 w-4 text-[#60A5FA] ${prefersReducedMotion ? "" : "animate-bounce"
                  }`}
              />
            </motion.div>

          </div>
        </div>
      </motion.section>

      {/* SCENE 2 — ENGINEERING FOCUS */}
      <motion.section
        style={getMotionStyle(focusOpacity, focusY)}
        className="absolute inset-0 flex items-center px-6 sm:px-12 md:px-20"
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-3xl">

            <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#60A5FA] sm:text-sm">
              <span className="h-px w-8 bg-[#60A5FA]" />
              Engineering Focus
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl">
              Building ideas into
              <span className="block text-[#60A5FA]">
                working products.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-zinc-200 sm:text-lg sm:leading-8">
              From responsive interfaces to REST APIs and database
              integrations, I enjoy developing complete applications
              with a focus on performance, usability, and maintainable code.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {[
                "React",
                "Next.js",
                "Node.js",
                "Express.js",
                "MongoDB",
                "PostgreSQL",
              ].map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-[#60A5FA]/20 bg-[#60A5FA]/[0.07] px-4 py-2 text-xs font-medium text-[#BFDBFE] backdrop-blur-md transition hover:border-[#60A5FA]/50 hover:bg-[#60A5FA]/15 sm:text-sm"
                >
                  {technology}
                </span>
              ))}
            </div>

          </div>
        </div>
      </motion.section>

      {/* SCENE 3 — CLOSING */}
      <motion.section
        style={getMotionStyle(contactOpacity, contactY)}
        className="absolute inset-0 flex items-center px-6 sm:px-12 md:px-20"
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-3xl">

            <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#60A5FA] sm:text-sm">
              <span className="h-px w-8 bg-[#60A5FA]" />
              Let&apos;s Connect
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl">
              Curious by nature.
              <span className="block text-[#60A5FA]">
                Driven to build.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-zinc-200 sm:text-lg sm:leading-8">
              I believe in learning by building, solving real problems,
              and continuously improving the way software is made.
            </p>

            <div className="pointer-events-auto mt-8">
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition duration-300 hover:-translate-y-1 hover:bg-[#DBEAFE]"
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

          </div>
        </div>
      </motion.section>

    </div>
  );
}
