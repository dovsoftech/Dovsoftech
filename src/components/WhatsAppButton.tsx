"use client";

import { motion, useReducedMotion } from "framer-motion";
import { whatsappLink } from "@/lib/site";

export default function WhatsAppButton() {
  const reduced = useReducedMotion();

  return (
    <motion.a
      href={whatsappLink("Bonjour DovSofTech, j'aimerais un renseignement.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      initial={false}
      animate={
        reduced
          ? undefined
          : {
              scale: [1, 1.06, 1],
              transition: {
                scale: { repeat: Infinity, repeatDelay: 5, duration: 0.6 },
              },
            }
      }
      whileHover={reduced ? undefined : { scale: 1.12 }}
      whileTap={{ scale: 0.94 }}
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M16.04 4c-6.63 0-12 5.36-12 11.97 0 2.11.56 4.17 1.62 5.98L4 28l6.2-1.62a12.06 12.06 0 0 0 5.84 1.5h.01c6.62 0 11.99-5.36 11.99-11.97S22.66 4 16.04 4Zm0 21.7h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.74.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.27c0-5.49 4.48-9.95 9.99-9.95a9.94 9.94 0 0 1 9.99 9.95c0 5.49-4.49 9.9-10.06 9.9Zm5.48-7.46c-.3-.15-1.78-.88-2.05-.98-.28-.1-.48-.15-.68.15-.2.3-.8.98-.98 1.18-.18.2-.36.22-.66.08-.3-.15-1.28-.48-2.43-1.51a9.1 9.1 0 0 1-1.68-2.1c-.18-.3-.02-.47.13-.62.14-.14.3-.36.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.63-.92-2.23-.24-.58-.49-.5-.67-.51h-.58c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z" />
      </svg>
    </motion.a>
  );
}
