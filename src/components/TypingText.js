import React, { useEffect, useState } from "react";

// Types out each phrase, pauses, deletes it, then moves on to the next one.
export default function TypingText({ phrases, typeSpeed = 80, deleteSpeed = 45, pauseMs = 1800 }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  const reduced =
    typeof window !== "undefined" &&
    !!window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduced) return undefined;
    const current = phrases[index % phrases.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
    } else {
      const next = deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1);
      timeout = setTimeout(() => setText(next), deleting ? deleteSpeed : typeSpeed);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, phrases, pauseMs, typeSpeed, deleteSpeed, reduced]);

  if (reduced) return <span>{phrases[0]}</span>;

  return (
    <span>
      {text}
      <span aria-hidden="true" className="ml-0.5 inline-block h-[0.9em] w-[2px] animate-pulse bg-current align-middle" />
    </span>
  );
}
