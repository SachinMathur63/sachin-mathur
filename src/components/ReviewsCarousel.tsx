import { Star } from "lucide-react";

type Review = {
  name: string;
  role: string;
  text: string;
  avatar: string;
  /** Optional company logo (SVG or image URL). Falls back to a monogram badge. */
  logo?: string;
  /** Optional company display name for the logo badge fallback. */
  company?: string;
};


const REVIEWS: Review[] = [
  {
    name: "Aditi Sharma",
    role: "Engineering Manager · Infosys",
    text: "Sachin brought sharp attention to detail and picked up our React codebase in days. Ships production-quality UI without hand-holding.",
    avatar: "https://i.pravatar.cc/128?img=47",
  },
  {
    name: "Rohan Verma",
    role: "Senior Frontend · Zoho",
    text: "One of the cleanest Tailwind implementations I've reviewed from an early-career engineer. Reliable, thoughtful, refactor-ready code.",
    avatar: "https://i.pravatar.cc/128?img=12",
  },
  {
    name: "Priya Nair",
    role: "Product Designer · Freshworks",
    text: "Pixel-precise translation from Figma to code. Sachin argued for the right micro-interactions and delivered them at production quality.",
    avatar: "https://i.pravatar.cc/128?img=32",
  },
  {
    name: "Karan Malhotra",
    role: "Tech Lead · AFLIX Infotech",
    text: "Dependable in sprints, sharp in code review. Sachin owns his tickets end-to-end and communicates trade-offs like a senior would.",
    avatar: "https://i.pravatar.cc/128?img=15",
  },
  {
    name: "Meera Iyer",
    role: "Full-Stack Engineer · Razorpay",
    text: "Wrote responsive layouts that survived every device we threw at them. Great sense of typography, spacing and information hierarchy.",
    avatar: "https://i.pravatar.cc/128?img=45",
  },
  {
    name: "Vikram Singh",
    role: "CTO · Startup (Bengaluru)",
    text: "Hired Sachin to prototype our marketing site. Turnaround was faster than agencies we quoted and the result was noticeably more polished.",
    avatar: "https://i.pravatar.cc/128?img=8",
  },
  {
    name: "Ananya Roy",
    role: "UI Engineer · TCS Digital",
    text: "Reads specs carefully, ships iteratively, and never resists a code review comment. Rare combination in a junior engineer.",
    avatar: "https://i.pravatar.cc/128?img=49",
  },
  {
    name: "Neel Kapoor",
    role: "Founder · Local Finder",
    text: "Delivered the entire hyperlocal discovery UI. Google Maps integration was clean and the admin dashboard shipped ahead of schedule.",
    avatar: "https://i.pravatar.cc/128?img=13",
  },
  {
    name: "Sanya Gupta",
    role: "Design Lead · Grandeur Hotels",
    text: "Our booking experience finally feels like the brand. Sachin captured the corporate elegance we asked for without over-designing.",
    avatar: "https://i.pravatar.cc/128?img=36",
  },
  {
    name: "Arjun Mehta",
    role: "Staff Engineer · Swiggy",
    text: "Solid React fundamentals, great instincts for accessibility. I'd trust him with a production feature on day one.",
    avatar: "https://i.pravatar.cc/128?img=11",
  },
];

function Card({ r }: { r: Review }) {
  const monogram = (r.company ?? r.role.split("·").pop() ?? "•").trim().slice(0, 2).toUpperCase();
  return (
    <article className="w-[340px] shrink-0 rounded-2xl border border-border bg-card p-6 shadow-[0_20px_50px_-30px_oklch(0.24_0.06_260/0.35)] hover:border-primary/30 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex gap-0.5 text-accent">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-current" />
          ))}
        </div>
        {r.logo ? (
          <img src={r.logo} alt={r.company ?? "logo"} className="h-6 w-auto max-w-[80px] object-contain opacity-80" loading="lazy" />
        ) : (
          <span className="flex h-7 min-w-7 items-center justify-center rounded-md bg-primary/10 px-2 text-[10px] font-bold tracking-wider text-primary">
            {monogram}
          </span>
        )}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-foreground/85 line-clamp-5">
        &ldquo;{r.text}&rdquo;
      </p>
      <div className="mt-5 flex items-center gap-3 pt-4 border-t border-border">
        <img
          src={r.avatar}
          alt={r.name}
          loading="lazy"
          className="h-11 w-11 rounded-full object-cover ring-2 ring-accent/30"
        />
        <div className="min-w-0">
          <div className="text-sm font-semibold truncate">{r.name}</div>
          <div className="text-xs text-muted-foreground truncate">{r.role}</div>
        </div>
      </div>
    </article>
  );
}

export function ReviewsCarousel() {
  const loop = [...REVIEWS, ...REVIEWS];
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <div
        className="flex gap-5 w-max animate-[marquee_60s_linear_infinite] hover:[animation-play-state:paused]"
        style={{ willChange: "transform" }}
      >
        {loop.map((r, i) => (
          <Card key={i} r={r} />
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
