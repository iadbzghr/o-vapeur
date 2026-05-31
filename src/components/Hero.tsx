"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, MapPin } from "lucide-react";
import { business } from "@/lib/site";
import AnimatedStat from "./AnimatedStat";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Animated background */}
      <div className="absolute inset-0 -z-10 grid-bg" aria-hidden />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-bg via-bg/90 to-bg"
        aria-hidden
      />
      <motion.div
        aria-hidden
        className="absolute -top-32 right-[-10%] -z-10 h-[40rem] w-[40rem] rounded-full bg-accent/20 blur-[120px]"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute bottom-[-15%] left-[-10%] -z-10 h-[34rem] w-[34rem] rounded-full bg-emerald-500/10 blur-[120px]"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto w-full max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent sm:text-sm"
        >
          <MapPin className="h-4 w-4" />
          {business.city}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-6 max-w-3xl font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          <span className="text-gradient">O Vapeur</span>
          <br />
          Casablanca
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-6 max-w-xl text-lg text-fg-muted sm:text-xl"
        >
          Vos puffs, e-liquides et cigarettes électroniques livrés rapidement à
          Casablanca.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href={business.glovo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-black transition-transform hover:scale-[1.03]"
          >
            Commander sur Glovo
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={business.phoneTel}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-base font-semibold text-fg transition-colors hover:border-white/35"
          >
            <Phone className="h-5 w-5" />
            Nous appeler
          </a>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <AnimatedStat value={30} suffix=" min" label="Livraison rapide" />
          <AnimatedStat
            value={100}
            suffix="%"
            label="Produits authentiques"
          />
          <AnimatedStat value={7} suffix="j/7" label="Service client réactif" />
        </div>
      </div>
    </section>
  );
}
