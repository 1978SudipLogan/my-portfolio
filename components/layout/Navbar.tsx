"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, Code2, FolderKanban, LayoutGrid, Send, UserRound, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "@/data/navigation";
import { personal } from "@/data/personal";

const navIcons: Record<(typeof navItems)[number]["id"], LucideIcon> = {
  about: UserRound,
  services: LayoutGrid,
  work: FolderKanban,
  skills: Code2,
  experience: Briefcase,
  contact: Send,
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    // Clear the highlight when scrolled back up to the hero.
    const onTop = () => window.scrollY < window.innerHeight * 0.5 && setActive("");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  return (
    <>
      {/* Top bar: full navigation on desktop, logo + CTA on mobile. */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 ${
            scrolled
              ? "border-line bg-ink/70 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.6)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-3" aria-label={`${personal.name} — home`}>
            <span className="grid size-8 place-items-center rounded-full bg-fg font-display text-sm font-bold text-ink transition-transform duration-500 group-hover:rotate-[360deg]">
              {personal.shortName.charAt(0)}
            </span>
            <span className="font-display text-[15px] font-semibold tracking-tight">{personal.shortName}</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "location" : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                    active === item.id ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink transition-all hover:scale-[1.03] hover:bg-accent-soft"
          >
            <span className="md:hidden">Hire me</span>
            <span className="hidden md:inline">Let&apos;s talk</span>
            <ArrowUpRight className="size-4" />
          </a>
        </nav>
      </header>

      {/* Mobile: app-style bottom tab bar. */}
      <nav
        aria-label="Sections"
        className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(env(safe-area-inset-bottom),0.75rem)] md:hidden"
      >
        <ul className="mx-auto grid max-w-md grid-cols-6 rounded-[22px] border border-line-strong bg-ink-2/95 p-1.5 shadow-[0_-10px_40px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl">
          {navItems.map((item) => {
            const Icon = navIcons[item.id];
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex flex-col items-center gap-1 rounded-2xl px-1 py-2 transition-colors active:scale-95 ${
                    isActive ? "text-accent" : "text-muted"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="tab-pill"
                      className="absolute inset-0 -z-10 rounded-2xl bg-accent/12"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <Icon className="size-5" strokeWidth={isActive ? 2.25 : 1.75} />
                  <span className="text-[10px] font-medium leading-none">{item.short}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
