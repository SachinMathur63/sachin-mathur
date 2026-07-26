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
  Send,
  Sparkles,
  X,
  ClipboardList,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiPython,
  SiPhp,
  SiMysql,
  SiGithub,
  SiC,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

import { AIAssistant } from "@/components/AIAssistant";
import { CursorGlow } from "@/components/CursorGlow";
import { FabMenu } from "@/components/FabMenu";
import { TypingText } from "@/components/TypingText";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ProjectIllustration } from "@/components/ProjectIllustration";
import { useProfileImage, logEvent } from "@/hooks/use-profile-image";
import { useLiveTable } from "@/hooks/use-live-data";
import sachinAsset from "@/assets/sachin-profile.png.asset.json";
import localFinderAsset from "@/assets/local-finder.jpg.asset.json";
import grandeurAsset from "@/assets/grandeur-hotel.jpg.asset.json";
import aegisAsset from "@/assets/aegisguard.jpg.asset.json";
import medicoreAsset from "@/assets/medicore.jpg.asset.json";

export const Route = createFileRoute("/")({
  component: PortfolioPage,
});

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "reviews", label: "Reviews" },
  { id: "certifications", label: "Certs" },
  { id: "contact", label: "Contact" },
];

const SOCIAL = {
  github: "https://github.com/SachinMathur63",
  linkedin: "https://www.linkedin.com/in/sachin-mathur-ab6626271",
  email: "mathursachin241@gmail.com",
  whatsapp: "https://wa.me/919528282705",
  phone: "+91 95282 82705",
};

const SKILL_GROUPS = [
  {
    group: "Languages",
    items: [
      { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", Icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "PHP", Icon: SiPhp, color: "#777BB4" },
      { name: "Java", Icon: FaJava, color: "#E76F00" },
      { name: "C", Icon: SiC, color: "#00599C" },
    ],
  },
  {
    group: "Databases",
    items: [
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
      { name: "DBMS", Icon: SiMysql, color: "#0F766E" },
    ],
  },
  {
    group: "Frameworks & Styling",
    items: [
      { name: "React.js", Icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    group: "Tools",
    items: [
      { name: "GitHub", Icon: SiGithub, color: "#111827" },
      { name: "MS Office", Icon: ClipboardList as any, color: "#D83B01" },
    ],
  },
];

const CONCEPTS = ["Responsive Design", "UI Layout", "Forms & Validation", "Accessibility", "Component Architecture"];

const CERTIFICATIONS = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle University",
    date: "Aug 25, 2025",
  },
  { title: "HTML5 — The Language", issuer: "Wingspan", date: "July 14, 2025" },
  {
    title: "Entrepreneurship & Innovation: Web Development Simulation",
    issuer: "Forage",
    date: "July 9, 2025",
  },
  { title: "GenAI Powered Data Analytics Simulation", issuer: "Forage", date: "July 8, 2025" },
  { title: "Technology Job Simulation", issuer: "Deloitte · Forage", date: "July 7, 2025" },
  { title: "Cyber Security Job Simulation", issuer: "Deloitte · Forage", date: "July 7, 2025" },
  { title: "Data Analytics & Forensic Technology Simulation", issuer: "Forage", date: "July 5, 2025" },
];

type Project = {
  id: string;
  title: string;
  tag: string;
  description: string;
  image?: string;
  illustration?: "auth" | "calculator" | "attendance" | "portfolio" | "generic";
  live?: string;
  stack: string[];
  featured?: boolean;
};

const INITIAL_PROJECTS: Project[] = [
  {
    id: "health-hub-pro",
    title: "Health Hub Pro",
    tag: "Hospital Management",
    description:
      "Smart hospital management platform (MediCore) built on React + Supabase/PostgreSQL — patients, doctors, appointments, billing, pharmacy, and analytics from one intelligent dashboard.",
    image: medicoreAsset.url,
    live: "https://medicore-two-navy.vercel.app/",
    stack: ["React.js", "Supabase", "PostgreSQL", "Tailwind CSS"],
    featured: true,
  },
  {
    id: "aegis",
    title: "AegisGuard AI",
    tag: "AI Safety Ecosystem",
    description:
      "AI-powered women safety ecosystem with real-time location tracking, instant SOS alerts, voice-stress detection, biometric synchronization, and a 'Guardian Circle' network.",
    image: aegisAsset.url,
    live: "https://tourmaline-llama-ec614bs.netlify.app/",
    stack: ["React.js", "Firebase", "Tailwind CSS"],
    featured: true,
  },
  {
    id: "local-finder",
    title: "Local Finder",
    tag: "Hyperlocal Marketplace",
    description:
      "Hyperlocal discovery platform for neighborhood stores, pharmacies, and emergency services with Google Maps API integration, admin dashboard, glassmorphism and neon-inspired UI.",
    image: localFinderAsset.url,
    live: "https://localfindernew.netlify.app/",
    stack: ["React.js", "JavaScript", "Google Maps API"],
    featured: true,
  },
  {
    id: "grandeur",
    title: "Grandeur Hotel Management",
    tag: "Hotel Management System",
    description:
      "Automated reservations, billing, and room inventory management built on MySQL with a premium modern corporate UI/UX landing experience.",
    image: grandeurAsset.url,
    live: "https://grandeurhotel01.netlify.app/",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    featured: true,
  },
  {
    id: "login-validation",
    title: "Login / Signup Validation",
    tag: "Auth UI",
    description:
      "Clean login & signup flow with full client-side validation, password strength states, and accessible error messaging.",
    illustration: "auth",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "calculator",
    title: "Basic Calculator",
    tag: "Utility",
    description:
      "Responsive calculator with keyboard support, chained operations, and a compact corporate UI.",
    illustration: "calculator",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "attendance",
    title: "Python Attendance System",
    tag: "Automation",
    description:
      "Attendance tracking tool in Python with roster management, timestamped check-ins and exportable reports.",
    illustration: "attendance",
    stack: ["Python"],
  },
  {
    id: "personal-web",
    title: "Personal Web Page",
    tag: "Portfolio",
    description:
      "First personal portfolio page — semantic HTML, responsive layout, and modular CSS.",
    illustration: "portfolio",
    stack: ["HTML", "CSS"],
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
      { rootMargin: "-40% 0px -55% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-primary/15 relative overflow-x-clip">
      <CursorGlow />
      <Navbar scrolled={scrolled} active={active} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main className="relative z-[2]">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Reviews />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <FabMenu />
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
          ? "bg-background/70 backdrop-blur-2xl border-b border-border/70 shadow-[0_10px_30px_-20px_oklch(0.24_0.06_260/0.25)]"
          : "bg-background/40 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-18 py-4 flex items-center justify-between">
        <button onClick={() => scrollTo("home")} className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-serif text-lg font-semibold shadow-[0_8px_20px_-8px_oklch(0.24_0.06_260/0.5)] group-hover:scale-105 transition-transform">
            SM
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="text-sm font-semibold tracking-tight">Sachin Mathur</div>
            <div className="text-[10.5px] text-muted-foreground tracking-[0.18em] uppercase">
              Frontend Engineer
            </div>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-0.5">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => scrollTo(n.id)}
              className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                active === n.id ? "text-primary" : "text-foreground/70 hover:text-primary"
              }`}
            >
              {n.label}
              {active === n.id && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-accent"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => scrollTo("contact")}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-opacity shadow-[0_10px_25px_-10px_oklch(0.24_0.06_260/0.6)]"
          >
            Hire me <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card"
            aria-label="Menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ height: menuOpen ? "auto" : 0, opacity: menuOpen ? 1 : 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="lg:hidden overflow-hidden border-t border-border bg-background/95 backdrop-blur-2xl"
      >
        <div className="px-6 py-4">
          <div className="rounded-2xl border border-border bg-card shadow-[0_20px_50px_-25px_oklch(0.24_0.06_260/0.35)] overflow-hidden">
            {NAV.map((n, i) => (
              <button
                key={n.id}
                onClick={() => {
                  scrollTo(n.id);
                  setMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-5 py-3.5 text-sm font-semibold text-left transition-colors ${
                  i !== 0 ? "border-t border-border" : ""
                } ${active === n.id ? "text-primary bg-primary/5" : "text-foreground/85 hover:bg-secondary"}`}
              >
                <span>{n.label}</span>
                <ArrowRight
                  className={`h-3.5 w-3.5 transition-transform ${active === n.id ? "translate-x-1 text-accent" : "text-muted-foreground"}`}
                />
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  const profileSrc = useProfileImage(sachinAsset.url);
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
            Sachin Mathur
            <br />
            <span className="italic text-foreground/90 text-[2rem] sm:text-4xl lg:text-5xl">
              Frontend Web Developer
            </span>
          </h1>

          <div className="mt-5 font-mono text-sm sm:text-base text-primary/80 min-h-[1.8em]">
            <span className="text-muted-foreground">&gt;&nbsp;</span>
            <TypingText
              phrases={[
                "Crafting product-grade React interfaces.",
                "Engineering with Tailwind CSS precision.",
                "Building accessible, responsive UI systems.",
                "BCA graduate · Ex-AFLIX Infotech intern.",
                "Turning Figma into shipped, live software.",
              ]}
            />
          </div>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground">
            Motivated BCA student from{" "}
            <span className="font-semibold text-foreground">Dr. Bhimrao Ambedkar University</span> (2023-2026),
            crafting refined, corporate-grade frontend experiences with React, JavaScript and Tailwind CSS.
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
              href="/api/public/download/resume"
              download="Sachin-Mathur-Resume.pdf"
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
              href={SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-15px_oklch(0.24_0.06_260/0.5)] transition-all"
              aria-label="GitHub"
            >
              <FaGithub className="h-4.5 w-4.5 text-[#111827]" />
            </a>
            <a
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-15px_oklch(0.24_0.06_260/0.5)] transition-all"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="h-4.5 w-4.5 text-[#0A66C2]" />
            </a>
            <a
              href={`mailto:${SOCIAL.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-15px_oklch(0.24_0.06_260/0.5)] transition-all"
              aria-label="Email"
            >
              <Mail className="h-4.5 w-4.5 text-primary" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[
              { k: "7+", v: "Projects Built" },
              { k: "7", v: "2025 Certs" },
              { k: "BCA", v: "2023 – 2026" },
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
                <div className="font-serif text-lg mt-0.5">React · JavaScript · Tailwind</div>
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
  const profileSrc = useProfileImage(sachinAsset.url);
  return (
    <section id="about" className="py-24 md:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader eyebrow="About" title="Ambitious engineer, corporate polish." />

        <div className="mt-14 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/10 via-accent/15 to-transparent blur-xl" />
            <div className="relative rounded-3xl overflow-hidden border border-border shadow-[0_40px_70px_-30px_oklch(0.24_0.06_260/0.35)]">
              <img
                src={sachinAsset.url}
                alt="Sachin Mathur portrait"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          <div>
            <p className="text-lg leading-relaxed text-foreground/85">
              I'm a motivated <span className="font-semibold">BCA student</span> from{" "}
              <span className="font-semibold">Dr. Bhimrao Ambedkar University</span> (2023-2026),
              specializing in building <span className="font-semibold">clean, accessible, high-fidelity frontend</span>{" "}
              experiences — the kind that hold up under a strict design review and a strict code review.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              I shipped React & Tailwind features on a real product at AFLIX Infotech, worked inside
              agile cycles, and reviewed code with senior engineers — the exact rhythm modern product
              teams need.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Pill icon={<GraduationCap className="h-3.5 w-3.5" />} text="BCA · 2023–2026" />
              <Pill icon={<Briefcase className="h-3.5 w-3.5" />} text="Ex-Intern @ AFLIX Infotech" />
              <Pill icon={<Award className="h-3.5 w-3.5" />} text="7× Certified · 2025" />
            </div>

            <div className="mt-10 grid sm:grid-cols-2 gap-4">
              <InfoCard
                icon={<GraduationCap className="h-4 w-4" />}
                title="Education"
                lines={[
                  "Bachelor of Computer Applications",
                  "Dr. Bhimrao Ambedkar University",
                  "2023 – 2026",
                ]}
              />
              <InfoCard
                icon={<Briefcase className="h-4 w-4" />}
                title="Experience"
                lines={["Software Developer Intern", "AFLIX Infotech", "Frontend · Agile Team"]}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, lines }: { icon: React.ReactNode; title: string; lines: string[] }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_10px_30px_-20px_oklch(0.24_0.06_260/0.25)] hover:border-primary/30 hover:-translate-y-0.5 transition-all">
      <div className="flex items-center gap-2 text-xs font-semibold text-primary">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">{icon}</span>
        <span className="uppercase tracking-widest text-[10.5px]">{title}</span>
      </div>
      <div className="mt-3 space-y-0.5">
        <div className="font-serif text-lg text-foreground">{lines[0]}</div>
        {lines.slice(1).map((l) => (
          <div key={l} className="text-xs text-muted-foreground">
            {l}
          </div>
        ))}
      </div>
    </div>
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

/* ---------------- Skills ---------------- */
function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-secondary/40 border-y border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader eyebrow="Technical Skills" title="A curated, corporate-grade toolkit." />

        <div className="mt-14 grid lg:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((g) => (
            <motion.div
              key={g.group}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-border bg-card p-6 md:p-7 shadow-[0_20px_50px_-30px_oklch(0.24_0.06_260/0.3)] hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-primary">
                <span className="h-px w-6 bg-accent" />
                {g.group}
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {g.items.map(({ name, Icon, color }) => (
                  <div
                    key={name}
                    className="group flex items-center gap-2 rounded-xl border border-border bg-background px-3.5 py-2 text-sm font-medium hover:border-primary/30 hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-18px_oklch(0.24_0.06_260/0.5)] transition-all"
                  >
                    <Icon className="h-4 w-4" style={{ color }} />
                    {name}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-primary">
            <span className="h-px w-6 bg-accent" />
            Concepts
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {CONCEPTS.map((c) => (
              <span
                key={c}
                className="rounded-full border border-border bg-secondary px-3.5 py-1.5 text-xs font-medium text-foreground/75"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Projects ---------------- */
type DbProject = {
  id: string;
  title: string;
  tagline: string | null;
  tech: string[] | null;
  live_url: string | null;
  image_url: string | null;
  featured: boolean | null;
  sort_order: number | null;
};

function Projects() {
  const { rows, live } = useLiveTable<DbProject>("projects", "sort_order");
  const list: Project[] = live && rows.length > 0
    ? rows.map((r) => ({
        id: r.id,
        title: r.title,
        tag: r.tagline || "Project",
        description: r.tagline || "",
        image: r.image_url || undefined,
        live: r.live_url || undefined,
        stack: r.tech ?? [],
        featured: !!r.featured,
        illustration: r.image_url ? undefined : "generic",
      }))
    : INITIAL_PROJECTS;

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader eyebrow="Featured Projects" title="Shipped, live, and click-through." />
        {live && (
          <div className="mt-3 inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-widest text-emerald-600">
            <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75"/><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500"/></span>
            Live-synced
          </div>
        )}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {list.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isLink = !!project.live;
  const Wrapper: any = isLink ? motion.a : motion.div;
  const props = isLink
    ? { href: project.live, target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <Wrapper
      {...props}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className={`group relative overflow-hidden rounded-2xl border border-border bg-card shadow-[0_20px_50px_-30px_oklch(0.24_0.06_260/0.3)] hover:shadow-[0_35px_70px_-25px_oklch(0.24_0.06_260/0.55)] hover:-translate-y-1 hover:border-primary/40 transition-all ${isLink ? "cursor-pointer" : ""}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full">
            <ProjectIllustration kind={project.illustration ?? "generic"} title={project.title} />
          </div>
        )}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-background/90 backdrop-blur px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-primary border border-border">
            {project.tag}
          </span>
        </div>
        {isLink && (
          <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
            <ExternalLink className="h-4 w-4" />
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-serif text-xl text-primary">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-md bg-secondary px-2 py-0.5 text-[10.5px] font-medium text-foreground/70"
            >
              {s}
            </span>
          ))}
        </div>
        {isLink && (
          <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-primary">
            Visit live site
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        )}
      </div>
    </Wrapper>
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
    <section id="experience" className="py-24 md:py-32 bg-secondary/40 border-y border-border">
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
                <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Most Recent
                </div>
                <div className="mt-1 font-serif text-2xl text-primary">AFLIX Infotech</div>
                <div className="text-sm text-muted-foreground mt-1">Software Developer Intern</div>
              </div>
            </div>

            <div className="relative pl-12 md:pl-12">
              <div className="absolute left-2.5 md:-left-2 top-2 h-4 w-4 rounded-full bg-accent ring-4 ring-background shadow-[0_0_0_1px_oklch(0.78_0.14_82)]" />

              <div className="md:hidden mb-4">
                <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Most Recent
                </div>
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
                  {["React", "JavaScript", "Tailwind", "Git", "Agile"].map((t) => (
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

/* ---------------- Reviews ---------------- */
function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader eyebrow="Reviews & Testimonials" title="Trusted feedback from teammates & clients." />
      </div>
      <div className="mt-14">
        <ReviewsCarousel />
      </div>
    </section>
  );
}

/* ---------------- Certifications ---------------- */
type DbCert = { id: string; name: string; issuer: string; issued_date: string };
function Certifications() {
  const { rows, live } = useLiveTable<DbCert>("certifications", "sort_order");
  const list = live && rows.length > 0
    ? rows.map((c) => ({
        title: c.name,
        issuer: c.issuer,
        date: new Date(c.issued_date).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }),
      }))
    : CERTIFICATIONS;
  return (
    <section id="certifications" className="py-24 md:py-32 bg-secondary/40 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader eyebrow="Certifications & Credentials" title="Official 2025 achievements." />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-border bg-card p-6 hover:border-primary/30 hover:-translate-y-0.5 transition-all shadow-[0_20px_40px_-25px_oklch(0.24_0.06_260/0.25)]"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[0_10px_25px_-10px_oklch(0.24_0.06_260/0.6)]">
                  <Award className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10.5px] uppercase tracking-widest text-muted-foreground">
                    {c.date}
                  </div>
                  <div className="mt-1 font-serif text-base text-primary leading-snug">{c.title}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{c.issuer}</div>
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
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validity = useMemo(() => ({
    name: f.name.trim().length >= 2,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email),
    subject: f.subject.trim().length >= 2,
    message: f.message.trim().length >= 10,
  }), [f]);
  const allValid = validity.name && validity.email && validity.subject && validity.message;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allValid) {
      toast.error("Fill every field correctly before sending.");
      return;
    }
    setSubmitting(true);
    // Simulate submission delay for polished UX; then hand off to mail client.
    await new Promise((r) => setTimeout(r, 900));
    const subject = encodeURIComponent(f.subject.slice(0, 120));
    const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`);
    window.location.href = `mailto:${SOCIAL.email}?subject=${subject}&body=${body}`;
    logEvent("contact_submit", { subject: f.subject });
    setSubmitting(false);
    setSuccess(true);
    setF({ name: "", email: "", subject: "", message: "" });
  };

  // Close success modal with Esc.
  useEffect(() => {
    if (!success) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSuccess(false);
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => setSuccess(false), 4500);
    return () => { window.removeEventListener("keydown", onKey); clearTimeout(t); };
  }, [success]);

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      {/* Ambient gradient blobs behind card */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader eyebrow="Contact" title="Let's build something worth shipping." />

        <div className="mt-14 grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-14">
          {/* Glass form card */}
          <form
            onSubmit={submit}
            noValidate
            className="relative rounded-3xl border border-border/70 bg-card/70 backdrop-blur-xl p-5 sm:p-8 shadow-[0_40px_80px_-30px_oklch(0.24_0.06_260/0.35)] overflow-hidden"
          >
            <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
            <div className="relative grid sm:grid-cols-2 gap-4">
              <FloatingField label="Your Name" value={f.name} onChange={(v) => setF({ ...f, name: v })} valid={f.name ? validity.name : undefined} />
              <FloatingField label="Email Address" type="email" value={f.email} onChange={(v) => setF({ ...f, email: v })} valid={f.email ? validity.email : undefined} />
            </div>
            <div className="relative mt-4">
              <FloatingField label="Subject" value={f.subject} onChange={(v) => setF({ ...f, subject: v })} valid={f.subject ? validity.subject : undefined} />
            </div>
            <div className="relative mt-4">
              <FloatingField label="Message" value={f.message} onChange={(v) => setF({ ...f, message: v })} valid={f.message ? validity.message : undefined} textarea />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="group relative mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_20px_40px_-15px_oklch(0.24_0.06_260/0.6)] hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-wait transition-all"
            >
              <span aria-hidden className="absolute inset-y-0 -left-1/2 w-1/2 skew-x-12 bg-white/25 opacity-0 group-hover:opacity-100 group-hover:[animation:shimmer-x_1.2s_ease-in-out]" />
              {submitting ? (
                <>
                  <span className="h-3.5 w-3.5 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                  Sending…
                </>
              ) : (
                <>Send message <Send className="h-4 w-4" /></>
              )}
            </button>
          </form>

          <div className="space-y-4">
            <ContactLink
              href={SOCIAL.github}
              icon={<FaGithub className="h-6 w-6 text-[#111827]" />}
              title="GitHub"
              value="@SachinMathur63"
            />
            <ContactLink
              href={SOCIAL.linkedin}
              icon={<FaLinkedin className="h-6 w-6 text-[#0A66C2]" />}
              title="LinkedIn"
              value="in/sachin-mathur-ab6626271"
            />
            <ContactLink
              href={SOCIAL.whatsapp}
              icon={<FaWhatsapp className="h-6 w-6 text-[#25D366]" />}
              title="WhatsApp"
              value={SOCIAL.phone}
              copyValue={SOCIAL.phone}
            />
            <ContactLink
              href={`mailto:${SOCIAL.email}`}
              icon={<Mail className="h-6 w-6 text-primary" />}
              title="Email"
              value={SOCIAL.email}
              internal
              copyValue={SOCIAL.email}
            />
          </div>
        </div>
      </div>

      {/* Success modal */}
      {success && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Message ready to send"
          className="fixed inset-0 z-[60] grid place-items-center bg-primary/40 backdrop-blur-md p-4"
          onClick={() => setSuccess(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="relative w-full max-w-md rounded-3xl border border-white/40 bg-card/80 backdrop-blur-2xl p-8 text-center shadow-[0_40px_80px_-20px_oklch(0.24_0.06_260/0.55)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 ring-4 ring-emerald-500/20 animate-confetti-pop">
              <Check className="h-10 w-10 text-emerald-600" strokeWidth={3} />
            </div>
            <h3 className="mt-5 font-serif text-2xl text-primary">Message ready!</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Your email client is opening. If it doesn't, drop me a line at{" "}
              <span className="font-semibold text-foreground">{SOCIAL.email}</span>.
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </section>
  );
}

function FloatingField({
  label, value, onChange, valid, textarea, type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  valid?: boolean;
  textarea?: boolean;
  type?: string;
}) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;
  const invalid = valid === false;
  const ok = valid === true;
  const borderCls = invalid
    ? "border-destructive/60 focus:border-destructive shadow-[0_0_0_3px_oklch(0.577_0.245_27.325/0.15)]"
    : ok
    ? "border-emerald-500/60 focus:border-emerald-500 shadow-[0_0_0_3px_oklch(0.75_0.15_150/0.15)]"
    : "border-border focus:border-primary/50 focus:shadow-[0_0_0_3px_oklch(0.60_0.10_260/0.15)]";

  const commonProps = {
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    maxLength: textarea ? 1000 : type === "email" ? 255 : 120,
    className: `peer w-full rounded-xl border bg-background/70 backdrop-blur px-4 pt-5 pb-2 text-sm outline-none transition-all ${borderCls}`,
  };

  return (
    <label className="relative block">
      {textarea ? (
        <textarea rows={5} {...(commonProps as React.TextareaHTMLAttributes<HTMLTextAreaElement>)} />
      ) : (
        <input type={type} {...(commonProps as React.InputHTMLAttributes<HTMLInputElement>)} />
      )}
      <span
        className={`pointer-events-none absolute left-4 transition-all duration-200 ${
          floated
            ? "top-1.5 text-[10px] uppercase tracking-widest font-semibold text-primary/70"
            : "top-3.5 text-sm text-muted-foreground"
        }`}
      >
        {label}
      </span>
      {value.length > 0 && (
        <span className="absolute right-3 top-3.5">
          {ok && <Check className="h-4 w-4 text-emerald-500" />}
          {invalid && <X className="h-4 w-4 text-destructive" />}
        </span>
      )}
    </label>
  );
}

function ContactLink({
  href, icon, title, value, internal, copyValue,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  value: string;
  internal?: boolean;
  copyValue?: string;
}) {
  const copy = async (e: React.MouseEvent) => {
    if (!copyValue) return;
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(copyValue);
      toast.success(`${title} copied`);
    } catch {
      toast.error("Copy failed");
    }
  };
  return (
    <a
      href={href}
      {...(!internal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group relative flex items-center gap-4 rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xl p-4 sm:p-5 hover:border-primary/30 hover:-translate-y-0.5 transition-all shadow-[0_10px_30px_-20px_oklch(0.24_0.06_260/0.25)]"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary">{icon}</div>
      <div className="flex-1 min-w-0">
        <div className="text-[10.5px] uppercase tracking-widest text-muted-foreground">{title}</div>
        <div className="text-sm font-semibold text-foreground truncate">{value}</div>
      </div>
      {copyValue && (
        <button
          onClick={copy}
          type="button"
          aria-label={`Copy ${title}`}
          className="hidden sm:inline-flex items-center gap-1 rounded-full border border-border bg-background/70 backdrop-blur px-2.5 py-1 text-[10.5px] font-semibold text-muted-foreground hover:text-primary hover:border-primary/40"
        >
          Copy
        </button>
      )}
      <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
    </a>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground relative">
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 10%, oklch(0.78 0.14 82) 0%, transparent 40%), radial-gradient(circle at 80% 90%, oklch(0.78 0.14 82) 0%, transparent 40%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2 max-w-md">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground font-serif text-lg font-semibold shadow-[0_15px_30px_-10px_oklch(0.78_0.14_82/0.7)]">
                SM
              </div>
              <div>
                <div className="font-serif text-xl">Sachin Mathur</div>
                <div className="text-primary-foreground/60 text-xs tracking-[0.2em] uppercase">
                  Frontend Web Developer
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-primary-foreground/70">
              Corporate-grade frontend engineering with React, JavaScript, and Tailwind CSS. Available
              for full-time roles, internships, and freelance collaborations worldwide.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <FooterSocial href={SOCIAL.github} label="GitHub">
                <FaGithub className="h-4 w-4" />
              </FooterSocial>
              <FooterSocial href={SOCIAL.linkedin} label="LinkedIn">
                <FaLinkedin className="h-4 w-4" />
              </FooterSocial>
              <FooterSocial href={SOCIAL.whatsapp} label="WhatsApp">
                <FaWhatsapp className="h-4 w-4" />
              </FooterSocial>
              <FooterSocial href={`mailto:${SOCIAL.email}`} label="Email" internal>
                <Mail className="h-4 w-4" />
              </FooterSocial>
            </div>
          </div>

          <div>
            <div className="text-[10.5px] uppercase tracking-[0.22em] font-semibold text-accent/90">
              Navigate
            </div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV.slice(0, 6).map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => scrollTo(n.id)}
                    className="text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[10.5px] uppercase tracking-[0.22em] font-semibold text-accent/90">
              Get in touch
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/70">
              <li>
                <a href={`mailto:${SOCIAL.email}`} className="hover:text-accent transition-colors block">
                  {SOCIAL.email}
                </a>
              </li>
              <li>
                <a href={SOCIAL.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors block">
                  {SOCIAL.phone}
                </a>
              </li>
              <li>
                <a href="/api/public/download/resume" download className="hover:text-accent transition-colors block">
                  Download résumé (PDF)
                </a>
              </li>
              <li>
                <button onClick={() => scrollTo("contact")} className="hover:text-accent transition-colors">
                  Corporate inquiries
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-primary-foreground/50">
          <div>© {new Date().getFullYear()} Sachin Mathur. Crafted with precision.</div>
          <div>Designed & built in React · TypeScript · Tailwind</div>
        </div>
      </div>
    </footer>
  );
}

function FooterSocial({
  href,
  label,
  internal,
  children,
}: {
  href: string;
  label: string;
  internal?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      {...(!internal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground hover:-translate-y-0.5 transition-all"
    >
      {children}
    </a>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string; small?: boolean }) {
  return (
    <div>
      <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
        <span className="h-px w-6 bg-accent" />
        {eyebrow}
      </div>
      <h2 className="mt-3 font-serif tracking-tight text-primary text-3xl md:text-5xl">{title}</h2>
    </div>
  );
}
