"use client";

import { useEffect, useState } from "react";
import { FileDown, Menu, X } from "lucide-react";
import { profile } from "@/data/portfolio";

const links = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Skills" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    document.querySelectorAll("main > section").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-signal-cyan/10 bg-industrial-950/85 backdrop-blur-xl">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6"
      >
        <a href="#top" className="flex min-h-11 items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-md border border-signal-cyan/40 bg-signal-cyan/10 font-mono text-xs font-bold text-signal-cyan">
            AK
          </span>
          <span className="font-mono text-sm tracking-wider text-slate-300">
            EMBEDDED<span className="text-signal-amber">.SYS</span>
          </span>
        </a>

        <ul className="hidden items-center lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "location" : undefined}
                className="nav-link"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-nav">
            <FileDown size={14} aria-hidden /> Resume
          </a>
          <a href="#message" className="btn-nav btn-nav-cta">
            Collaborate
          </a>
        </div>

        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-lg border border-industrial-600 text-slate-300 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
      </nav>

      <div className="scroll-progress" aria-hidden />

      {open && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-signal-cyan/10 px-5 py-4 lg:hidden">
          <ul>
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.id ? "location" : undefined}
                  className="flex min-h-12 items-center border-b border-industrial-700/60 font-mono text-sm text-slate-300 aria-[current]:text-signal-cyan"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-2.5">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-nav min-h-11 flex-1"
            >
              <FileDown size={14} aria-hidden /> Resume
            </a>
            <a
              href="#message"
              onClick={() => setOpen(false)}
              className="btn-nav btn-nav-cta min-h-11 flex-1"
            >
              Collaborate
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
