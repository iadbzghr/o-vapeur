"use client";

import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { business, nav } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "glass border border-white/10 shadow-lg shadow-black/40"
            : "border border-transparent"
        }`}
      >
        <a
          href="#accueil"
          className="font-display text-lg font-extrabold tracking-tight sm:text-xl"
          aria-label="O Vapeur - Accueil"
        >
          O<span className="text-accent"> Vapeur</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm font-medium text-fg-muted transition-colors hover:text-fg"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={business.phoneTel}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-white/30"
          >
            <Phone className="h-4 w-4" />
            Appeler
          </a>
          <a
            href={business.glovo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow rounded-full px-5 py-2 text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
          >
            Commander sur Glovo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-fg md:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div
          className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-white/10 glass transition-all duration-300 ${
            open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col p-3">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-fg-muted transition-colors hover:bg-white/5 hover:text-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mt-2 flex flex-col gap-2 p-1">
              <a
                href={business.phoneTel}
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-sm font-medium text-fg"
              >
                <Phone className="h-4 w-4" /> Nous appeler
              </a>
              <a
                href={business.glovo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn-glow inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-black"
              >
                Commander sur Glovo
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
