"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { business } from "@/lib/site";
import Reveal from "./Reveal";

export default function Delivery() {
  return (
    <section id="livraison" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-[2rem] border border-accent/20 bg-bg-soft px-6 py-16 text-center sm:px-12 sm:py-20">
          <motion.div
            aria-hidden
            className="absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 grid-bg opacity-30" aria-hidden />

          <Reveal className="relative">
            <span className="inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              Livraison
            </span>
            <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              Livraison à <span className="text-accent">domicile</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-fg-muted">
              Commandez vos produits directement sur Glovo et recevez-les
              rapidement chez vous à Casablanca.
            </p>
            <a
              href={business.glovo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow group mt-9 inline-flex items-center justify-center gap-2 rounded-full px-9 py-4 text-lg font-semibold text-black transition-transform hover:scale-[1.03]"
            >
              Commander maintenant
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
