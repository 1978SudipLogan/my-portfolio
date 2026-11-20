"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, Code2, FolderKanban, LayoutGrid, Send, UserRound, type LucideIcon } from "lucide-react";
import Image from "next/image";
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
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6 lg:px-7 xl:px-15 2xl:px-23">
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-6xl items-center justify-between lg:max-w-none rounded-xl border px-3 py-2 transition-all duration-500 ${
            scrolled
              ? "border-line bg-ink/80 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.7)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-2.5 rounded-lg py-1.5 pl-2 pr-3" aria-label={`${personal.name} — home`}>
            <span className="relative size-9 shrink-0 overflow-hidden rounded-full ring-2 ring-accent/60 transition-shadow duration-500 group-hover:ring-accent">
              <Image src={personal.photo} alt="" fill sizes="36px" className="object-cover object-[50%_25%]" />
            </span>
            <span className="font-mono text-[15px] font-semibold tracking-tight">
              {personal.shortName}
              <span aria-hidden="true" className="animate-blink text-accent">
                _
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 md:flex lg:gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "location" : undefined}
                  className={`nav-link relative rounded-md px-2 py-2 font-mono text-xs transition-colors lg:px-4 lg:text-[13px] ${
                    active === item.id ? "text-accent" : "text-muted hover:text-accent"
                  }`}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-md border border-accent/35 bg-accent/10 shadow-[0_0_18px_-6px_rgb(0_255_136/0.55)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span aria-hidden="true" className="nav-bracket nav-bracket-l">
                    [
                  </span>
                  {item.label}
                  <span aria-hidden="true" className="nav-bracket nav-bracket-r">
                    ]
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-accent px-3 py-2 text-sm font-semibold text-ink lg:px-4 shadow-[0_0_20px_-8px_rgb(0_255_136/0.7)] transition-all hover:bg-accent-soft hover:shadow-[0_0_28px_-6px_rgb(0_255_136/0.8)]"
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
        <ul className="mx-auto grid max-w-md grid-cols-6 rounded-xl border border-line-strong bg-ink-2/95 p-1.5 ring-1 ring-accent/[0.06] shadow-[0_-10px_40px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl">
          {navItems.map((item) => {
            const Icon = navIcons[item.id];
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex flex-col items-center gap-1 rounded-lg px-1 py-2 transition-colors active:scale-95 ${
                    isActive ? "text-accent" : "text-muted"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="tab-pill"
                      className="absolute inset-0 -z-10 rounded-lg border border-accent/30 bg-accent/10 shadow-[0_0_16px_-6px_rgb(0_255_136/0.6)]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <Icon className="size-5" strokeWidth={isActive ? 2.25 : 1.75} />
                  <span className="font-mono text-[9.5px] font-medium leading-none">{item.short}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
