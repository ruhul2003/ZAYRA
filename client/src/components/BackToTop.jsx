"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className="fixed bottom-5 left-5 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-alabaster/95 text-obsidian shadow-lg backdrop-blur-xs hover:bg-obsidian hover:text-alabaster transition-colors"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
