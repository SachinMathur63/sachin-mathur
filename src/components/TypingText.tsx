import { useEffect, useState } from "react";

type Props = {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  className?: string;
};

export function TypingText({
  phrases,
  typingSpeed = 55,
  deletingSpeed = 30,
  pauseMs = 1400,
  className,
}: Props) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[i % phrases.length];
    let t: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      t = setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && text === "") {
      setDeleting(false);
      setI((v) => (v + 1) % phrases.length);
    } else {
      t = setTimeout(
        () => {
          setText((prev) =>
            deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1),
          );
        },
        deleting ? deletingSpeed : typingSpeed,
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, phrases, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span className={className}>
      {text}
      <span
        className="ml-0.5 inline-block h-[0.9em] w-[2px] -mb-1 bg-accent animate-pulse"
        aria-hidden
      />
    </span>
  );
}
