"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionHeading from "./SectionHeading";

type Review = { quote: string; author: string };

const reviews: Review[] = [
  {
    quote: "Livraison rapide et service impeccable.",
    author: "Yassine B.",
  },
  {
    quote: "Beaucoup de choix et produits de qualité.",
    author: "Salma E.",
  },
  {
    quote: "Ma boutique de vape préférée à Casablanca.",
    author: "Mehdi K.",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-accent text-accent" />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="relative bg-bg-soft/40 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Avis clients"
          title={
            <>
              Ils nous font <span className="text-accent">confiance</span>
            </>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.map((review, i) => (
            <motion.figure
              key={review.author}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-3xl border border-white/10 bg-bg p-7"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-accent/20" />
              <Stars />
              <blockquote className="mt-4 text-lg font-medium leading-relaxed">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 font-display text-sm font-bold text-accent">
                  {review.author.charAt(0)}
                </span>
                <span className="text-sm font-medium text-fg-muted">
                  {review.author}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
