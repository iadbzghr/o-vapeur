"use client";

import { motion } from "framer-motion";
import { Cigarette, Droplet, Wind, Battery, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { business } from "@/lib/site";
import SectionHeading from "./SectionHeading";

type Product = {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
};

const products: Product[] = [
  {
    title: "Puffs",
    description:
      "Puffs jetables aux saveurs intenses, prêtes à l'emploi pour une expérience sans effort.",
    icon: Wind,
    gradient: "from-emerald-500/25 to-teal-500/5",
  },
  {
    title: "Cigarettes électroniques",
    description:
      "Pods et mods performants des plus grandes marques pour vapoter en toute liberté.",
    icon: Cigarette,
    gradient: "from-green-400/25 to-emerald-600/5",
  },
  {
    title: "E-liquides",
    description:
      "Un large choix d'e-liquides, du fruité au gourmand, en plusieurs taux de nicotine.",
    icon: Droplet,
    gradient: "from-lime-400/25 to-green-500/5",
  },
  {
    title: "Accessoires",
    description:
      "Résistances, batteries, chargeurs et tout le nécessaire pour votre matériel.",
    icon: Battery,
    gradient: "from-teal-400/25 to-emerald-500/5",
  },
];

export default function Products() {
  return (
    <section id="produits" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Nos produits"
          title={
            <>
              Tout pour <span className="text-accent">vapoter</span>
            </>
          }
          subtitle="Une sélection premium de produits authentiques, disponibles à la livraison via Glovo."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => {
            const Icon = product.icon;
            return (
              <motion.article
                key={product.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-bg-soft p-6 transition-colors hover:border-accent/40"
              >
                <div
                  className={`relative mb-6 flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${product.gradient}`}
                >
                  <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
                  <Icon
                    className="h-16 w-16 text-accent transition-transform duration-500 group-hover:scale-110"
                    strokeWidth={1.4}
                  />
                </div>

                <h3 className="font-display text-xl font-bold">{product.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">
                  {product.description}
                </p>

                <a
                  href={business.glovo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-black"
                >
                  Commander sur Glovo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
