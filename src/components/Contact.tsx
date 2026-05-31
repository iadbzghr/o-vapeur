"use client";

import { Phone, MapPin, ExternalLink } from "lucide-react";
import { business } from "@/lib/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 bg-bg-soft/40 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Venez nous <span className="text-accent">trouver</span>
            </>
          }
          subtitle="Une question ? Appelez-nous ou retrouvez-nous sur Google Maps."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal className="flex flex-col justify-center rounded-3xl border border-white/10 bg-bg p-8">
            <h3 className="font-display text-2xl font-bold">{business.name}</h3>
            <p className="mt-2 text-fg-muted">{business.tagline}</p>

            <div className="mt-8 flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-fg-muted">
                    Téléphone
                  </p>
                  <a
                    href={business.phoneTel}
                    className="text-lg font-semibold transition-colors hover:text-accent"
                  >
                    {business.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-fg-muted">
                    Ville
                  </p>
                  <p className="text-lg font-semibold">{business.city}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={business.phoneTel}
                className="btn-glow inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold text-black transition-transform hover:scale-[1.02]"
              >
                <Phone className="h-5 w-5" />
                Appeler maintenant
              </a>
              <a
                href={business.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-base font-semibold text-fg transition-colors hover:border-white/35"
              >
                <ExternalLink className="h-5 w-5" />
                Ouvrir Google Maps
              </a>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="overflow-hidden rounded-3xl border border-white/10 bg-bg"
          >
            <iframe
              src={business.mapsEmbed}
              title="Localisation O Vapeur sur Google Maps"
              className="h-full min-h-[340px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
