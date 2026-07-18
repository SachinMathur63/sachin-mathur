import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Download, FolderKanban, Mail, Plus, Sparkles, X } from "lucide-react";

type Action = {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  accent?: boolean;
};

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function FabMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const actions: Action[] = [
    {
      label: "Back to top",
      icon: <ArrowUp className="h-4 w-4" />,
      onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
    },
    {
      label: "All Projects",
      icon: <FolderKanban className="h-4 w-4" />,
      onClick: () => scrollToId("projects"),
    },
    {
      label: "Contact me",
      icon: <Mail className="h-4 w-4" />,
      onClick: () => scrollToId("contact"),
    },
    {
      label: "Download resume",
      icon: <Download className="h-4 w-4" />,
      onClick: () => {
        const a = document.createElement("a");
        a.href = "/api/public/download/resume";
        a.download = "Sachin-Mathur-Resume.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
      },
      accent: true,
    },
  ];

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col-reverse items-start gap-3">
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={open ? "Close menu" : "Open quick menu"}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_20px_50px_-15px_oklch(0.24_0.06_260/0.65)] ring-1 ring-primary/25"
      >
        <span className="pointer-events-none absolute inset-0 rounded-full bg-accent/30 blur-lg animate-pulse" />
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              className="relative"
            >
              <X className="h-5 w-5" />
            </motion.span>
          ) : (
            <motion.span
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              className="relative flex items-center"
            >
              <Sparkles className="h-5 w-5" />
              <Plus className="h-3 w-3 absolute -bottom-0.5 -right-0.5 text-accent" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col-reverse gap-2.5"
          >
            {actions.map((a, i) => (
              <motion.button
                key={a.label}
                initial={{ opacity: 0, y: 12, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.9 }}
                transition={{ delay: i * 0.04, type: "spring", stiffness: 260, damping: 22 }}
                onClick={() => {
                  a.onClick();
                  setOpen(false);
                }}
                className={`group flex items-center gap-2.5 rounded-full pl-3 pr-4 py-2.5 text-xs font-semibold shadow-[0_15px_35px_-15px_oklch(0.24_0.06_260/0.45)] backdrop-blur ring-1 transition-all hover:-translate-y-0.5 ${
                  a.accent
                    ? "bg-accent text-accent-foreground ring-accent/30"
                    : "bg-card/95 text-foreground ring-border hover:ring-primary/30"
                }`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full ${
                    a.accent ? "bg-accent-foreground/10" : "bg-primary text-primary-foreground"
                  }`}
                >
                  {a.icon}
                </span>
                {a.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
