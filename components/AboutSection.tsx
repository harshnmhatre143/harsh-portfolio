
"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Award,
  GraduationCap,
  Briefcase,
  FileDown,
  Copy,
  Check,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

const EMAIL = "harshnmhatre143@gmail.com";

type SkillGroupKey =
  | "All"
  | "Frontend"
  | "Backend"
  | "Database"
  | "Tools";

const skillGroups: {
  category: string;
  group: Exclude<SkillGroupKey, "All">;
  items: string[];
}[] = [
  {
    category: "Languages & Frontend",
    group: "Frontend",
    items: [
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "React.js",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "Responsive Design",
    ],
  },
  {
    category: "Backend Development",
    group: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST API Development",
      "JWT Authentication",
      "NextAuth",
      "Middleware",
    ],
  },
  {
    category: "Databases & ORM",
    group: "Database",
    items: [
      "MongoDB",
      "Mongoose",
      "PostgreSQL",
      "SQL",
      "Prisma ORM",
    ],
  },
  {
    category: "APIs & Integrations",
    group: "Backend",
    items: [
      "Razorpay",
      "Cloudinary",
      "Groq API",
      "Multer",
      "Nodemailer",
    ],
  },
  {
    category: "Developer Tools & Deployment",
    group: "Tools",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Swagger / OpenAPI",
      "VS Code",
      "Vite",
      "npm",
      "Vercel",
      "Render",
      "MongoDB Atlas",
    ],
  },
];

const skillFilters: SkillGroupKey[] = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Tools",
];

const certifications = [
  {
    title: "Software Development Job Simulation",
    issuer: "Datacom (via Forage)",
    date: "Dec 2026",
  },
  {
    title: "CS302: Software Engineering (58 hours)",
    issuer: "Saylor University",
    date: "Dec 2026",
  },
  {
    title: "Web Development Professional Certificate",
    issuer: "Unified Mentor",
    date: "Nov 2026",
  },
  {
    title: "Claude Code 101 & AI for All (GenAI Practice)",
    issuer: "Claude Academy / NVIDIA",
    date: "Dec 2026",
  },
];

export default function AboutSection() {
  const [copied, setCopied] = useState(false);
  const [skillFilter, setSkillFilter] =
    useState<SkillGroupKey>("All");

  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentNote, setSentNote] = useState(false);

  const visibleSkills =
    skillFilter === "All"
      ? skillGroups
      : skillGroups.filter((group) => group.group === skillFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleInquirySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName || "Recruiter"}`
    );

    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\n${message}`
    );

    window.location.href =
      `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    setSentNote(true);
    window.setTimeout(() => setSentNote(false), 3500);
  };

  return (
    <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24 space-y-14 sm:space-y-20 bg-transparent overflow-hidden">

      {/* Skills */}
      <section
        id="skills"
        className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 min-w-0"
      >
        <div className="mb-7 sm:mb-8 flex flex-col gap-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#60A5FA] font-semibold">
              Tech Stack
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
              Skills &amp; Tools
            </h2>
            <p className="mt-3 text-sm text-zinc-300 max-w-lg leading-relaxed">
              Technologies and tools I have worked with while building
              full-stack applications and exploring software development.
            </p>
          </div>

          <div className="w-full min-w-0">
            <div
              role="tablist"
              aria-label="Filter skills"
              className="flex flex-nowrap items-center gap-2 w-full max-w-full overflow-x-auto overscroll-x-contain p-1.5 rounded-xl bg-white/[0.05] border border-white/10 scrollbar-hide sm:w-fit sm:rounded-full sm:overflow-visible"
            >
              {skillFilters.map((filter) => {
                const active = skillFilter === filter;

                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSkillFilter(filter)}
                    className={`shrink-0 whitespace-nowrap min-h-10 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition ${
                      active
                        ? "bg-[#60A5FA] text-[#09090b] shadow-[0_0_18px_rgba(96,165,250,0.2)]"
                        : "text-zinc-300 hover:text-[#BFDBFE] hover:bg-[#60A5FA]/10"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[10px] text-zinc-500 sm:hidden">
              Swipe to see all categories
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
          {visibleSkills.map((group) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 min-w-0 border border-white/[0.06] hover:border-[#60A5FA]/30 hover:bg-[#60A5FA]/[0.025] transition duration-300"
            >
              <h3 className="text-sm font-semibold text-white mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="max-w-full text-xs px-3 py-2 rounded-lg bg-white/[0.05] text-zinc-100 border border-white/10 hover:border-[#60A5FA]/40 hover:text-[#BFDBFE] hover:bg-[#60A5FA]/[0.06] transition duration-200 break-words"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Technical Training */}
      <section id="experience" className="space-y-6 sm:space-y-8">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#60A5FA] font-semibold">
            Professional Journey
          </p>
          <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
            Technical Training
          </h2>
          <p className="mt-3 text-sm text-zinc-300 max-w-xl">
            Hands-on technical training in computer hardware, networking,
            and troubleshooting.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 max-w-2xl">
          <article className="glass-card rounded-2xl p-5 sm:p-7 min-w-0 border border-white/[0.06] hover:border-[#60A5FA]/30 transition duration-300">
            <div className="p-2.5 rounded-xl bg-[#60A5FA]/10 border border-[#60A5FA]/20 w-fit">
              <Briefcase className="w-5 h-5 text-[#60A5FA]" />
            </div>

            <h3 className="mt-5 text-xl font-semibold text-white">
              Quasco Consultancy India Pvt. Ltd.
            </h3>

            <p className="text-sm text-[#93C5FD] mt-1">
              Computer Hardware, Networking &amp; Troubleshooting
            </p>

            <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
              Completed six weeks of technical training focused on
              computer hardware, networking fundamentals, and
              system troubleshooting.
            </p>

            <div className="mt-5 pt-4 border-t border-white/10">
              <span className="text-xs text-zinc-400">
                Training Duration
              </span>
              <p className="text-sm font-medium text-white mt-1">
                6 Weeks
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Education */}
      <section
        id="journey"
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10"
      >
        <div className="space-y-5 sm:space-y-6 min-w-0">
          <div className="flex items-center gap-2 text-white">
            <GraduationCap className="w-5 h-5 text-[#60A5FA] shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold">
              Education
            </h2>
          </div>

          <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5 border border-white/[0.06] hover:border-[#60A5FA]/25 transition duration-300">
            <div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-2">
                <h3 className="font-semibold text-white">
                  B.E., Computer Engineering
                </h3>
                <span className="text-xs text-[#93C5FD] font-mono shrink-0">
                  2024 – 2027
                </span>
              </div>
              <p className="text-sm text-zinc-300 mt-1 leading-relaxed">
                Chhatrapati Shivaji Maharaj Institute of Technology (CSMIT)
              </p>
            </div>

            <div className="pt-4 border-t border-white/10">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-2">
                <h3 className="font-semibold text-white">
                  Diploma, Computer Engineering
                </h3>
                <span className="text-xs text-[#93C5FD] font-mono shrink-0">
                  2022 – 2024
                </span>
              </div>
              <p className="text-sm text-zinc-300 mt-1 leading-relaxed">
                Pillai HOC College of Information Technology
              </p>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="space-y-5 sm:space-y-6 min-w-0">
          <div className="flex items-center gap-2 text-white">
            <Award className="w-5 h-5 text-[#60A5FA] shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold">
              Certifications
            </h2>
          </div>

          <div className="glass-card rounded-2xl p-5 sm:p-6 divide-y divide-white/10 border border-white/[0.06] hover:border-[#60A5FA]/25 transition duration-300">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="py-4 first:pt-0 last:pb-0"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-3">
                  <h3 className="text-sm font-semibold text-white leading-relaxed min-w-0">
                    {cert.title}
                  </h3>
                  <span className="text-xs text-[#93C5FD] font-mono shrink-0">
                    {cert.date}
                  </span>
                </div>
                <p className="text-xs text-zinc-300 mt-1">
                  {cert.issuer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <footer
        id="contact"
        className="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 text-center min-w-0 border border-[#60A5FA]/15"
      >
        <p className="text-xs uppercase tracking-widest text-[#60A5FA] font-semibold">
          Get in Touch
        </p>

        <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
          Open for Software Engineering Internships
        </h2>

        <p className="mt-3 text-sm text-zinc-300 max-w-lg mx-auto leading-relaxed">
          Feel free to reach out for internship opportunities,
          collaborations, or just to talk web development.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 text-sm">
          <a
            href="/Harsh_Mhatre_Resume.pdf"
            download="Harsh_Mhatre_Resume.pdf"
            className="w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#60A5FA] text-[#09090b] font-semibold hover:bg-[#93C5FD] hover:shadow-[0_0_24px_rgba(96,165,250,0.2)] transition duration-300"
          >
            <FileDown className="w-4 h-4 shrink-0" />
            Download Resume
          </a>

          <a
            href={`mailto:${EMAIL}`}
            className="w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-black font-medium hover:bg-[#BFDBFE] transition duration-300"
          >
            <Mail className="w-4 h-4 shrink-0" />
            Email Me
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white/[0.06] text-white border border-white/15 hover:border-[#60A5FA]/50 hover:bg-[#60A5FA]/10 hover:text-[#BFDBFE] transition duration-300"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-300" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Email
              </>
            )}
          </button>

          <a
            href="tel:+917304055603"
            className="w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/[0.06] text-white border border-white/15 hover:border-[#60A5FA]/50 hover:bg-[#60A5FA]/10 hover:text-[#BFDBFE] transition duration-300"
          >
            <Phone className="w-4 h-4 shrink-0" />
            Call Me
          </a>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleInquirySubmit}
          className="mt-8 max-w-xl mx-auto text-left space-y-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Your name"
              className="w-full min-w-0 rounded-xl bg-white/[0.05] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-400 focus:outline-none focus:border-[#60A5FA] focus:ring-1 focus:ring-[#60A5FA]/30 transition"
            />

            <input
              type="email"
              required
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="Your email"
              className="w-full min-w-0 rounded-xl bg-white/[0.05] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-400 focus:outline-none focus:border-[#60A5FA] focus:ring-1 focus:ring-[#60A5FA]/30 transition"
            />
          </div>

          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Role details, project collaboration, or quick note..."
            className="w-full min-w-0 resize-y rounded-xl bg-white/[0.05] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-400 focus:outline-none focus:border-[#60A5FA] focus:ring-1 focus:ring-[#60A5FA]/30 transition"
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <button
              type="submit"
              className="w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#60A5FA] text-[#09090b] text-sm font-semibold hover:bg-[#93C5FD] hover:shadow-[0_0_20px_rgba(96,165,250,0.2)] transition duration-300"
            >
              <Send className="w-4 h-4" />
              Send via Mail App
            </button>

            {sentNote && (
              <span className="text-xs text-emerald-300">
                Draft opened in your mail client.
              </span>
            )}
          </div>
        </form>

        {/* Social Links */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-4 text-xs text-zinc-300">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#60A5FA]" />
            Navi Mumbai, India
          </span>

          <a
            href="https://github.com/harshnmhatre143"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#60A5FA] transition duration-200"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/harsh-mhatre-684812283/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#60A5FA] transition duration-200"
          >
            <LinkedinIcon className="w-3.5 h-3.5" />
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}
