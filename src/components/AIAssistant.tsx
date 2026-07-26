import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const QUICK_CHIPS = [
  "Tech Stack",
  "Projects",
  "Experience",
  "Contact Sachin",
];

const CHIP_PROMPTS: Record<string, string> = {
  "Tech Stack": "What's Sachin's technical stack and strongest skills?",
  "Projects": "Walk me through Sachin's featured projects.",
  "Experience": "Tell me about Sachin's internship experience.",
  "Contact Sachin": "How can I contact Sachin and is he open to opportunities?",
};

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  // Auto-scroll to latest message.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  // Esc to close, focus input on open.
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const busy = status === "submitted" || status === "streaming";

  const submit = (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    void sendMessage({ text: t });
    setInput("");
  };

  return (
    <>
      {/* Glass trigger with ambient neon pulse ring */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        aria-label={open ? "Close AI Assistant" : "Open AI Assistant"}
        aria-expanded={open}
        className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 group"
      >
        {/* Ambient glow ring */}
        <span aria-hidden className="absolute inset-0 -m-1 rounded-full animate-neon-pulse" />
        <span className="relative inline-flex items-center gap-2 rounded-full border border-white/25 bg-primary/85 backdrop-blur-xl px-4 sm:px-5 py-3 text-primary-foreground shadow-[0_20px_50px_-15px_oklch(0.24_0.06_260/0.6)] ring-1 ring-primary/20">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
          {open ? <X className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
          <span className="text-sm font-semibold tracking-tight hidden sm:inline">
            {open ? "Close" : "Ask Sachin's AI"}
          </span>
        </span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label="Sachin's AI Assistant"
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="fixed bottom-24 right-3 sm:right-6 z-50 w-[calc(100vw-1.5rem)] sm:w-[420px] max-h-[75vh] rounded-2xl border border-white/30 bg-card/85 backdrop-blur-2xl shadow-[0_40px_80px_-30px_oklch(0.24_0.06_260/0.55)] overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between border-b border-border/70 bg-gradient-to-br from-primary to-[oklch(0.32_0.08_260)] px-5 py-4 text-primary-foreground">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/25 ring-1 ring-accent/40">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-sm font-semibold">
                    Sachin's AI Assistant
                    <Sparkles className="h-3.5 w-3.5 text-accent" />
                  </div>
                  <div className="text-[11px] text-primary-foreground/70 truncate">
                    Online · Ask about experience, skills, projects
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-primary-foreground/70 hover:text-primary-foreground"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-4 bg-background/50">
              {messages.length === 0 && (
                <div className="space-y-4">
                  <div className="rounded-xl bg-card/80 backdrop-blur border border-border p-4 text-sm text-foreground/85 leading-relaxed">
                    Hi — I'm Sachin's AI assistant. Ask about his background, skills, or projects,
                    or pick a quick topic below.
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_CHIPS.map((c) => (
                      <button
                        key={c}
                        onClick={() => submit(CHIP_PROMPTS[c] ?? c)}
                        className="rounded-full border border-border bg-card/80 backdrop-blur px-3 py-1.5 text-xs font-medium text-foreground/80 hover:border-primary/40 hover:text-primary transition-colors"
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m: UIMessage) => {
                const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
                const isUser = m.role === "user";
                return (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={
                        isUser
                          ? "max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground shadow-sm"
                          : "max-w-[85%] rounded-2xl rounded-bl-sm bg-card border border-border px-4 py-2.5 text-sm text-foreground/90 leading-relaxed shadow-sm whitespace-pre-wrap"
                      }
                    >
                      {text}
                    </div>
                  </motion.div>
                );
              })}

              {busy && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm bg-card border border-border px-4 py-3 shadow-sm flex items-center gap-2">
                    <div className="flex gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary/70 animate-wave-dot" />
                      <span className="h-1.5 w-1.5 rounded-full bg-primary/70 animate-wave-dot [animation-delay:0.15s]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-primary/70 animate-wave-dot [animation-delay:0.3s]" />
                    </div>
                    <span className="text-[11px] text-muted-foreground">
                      Sachin's AI is thinking…
                    </span>
                  </div>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); submit(input); }}
              className="border-t border-border bg-card/80 backdrop-blur p-3 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Sachin's work…"
                className="flex-1 rounded-full border border-border bg-background/70 px-4 py-2.5 text-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/15"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground disabled:opacity-40 hover:scale-105 transition-transform"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
