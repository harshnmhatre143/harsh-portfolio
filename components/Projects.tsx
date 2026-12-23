
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Layers,
  X,
  Clock3,
} from "lucide-react";
import { GithubIcon } from "./SocialIcons";

type ProjectFilter = "All" | "MERN" | "Next.js" | "Other";

interface ProjectItem {
  title: string;
  subtitle: string;
  category: Exclude<ProjectFilter, "All">;
  status: "Completed" | "In Progress";
  description: string;
  highlight: string;
  architecture: string[];
  tech: string[];
  github?: string;
  live?: string;
}

const projects: ProjectItem[] = [
  {
    title: "TripMate",
    subtitle: "AI-Powered Travel Planning Application",
    category: "MERN",
    status: "Completed",
    description:
      "An AI-powered travel planning application that helps users explore destinations, organize trips, coordinate with groups, and discover personalized recommendations using the Groq API.",
    highlight: "AI recommendations + collaborative trip planning",
    architecture: [
      "Built a full-stack application using MongoDB, Express.js, React.js, and Node.js.",
      "Implemented trip creation and invite-code-based group coordination.",
      "Integrated Groq API for AI-powered travel recommendations and conversational assistance.",
      "Developed backend REST APIs for authentication, trips, and AI features.",
      "Deployed the frontend on Vercel and backend on Render.",
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Groq API",
      "JWT",
    ],
    github: "https://github.com/harshnmhatre143/TripMate",
    live: "https://trip-mate-plum.vercel.app/",
  },
  {
    title: "Ecom-MERN",
    subtitle: "Full-Stack E-Commerce Application",
    category: "MERN",
    status: "Completed",
    description:
      "A full-stack e-commerce platform featuring user authentication, product browsing, shopping cart, order management, online payments, and an administrative dashboard.",
    highlight: "Complete shopping workflow + Razorpay integration",
    architecture: [
      "Developed REST APIs using Node.js and Express.js.",
      "Implemented JWT authentication and password hashing.",
      "Managed application state using Redux.",
      "Integrated Razorpay for payment processing.",
      "Used Cloudinary for product image storage and Multer for file uploads.",
      "Implemented product, order, and administrative management features.",
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux",
      "Razorpay",
      "Cloudinary",
    ],
    github: "https://github.com/harshnmhatre143/Ecom-MERN",
  },
  {
    title: "FlowSuite",
    subtitle: "B2B SaaS Workspace & Workflow Management",
    category: "Other",
    status: "In Progress",
    description:
      "A B2B SaaS platform designed to help organizations manage workspaces, employees, teams, projects, tasks, and business workflows through a centralized system.",
    highlight: "Multi-organization architecture + workspace management",
    architecture: [
      "Developing the backend using TypeScript and Express.js.",
      "Designing a relational database with PostgreSQL.",
      "Using Prisma ORM for database access and schema management.",
      "Implementing JWT-based authentication.",
      "Working on organization and workspace creation and joining workflows.",
      "Setting up Swagger API documentation.",
    ],
    tech: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "JWT",
      "Swagger",
    ],
  },
  {
    title: "Supportify",
    subtitle: "Crowdfunding Platform",
    category: "Next.js",
    status: "Completed",
    description:
      "A crowdfunding platform that allows creators to launch campaigns and receive financial support from contributors through an integrated payment experience.",
    highlight: "Campaign management + secure payment integration",
    architecture: [
      "Built using Next.js App Router.",
      "Implemented authentication using NextAuth.",
      "Integrated Razorpay for campaign contributions.",
      "Designed responsive interfaces using Tailwind CSS.",
    ],
    tech: [
      "Next.js",
      "React.js",
      "NextAuth",
      "Razorpay",
      "Tailwind CSS",
    ],
    github: "https://github.com/harshnmhatre143/Supportify",
  },
  {
    title: "Linkzaar",
    subtitle: "Personal Link Management Application",
    category: "Next.js",
    status: "Completed",
    description:
      "A Linktree-style application that allows users to create and share personalized pages containing their important links.",
    highlight: "Dynamic profiles + shareable link pages",
    architecture: [
      "Implemented dynamic Next.js routes for personal link pages.",
      "Used MongoDB for profile and link data persistence.",
      "Created responsive interfaces for managing and displaying links.",
    ],
    tech: [
      "Next.js",
      "React.js",
      "MongoDB",
      "REST API",
    ],
    github: "https://github.com/harshnmhatre143/Linkzaar",
  },
  {
    title: "ChhotaURL",
    subtitle: "URL Shortening Application",
    category: "Other",
    status: "Completed",
    description:
      "A web application focused on shortening long URLs into compact links that are easier to share and manage.",
    highlight: "URL shortening + simplified link sharing",
    architecture: [
      "Built as a web development project.",
      "Focused on simplifying long URLs into shorter shareable links.",
    ],
    tech: [],
    github: "https://github.com/harshnmhatre143/ChhotaURL",
  },
  {
    title: "PassOp",
    subtitle: "Password Manager Application",
    category: "Other",
    status: "Completed",
    description:
      "A password management application developed to organize and manage saved website credentials through a simple user interface.",
    highlight: "Credential organization + password management",
    architecture: [
      "Developed a user interface for managing saved credentials.",
      "Focused on organizing website names, usernames, and passwords.",
    ],
    tech: [],
  },
  {
    title: "Todo List",
    subtitle: "Task Management Application",
    category: "Other",
    status: "Completed",
    description:
      "A simple task management application for organizing everyday tasks and keeping track of work through a clean interface.",
    highlight: "Task organization + productivity",
    architecture: [
      "Built an interactive task management interface.",
      "Implemented basic task creation and management functionality.",
    ],
    tech: [],
  },
];

const filters: ProjectFilter[] = [
  "All",
  "MERN",
  "Next.js",
  "Other",
];

export default function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilter>("All");

  const [selectedProject, setSelectedProject] =
    useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto w-full max-w-6xl bg-transparent px-4 pb-16 pt-10 sm:px-6 sm:pb-28 sm:pt-12"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="glass-card mb-8 flex flex-col gap-5 rounded-2xl p-5 sm:mb-14 sm:gap-6 sm:p-8 md:flex-row md:items-end md:justify-between"
      >
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
            Selected Work
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Featured Projects
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            A collection of web applications and software projects
            built while exploring full-stack development and
            backend engineering.
          </p>
        </div>

        {/* Project Filters */}
        <div className="w-full min-w-0 md:w-auto">
          <div
            role="tablist"
            aria-label="Filter projects by stack"
            className="scrollbar-hide flex w-full max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto overscroll-x-contain rounded-xl border border-white/10 bg-white/[0.05] p-1.5 md:w-fit md:rounded-full"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-10 shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition ${
                    isActive
                      ? "bg-white text-black"
                      : "text-zinc-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{
                duration: 0.3,
                delay: index * 0.04,
              }}
              className="glass-card group flex min-w-0 flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10 sm:p-7"
            >
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-indigo-400/20 bg-indigo-500/15 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-indigo-200">
                        {project.category}
                      </span>

                      {project.status === "In Progress" && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/20 bg-amber-500/10 px-2 py-1 text-[10px] font-medium text-amber-200">
                          <Clock3 className="h-3 w-3" />
                          In Progress
                        </span>
                      )}
                    </div>

                    <h3 className="break-words text-xl font-semibold text-white transition group-hover:text-indigo-300 sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-1 text-sm text-zinc-300">
                      {project.subtitle}
                    </p>
                  </div>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="shrink-0 rounded-full bg-white/[0.06] p-2.5 text-zinc-200 transition hover:bg-white/[0.14] hover:text-white"
                    >
                      <GithubIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-200">
                  {project.description}
                </p>

                <p className="mt-4 font-mono text-xs leading-relaxed text-indigo-300/90">
                  {project.highlight}
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
                {project.tech.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-[11px] font-medium text-zinc-100"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-zinc-200 transition hover:text-white"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    Details
                  </button>

                  <div className="flex flex-wrap items-center gap-4">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 items-center gap-1 text-xs font-medium text-white transition hover:text-indigo-200"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 items-center gap-1 text-xs font-medium text-indigo-300 transition hover:text-indigo-200"
                      >
                        Repository
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
              className="glass-card max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl p-5 text-zinc-100 shadow-2xl sm:rounded-3xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                    {selectedProject.category} Architecture
                  </span>

                  <h3
                    id="project-modal-title"
                    className="mt-1 break-words text-2xl font-bold text-white"
                  >
                    {selectedProject.title}
                  </h3>

                  <p className="mt-1 text-sm text-zinc-300">
                    {selectedProject.subtitle}
                  </p>

                  {selectedProject.status === "In Progress" && (
                    <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-amber-400/20 bg-amber-500/10 px-2 py-1 text-[10px] font-medium text-amber-200">
                      <Clock3 className="h-3 w-3" />
                      In Progress
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  autoFocus
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="shrink-0 rounded-full bg-white/10 p-2.5 text-zinc-200 transition hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-200">
                {selectedProject.description}
              </p>

              <h4 className="mb-3 mt-6 text-sm font-semibold text-white">
                Implementation Details
              </h4>

              <ul className="space-y-3 text-sm text-zinc-200">
                {selectedProject.architecture.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              {selectedProject.tech.length > 0 && (
                <div className="mt-6 border-t border-white/10 pt-5">
                  <h4 className="mb-3 text-sm font-semibold text-white">
                    Technologies
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-[11px] text-zinc-100"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-col items-stretch gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-indigo-500 px-4 py-2.5 text-xs font-medium text-white transition hover:bg-indigo-400"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-medium text-black transition hover:bg-zinc-200"
                  >
                    Open GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
