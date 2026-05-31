"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { business } from "@/lib/site";
import SectionHeading from "./SectionHeading";

type Item = { question: string; answer: string };

const items: Item[] = [
  {
    question: "Quels produits proposez-vous ?",
    answer:
      "Nous proposons des puffs, des cigarettes électroniques (pods et mods), une large gamme d'e-liquides ainsi que tous les accessoires : résistances, batteries et chargeurs.",
  },
  {
    question: "Livrez-vous à domicile ?",
    answer:
      "Oui, nous livrons à domicile partout à Casablanca via Glovo, rapidement et en toute simplicité.",
  },
  {
    question: "Comment commander ?",
    answer:
      "Cliquez sur l'un des boutons « Commander sur Glovo » du site pour passer commande en ligne, ou appelez-nous directement au " +
      business.phoneDisplay +
      ".",
  },
  {
    question: "Où êtes-vous situés ?",
    answer:
      "Notre boutique O Vapeur se trouve à Casablanca, au Maroc. Retrouvez-nous facilement via le lien Google Maps en bas de page.",
  },
];

function FaqRow({ item, index }: { item: Item; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="overflow-hidden rounded-2xl border border-white/10 bg-bg-soft"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-display text-base font-semibold sm:text-lg">
          {item.question}
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-accent transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="px-5 pb-5 text-sm leading-relaxed text-fg-muted sm:text-base">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Faq() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Questions <span className="text-accent">fréquentes</span>
            </>
          }
        />
        <div className="mt-12 flex flex-col gap-3">
          {items.map((item, i) => (
            <FaqRow key={item.question} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
