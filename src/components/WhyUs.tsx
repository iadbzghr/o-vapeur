"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Truck, Layers, Headphones } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";

type Feature = { title: string; description: string; icon: LucideIcon };

const features: Feature[] = [
  {
    title: "Produits authentiques",
    description: "Uniquement des marques originales et certifiées, sans contrefaçon.",
    icon: ShieldCheck,
  },
  {
    title: "Livraison rapide",
    description: "Recevez votre commande chez vous à Casablanca en un temps record via Glovo.",
    icon: Truck,
  },
  {
    title: "Large choix",
    description: "Puffs, e-liquides, pods et accessoires : tout au même endroit.",
    icon: Layers,
  },
  {
    title: "Service professionnel",
    description: "Une équipe réactive et de bon conseil pour vous accompagner.",
    icon: Headphones,
  },
];

export default function WhyUs() {
  return (
    <section className="relative bg-bg-soft/40 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Pourquoi nous choisir"
          title={
            <>
              L&apos;expérience <span className="text-accent">O Vapeur</span>
            </>
          }
          subtitle="Une boutique pensée pour la qualité, la rapidité et votre satisfaction."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-3xl border border-white/10 bg-bg p-6 transition-all hover:border-accent/40 hover:glow-ring"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-black">
                  <Icon className="h-7 w-7" strokeWidth={1.6} />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
