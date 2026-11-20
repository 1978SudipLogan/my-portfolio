"use client";

import { useEffect } from "react";
import { personal } from "@/data/personal";
import { showToast, triggerMatrix } from "@/lib/easter";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

/** A styled hello in DevTools for the curious, plus the Konami code. Renders nothing. */
export function ConsoleEgg() {
  useEffect(() => {
    const g = "color:#00ff88;font-family:monospace;font-weight:700";
    const m = "color:#a1b5aa;font-family:monospace";
    console.log(
      `%c
  ███████╗██╗  ██╗
  ██╔════╝██║ ██╔╝
  ███████╗█████╔╝
  ╚════██║██╔═██╗
  ███████║██║  ██╗
  ╚══════╝╚═╝  ╚═╝`,
      g,
    );
    console.log(`%c> Hey, fellow developer 👋  You found the console.`, g);
    console.log(
      `%c> I'm ${personal.name}, ${personal.role}. If you like how this was built, let's talk: ${personal.email}\n> Psst — try the terminal in the About section, or the Konami code (↑↑↓↓←→←→BA).`,
      m,
    );

    let i = 0;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      i = key === KONAMI[i] ? i + 1 : key === KONAMI[0] ? 1 : 0;
      if (i === KONAMI.length) {
        i = 0;
        triggerMatrix();
        showToast({ title: "Achievement unlocked", text: "Konami code entered. Old-school — respect." });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return null;
}
