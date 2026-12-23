
"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FileDown, Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

const GITHUB_URL = "https://github.com/harshnmhatre143";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/harsh-mhatre-684812283/";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] sm:w-[92%] max-w-5xl">
      <nav
        aria-label="Primary navigation"
        className="glass-card relative overflow-hidden rounded-full px-3 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between shadow-2xl shadow-black/40"
      >
        <motion.span
          style={{ scaleX }}
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-400"
        />

        <a
          href="#"
          onClick={closeMenu}
          className="shrink-0 text-sm sm:text-base font-semibold tracking-tight text-white hover:opacity-80 transition"
        >
          Harsh Mhatre<span className="text-indigo-400">.</span>
        </a>

        <div className="hidden lg:flex items-center gap-5 xl:gap-7 text-xs sm:text-sm font-medium text-zinc-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <a
            href="/Harsh_Mhatre_Resume.pdf"
            download="Harsh_Mhatre_Resume.pdf"
            className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 min-h-9 rounded-full text-xs font-medium bg-white/10 text-white border border-white/15 hover:bg-white/20 transition"
          >
            <FileDown className="w-3.5 h-3.5 shrink-0" />
            <span>Resume</span>
          </a>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden sm:inline-flex p-2 text-zinc-300 hover:text-white transition"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hidden sm:inline-flex p-2 text-zinc-300 hover:text-white transition"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-zinc-200 hover:text-white hover:bg-white/10 transition"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden mt-2 glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-2xl shadow-black/50"
        >
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="flex items-center min-h-11 rounded-xl px-4 py-2.5 text-sm text-zinc-200 hover:text-white hover:bg-white/10 transition"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-around text-xs text-zinc-300">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="inline-flex items-center gap-2 min-h-10 px-3 hover:text-white transition"
            >
              <GithubIcon className="w-4 h-4" />
              GitHub
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="inline-flex items-center gap-2 min-h-10 px-3 hover:text-white transition"
            >
              <LinkedinIcon className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
