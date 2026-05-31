"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { business } from "@/lib/site";

export default function FloatingButtons() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
        >
          <a
            href={business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contacter sur WhatsApp"
            className="flex items-center justify-center rounded-full bg-[#25D366] p-3.5 text-white shadow-lg shadow-black/40 transition-transform hover:scale-110"
          >
            <MessageCircle className="h-6 w-6" />
          </a>
          <a
            href={business.phoneTel}
            aria-label="Appeler O Vapeur"
            className="flex items-center justify-center rounded-full bg-white p-3.5 text-black shadow-lg shadow-black/40 transition-transform hover:scale-110"
          >
            <Phone className="h-6 w-6" />
          </a>
          <a
            href={business.glovo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Commander sur Glovo"
            className="btn-glow flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold text-black shadow-lg shadow-black/40 transition-transform hover:scale-105"
          >
            Glovo
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
