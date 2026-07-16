import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  Menu,
  Plus,
  Send,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { SiReact, SiTypescript, SiJavascript, SiTailwindcss, SiNextdotjs, SiHtml5, SiCss3, SiGit, SiVite, SiGithub } from "react-icons/si";

import { AIAssistant } from "@/components/AIAssistant";
import sachinAsset from "@/assets/sachin-profile.png.asset.json";
import localFinderAsset from "@/assets/local-finder.jpg.asset.json";
import grandeurAsset from "@/assets/grandeur-hotel.jpg.asset.json";
import aegisAsset from "@/assets/aegisguard.jpg.asset.json";

export const Route = createFileRoute("/")({
  component: PortfolioPage,
});

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const SKILLS = [
  {
    group: "Languages",
    items: [
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", Icon: SiCss3, color: "#1572B6" },
    ],
  },
  {
    group: "Frameworks",
    items: [
      { name: "React.js", Icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    group: "Tooling",
    items: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "#111827" },
      { name: "Vite", Icon: SiVite, color: "#646CFF" },
    ],
  },
];

const CERTIFICATIONS = [
  { title: "Frontend Development Fundamentals", issuer: "Self-directed learning", year: "2025" },
  { title: "React & Modern JavaScript", issuer: "Applied at AFLIX Infotech", year: "2025" },
  { title: "BCA — First Division (72.61%)", issuer: "Dr. Bhimrao Ambedkar University", year: "2024" },
  { title: "Agile & Team Collaboration", issuer: "Internship program", year: "2025" },
];

type Project = {
  id: string;
  title: string;
  tag: string;
  description: string;
  image: string;
  live: string;
  stack: string[];
};

const INITIAL_PROJECTS: Project[] = [
  {
    id: "aegis",
    title: "AegisGuard AI",
    tag: "AI Safety Protocol",
    description:
      "An AI protocol ecosystem fusing voice-stress detection, biometric sync, geofenced heatmaps and an always-on Guardian Circle into one relentless safety platform.",
    image: aegisAsset.url,
    live: "https://tourmaline-llama-ec614bs.netlify.app/",
    stack: ["React", "TypeScript", "Tailwind", "AI"],
  },
  {
    id: "local-finder",
    title: "Local Finder",
    tag: "Hyperlocal Discovery",
    description:
      "A location-based discovery platform that helps users find every shop, service and business near them — supporting neighborhoods with a clean, gradient-driven UI.",
    image: localFinderAsset.url,
    live: "https://localfindernew.netlify.app/",
    stack: ["React", "Tailwind", "REST APIs"],
  },
  {
    id: "grandeur",
    title: "Grandeur Hotel",
    tag: "Hotel Management",
    description:
      "A hotel management & booking experience where timeless elegance meets modern luxury — full booking flow, room browsing, contact and admin surfaces.",
    image: grandeurAsset.url,
    live: "https://medicore-two-navy.vercel.app/",
    stack: ["React", "TypeScript", "Tailwind"],
  },
];

type Review = { id: string; name: string; role: string; text: string; rating: number };

const INITIAL_REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Tech Lead, AFLIX Infotech",
    role: "Direct Mentor",
    text: "Sachin brought sharp attention to detail and picked up our React codebase quickly. Reliable in sprints, clean code, great teammate.",
    rating: 5,
  },
  {
    id: "r2",
    name: "Senior Developer",
    role: "Peer Review",
    text: "His UI work is consistently pixel-precise. He asks the right questions in code review and ships production-ready components.",
    rating: 5,
  },
];

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function PortfolioPage() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-primary/15">
      <Navbar scrolled={scrolled} active={active} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
}

/* ---------------- Navbar ---------------- */
function Navbar({
  scrolled,
  active,
  menuOpen,
  setMenuOpen,
}: {
  scrolled: boolean;
  active: string;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}) {
  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-[0_10px_30px_-20px_oklch(0.24_0.06_260/0.25)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-18 py-4 flex items-center justify-between">
        <button
          onClick={() => scrollTo("home")}
          className="flex items-center gap-2.5 group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-serif text-lg font-semibold shadow-[0_8px_20px_-8px_oklch(0.24_0.06_260/0.5)] group-hover:scale-105 transition-transform">
            SM
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="text-sm font-semibold tracking-tight">Sachin Mathur</div>
            <div className="text-[10.5px] text-muted-foreground tracking-[0.18em] uppercase">Frontend Engineer</div>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => scrollTo(n.id)}
              className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                active === n.id ? "text-primary" : "text-foreground/70 hover:text-primary"
              }`}
            >
              {n.label}
              {active === n.id && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 rounded-full bg-accent"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollTo("contact")}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-opacity shadow-[0_10px_25px_-10px_oklch(0.24_0.06_260/0.6)]"
          >
            Hire me <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card"
            aria-label="Menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <div className="px-6 py-3 flex flex-col">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => {
                  scrollTo(n.id);
                  setMenuOpen(false);
                }}
                className={`text-left py-2.5 text-sm font-medium ${
                  active === n.id ? "text-primary" : "text-foreground/80"
                }`}
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section
      id="home"
      className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden"
      style={{ backgroundImage: "var(--gradient-hero)" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 backdrop-blur px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for opportunities
          </div>

          <h1 className="mt-6 font-serif text-[2.7rem] sm:text-6xl lg:text-[4.4rem] leading-[1.02] tracking-tight text-primary">
            Building refined
            <br />
            frontend systems,
            <br />
            <span className="italic text-foreground/90">
              engineered with{" "}
              <span className="relative inline-block">
                <span className="relative z-10">precision.</span>
                <span className="absolute inset-x-0 bottom-1.5 h-3 bg-accent/50 -z-0 rounded-sm" />
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground">
            I'm <span className="font-semibold text-foreground">Sachin Mathur</span> — a
            Software / Frontend Engineer crafting product-grade UI with React, TypeScript
            and Tailwind. BCA graduate (First Division), ex-intern at AFLIX Infotech.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => scrollTo("projects")}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_20px_40px_-15px_oklch(0.24_0.06_260/0.55)] hover:shadow-[0_25px_50px_-15px_oklch(0.24_0.06_260/0.7)] transition-all hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="/Sachin-Mathur-Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground hover:border-primary/40 hover:bg-card transition-all"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Connect</span>
            <div className="h-px flex-1 max-w-16 bg-border" />
            <a
              href="https://github.com/SachinMathur63"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card hover:border-primary/40 hover:-translate-y-0.5 transition-all"
              aria-label="GitHub"
            >
              <FaGithub className="h-4.5 w-4.5 text-[#111827]" />
            </a>
            <a
              href="https://www.linkedin.com/in/sachin-mathur/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card hover:border-primary/40 hover:-translate-y-0.5 transition-all"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="h-4.5 w-4.5 text-[#0A66C2]" />
            </a>
            <a
              href="mailto:sachinmathur.dev@gmail.com"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card hover:border-primary/40 hover:-translate-y-0.5 transition-all"
              aria-label="Email"
            >
              <Mail className="h-4.5 w-4.5 text-primary" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[
              { k: "3+", v: "Live Projects" },
              { k: "72.61%", v: "BCA First Div." },
              { k: "1+ yr", v: "Industry Exp." },
            ].map((s) => (
              <div key={s.v}>
                <div className="font-serif text-2xl font-semibold text-primary">{s.k}</div>
                <div className="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto lg:mx-0 w-full max-w-md"
        >
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-accent/30 via-primary/10 to-transparent blur-2xl" />
          <div className="relative rounded-[2rem] overflow-hidden border border-border bg-card shadow-[0_50px_80px_-30px_oklch(0.24_0.06_260/0.45)]">
            <img
              src={sachinAsset.url}
              alt="Sachin Mathur — Frontend Engineer"
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/95 via-primary/60 to-transparent p-5 pt-16">
              <div className="text-primary-foreground">
                <div className="text-[10.5px] uppercase tracking-[0.22em] opacity-75">Now working with</div>
                <div className="font-serif text-lg mt-0.5">React · TypeScript · Tailwind</div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute -left-4 sm:-left-8 top-8 rounded-2xl bg-card border border-border shadow-[0_20px_40px_-20px_oklch(0.24_0.06_260/0.4)] px-4 py-3 backdrop-blur"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/25 ring-1 ring-accent/40">
                <Sparkles className="h-4 w-4 text-accent-foreground" />
              </div>
              <div>
                <div className="text-[10.5px] uppercase tracking-widest text-muted-foreground">Focus</div>
                <div className="text-sm font-semibold">Frontend Engineering</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="absolute -right-2 sm:-right-6 bottom-16 rounded-2xl bg-card border border-border shadow-[0_20px_40px_-20px_oklch(0.24_0.06_260/0.4)] px-4 py-3"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-4 w-4" />
              </div>
              <div>
                <div className="text-[10.5px] uppercase tracking-widest text-muted-foreground">Status</div>
                <div className="text-sm font-semibold">Open to hire</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
function About() {
  return (
    <section id="about" className="py-24 md:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader eyebrow="About" title="Ambitious engineer, corporate polish." />

        <div className="mt-14 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/10 via-accent/15 to-transparent blur-xl" />
            <div className="relative rounded-3xl overflow-hidden border border-border shadow-[0_40px_70px_-30px_oklch(0.24_0.06_260/0.35)]">
              <img src={sachinAsset.url} alt="Sachin Mathur portrait" className="w-full h-auto object-cover" />
            </div>
          </div>

          <div>
            <p className="text-lg leading-relaxed text-foreground/85">
              I'm a <span className="font-semibold">BCA graduate</span> from{" "}
              <span className="font-semibold">Dr. Bhimrao Ambedkar University</span>, finishing with a
              First Division and a <span className="font-semibold">72.61% aggregate</span>. I
              specialize in building <span className="font-semibold">clean, accessible, high-fidelity frontend</span>{" "}
              experiences — the kind that hold up under a strict design review and a strict code review.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              At AFLIX Infotech, I shipped features across a real product, worked inside agile
              cycles, and reviewed code with senior engineers — the exact rhythm modern
              product teams need.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Pill icon={<GraduationCap className="h-3.5 w-3.5" />} text="BCA · First Division · 72.61%" />
              <Pill icon={<Briefcase className="h-3.5 w-3.5" />} text="Ex-Intern @ AFLIX Infotech" />
              <Pill icon={<Award className="h-3.5 w-3.5" />} text="React · TypeScript · Tailwind" />
            </div>

            <div className="mt-10 space-y-7">
              {SKILLS.map((g) => (
                <div key={g.group}>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-semibold mb-3">
                    {g.group}
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {g.items.map(({ name, Icon, color }) => (
                      <div
                        key={name}
                        className="group flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium hover:border-primary/30 hover:-translate-y-0.5 transition-all shadow-[0_4px_12px_-6px_oklch(0.24_0.06_260/0.15)]"
                      >
                        <Icon className="h-4 w-4" style={{ color }} />
                        {name}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pill({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground/80 shadow-sm">
      <span className="text-primary">{icon}</span>
      {text}
    </span>
  );
}

/* ---------------- Experience ---------------- */
function Experience() {
  const bullets = [
    "Collaborated with cross-functional teams (design, backend, QA) inside agile sprints.",
    "Shipped React + Tailwind frontend features into a live product codebase.",
    "Participated in code reviews and sprint planning with senior engineers.",
    "Refined responsive layouts, componentized UI patterns, and improved accessibility.",
  ];
  return (
    <section id="experience" className="py-24 md:py-32 bg-secondary/50 border-y border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader eyebrow="Experience" title="Where I've shipped real work." />

        <div className="mt-14 relative">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-border" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative md:grid md:grid-cols-2 md:gap-12"
          >
            <div className="md:text-right md:pr-12">
              <div className="hidden md:block">
                <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Most Recent</div>
                <div className="mt-1 font-serif text-2xl text-primary">AFLIX Infotech</div>
                <div className="text-sm text-muted-foreground mt-1">Software Developer Intern</div>
              </div>
            </div>

            <div className="relative pl-12 md:pl-12">
              <div className="absolute left-2.5 md:-left-2 top-2 h-4 w-4 rounded-full bg-accent ring-4 ring-background shadow-[0_0_0_1px_oklch(0.78_0.14_82)]" />

              <div className="md:hidden mb-4">
                <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Most Recent</div>
                <div className="mt-1 font-serif text-2xl text-primary">AFLIX Infotech</div>
                <div className="text-sm text-muted-foreground mt-1">Software Developer Intern</div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 md:p-7 shadow-[0_30px_60px_-30px_oklch(0.24_0.06_260/0.25)]">
                <div className="flex items-center gap-2 text-xs font-medium text-primary">
                  <Briefcase className="h-3.5 w-3.5" />
                  Frontend · Agile Team
                </div>
                <h3 className="mt-3 font-serif text-xl text-foreground">
                  Building product-grade UI on a real codebase.
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {bullets.map((b) => (
                    <li key={b} className="flex gap-2.5 text-sm text-foreground/80 leading-relaxed">
                      <span className="mt-1.5 flex h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["React", "TypeScript", "Tailwind", "Git", "Agile"].map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-secondary px-2.5 py-1 text-[11px] font-medium text-foreground/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Projects ---------------- */
function Projects() {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeader eyebrow="Featured Projects" title="Shipped, live, and click-through." />
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setShowProjectForm(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/5 px-4 py-2 text-xs font-semibold text-primary hover:bg-primary/10 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Project
            </button>
            <button
              onClick={() => setShowReviewForm(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-semibold text-accent-foreground hover:bg-accent/20 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Client Review
            </button>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        <div className="mt-24">
          <SectionHeader eyebrow="Client Reviews" title="Trusted feedback from teammates." small />
          <div className="mt-10 grid md:grid-cols-2 gap-5">
            {reviews.map((r) => (
              <div key={r.id} className="rounded-2xl border border-border bg-card p-6 shadow-[0_20px_40px_-25px_oklch(0.24_0.06_260/0.25)]">
                <div className="flex gap-0.5 text-accent">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/85">"{r.text}"</p>
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="text-sm font-semibold">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showProjectForm && (
        <AddProjectModal
          onClose={() => setShowProjectForm(false)}
          onAdd={(p) => {
            setProjects((prev) => [p, ...prev]);
            toast.success("Project added to portfolio.");
            setShowProjectForm(false);
          }}
        />
      )}
      {showReviewForm && (
        <AddReviewModal
          onClose={() => setShowReviewForm(false)}
          onAdd={(r) => {
            setReviews((prev) => [r, ...prev]);
            toast.success("Review added.");
            setShowReviewForm(false);
          }}
        />
      )}
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-[0_20px_50px_-30px_oklch(0.24_0.06_260/0.3)] hover:shadow-[0_30px_70px_-25px_oklch(0.24_0.06_260/0.5)] hover:-translate-y-1 transition-all"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-background/90 backdrop-blur px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-primary border border-border">
            {project.tag}
          </span>
        </div>
        <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
          <ExternalLink className="h-4 w-4" />
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-serif text-xl text-primary">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <span key={s} className="rounded-md bg-secondary px-2 py-0.5 text-[10.5px] font-medium text-foreground/70">
              {s}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-primary">
          Visit live site
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </motion.a>
  );
}

function Modal({ children, onClose, title }: { children: React.ReactNode; onClose: () => void; title: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/40 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h3 className="font-serif text-lg text-primary">{title}</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </motion.div>
    </div>
  );
}

function AddProjectModal({ onClose, onAdd }: { onClose: () => void; onAdd: (p: Project) => void }) {
  const [f, setF] = useState({ title: "", tag: "", description: "", live: "", stack: "", image: "" });
  return (
    <Modal onClose={onClose} title="Add a new project">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!f.title.trim() || !f.description.trim()) {
            toast.error("Title and description are required.");
            return;
          }
          onAdd({
            id: crypto.randomUUID(),
            title: f.title.trim().slice(0, 60),
            tag: (f.tag || "Project").slice(0, 40),
            description: f.description.trim().slice(0, 300),
            live: f.live.trim() || "#",
            stack: f.stack.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 6),
            image: f.image.trim() || aegisAsset.url,
          });
        }}
        className="space-y-3"
      >
        <Field label="Title" value={f.title} onChange={(v) => setF({ ...f, title: v })} />
        <Field label="Tag (e.g. AI Safety)" value={f.tag} onChange={(v) => setF({ ...f, tag: v })} />
        <Field label="Description" value={f.description} onChange={(v) => setF({ ...f, description: v })} textarea />
        <Field label="Live URL" value={f.live} onChange={(v) => setF({ ...f, live: v })} />
        <Field label="Stack (comma separated)" value={f.stack} onChange={(v) => setF({ ...f, stack: v })} />
        <Field label="Image URL (optional)" value={f.image} onChange={(v) => setF({ ...f, image: v })} />
        <button
          type="submit"
          className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          Add project
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </Modal>
  );
}

function AddReviewModal({ onClose, onAdd }: { onClose: () => void; onAdd: (r: Review) => void }) {
  const [f, setF] = useState({ name: "", role: "", text: "", rating: 5 });
  return (
    <Modal onClose={onClose} title="Add a client review">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!f.name.trim() || !f.text.trim()) {
            toast.error("Name and review are required.");
            return;
          }
          onAdd({
            id: crypto.randomUUID(),
            name: f.name.trim().slice(0, 60),
            role: f.role.trim().slice(0, 60) || "Client",
            text: f.text.trim().slice(0, 320),
            rating: Math.min(5, Math.max(1, f.rating)),
          });
        }}
        className="space-y-3"
      >
        <Field label="Name" value={f.name} onChange={(v) => setF({ ...f, name: v })} />
        <Field label="Role" value={f.role} onChange={(v) => setF({ ...f, role: v })} />
        <Field label="Review" value={f.text} onChange={(v) => setF({ ...f, text: v })} textarea />
        <div>
          <label className="text-[11px] uppercase tracking-widest font-semibold text-muted-foreground">Rating</label>
          <div className="mt-1.5 flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                type="button"
                key={n}
                onClick={() => setF({ ...f, rating: n })}
                className={n <= f.rating ? "text-accent" : "text-border"}
              >
                <Star className={`h-6 w-6 ${n <= f.rating ? "fill-current" : ""}`} />
              </button>
            ))}
          </div>
        </div>
        <button
          type="submit"
          className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          Add review
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </Modal>
  );
}

function Field({
  label,
  value,
  onChange,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-widest font-semibold text-muted-foreground">{label}</span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/15"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/15"
        />
      )}
    </label>
  );
}

/* ---------------- Certifications ---------------- */
function Certifications() {
  return (
    <section id="certifications" className="py-24 md:py-32 bg-secondary/50 border-y border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader eyebrow="Certifications & Education" title="Credentials that back the craft." />
        <div className="mt-12 grid sm:grid-cols-2 gap-5">
          {CERTIFICATIONS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-border bg-card p-6 hover:border-primary/30 transition-colors shadow-[0_20px_40px_-25px_oklch(0.24_0.06_260/0.25)]"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Award className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="text-[10.5px] uppercase tracking-widest text-muted-foreground">{c.year}</div>
                  <div className="mt-0.5 font-serif text-lg text-primary">{c.title}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{c.issuer}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function Contact() {
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" });
  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (f.name && f.name.trim().length < 2) e.name = "Name is too short.";
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email.";
    if (f.message && f.message.trim().length < 10) e.message = "Message is too short.";
    return e;
  }, [f]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim() || !f.email.trim() || !f.subject.trim() || !f.message.trim()) {
      toast.error("Please fill in every field.");
      return;
    }
    if (Object.keys(errors).length > 0) {
      toast.error("Fix the highlighted fields.");
      return;
    }
    const subject = encodeURIComponent(f.subject.slice(0, 120));
    const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`);
    window.location.href = `mailto:sachinmathur.dev@gmail.com?subject=${subject}&body=${body}`;
    toast.success("Opening your email client…");
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader eyebrow="Contact" title="Let's build something worth shipping." />

        <div className="mt-14 grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14">
          <form
            onSubmit={submit}
            className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-[0_30px_60px_-30px_oklch(0.24_0.06_260/0.3)]"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <ContactField label="Your Name" value={f.name} onChange={(v) => setF({ ...f, name: v })} error={errors.name} />
              <ContactField label="Email Address" value={f.email} onChange={(v) => setF({ ...f, email: v })} error={errors.email} type="email" />
            </div>
            <div className="mt-4">
              <ContactField label="Subject" value={f.subject} onChange={(v) => setF({ ...f, subject: v })} />
            </div>
            <div className="mt-4">
              <ContactField label="Message" value={f.message} onChange={(v) => setF({ ...f, message: v })} error={errors.message} textarea />
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_20px_40px_-15px_oklch(0.24_0.06_260/0.6)] hover:-translate-y-0.5 transition-all"
            >
              Send message
              <Send className="h-4 w-4" />
            </button>
          </form>

          <div className="space-y-4">
            <ContactLink
              href="https://github.com/SachinMathur63"
              icon={<FaGithub className="h-6 w-6 text-[#111827]" />}
              title="GitHub"
              value="@SachinMathur63"
            />
            <ContactLink
              href="https://www.linkedin.com/in/sachin-mathur/"
              icon={<FaLinkedin className="h-6 w-6 text-[#0A66C2]" />}
              title="LinkedIn"
              value="Connect professionally"
            />
            <ContactLink
              href="https://wa.me/919999999999"
              icon={<FaWhatsapp className="h-6 w-6 text-[#25D366]" />}
              title="WhatsApp"
              value="Chat directly"
            />
            <ContactLink
              href="mailto:sachinmathur.dev@gmail.com"
              icon={<Mail className="h-6 w-6 text-primary" />}
              title="Email"
              value="sachinmathur.dev@gmail.com"
              internal
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactField({
  label,
  value,
  onChange,
  error,
  textarea,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  textarea?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-widest font-semibold text-muted-foreground">{label}</span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={5}
          maxLength={1000}
          className={`mt-1.5 w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/15 ${
            error ? "border-destructive/60" : "border-border focus:border-primary/40"
          }`}
        />
      ) : (
        <input
          type={type}
          value={value}
          maxLength={type === "email" ? 255 : 120}
          onChange={(e) => onChange(e.target.value)}
          className={`mt-1.5 w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/15 ${
            error ? "border-destructive/60" : "border-border focus:border-primary/40"
          }`}
        />
      )}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

function ContactLink({
  href,
  icon,
  title,
  value,
  internal,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  value: string;
  internal?: boolean;
}) {
  return (
    <a
      href={href}
      {...(!internal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 hover:border-primary/30 hover:-translate-y-0.5 transition-all shadow-[0_10px_30px_-20px_oklch(0.24_0.06_260/0.25)]"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[10.5px] uppercase tracking-widest text-muted-foreground">{title}</div>
        <div className="text-sm font-semibold text-foreground truncate">{value}</div>
      </div>
      <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
    </a>
  );
}

/* ---------------- Footer & Section Header ---------------- */
function Footer() {
  return (
    <footer className="border-t border-border py-10 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground font-serif font-semibold">
            SM
          </div>
          <div className="text-sm">
            <div className="font-semibold">Sachin Mathur</div>
            <div className="text-primary-foreground/60 text-xs">Frontend / Software Engineer</div>
          </div>
        </div>
        <div className="text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} Sachin Mathur. Crafted with precision.
        </div>
      </div>
    </footer>
  );
}

function SectionHeader({ eyebrow, title, small }: { eyebrow: string; title: string; small?: boolean }) {
  return (
    <div>
      <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
        <span className="h-px w-6 bg-accent" />
        {eyebrow}
      </div>
      <h2
        className={`mt-3 font-serif tracking-tight text-primary ${
          small ? "text-2xl md:text-3xl" : "text-3xl md:text-5xl"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
