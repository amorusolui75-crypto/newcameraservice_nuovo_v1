import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LAB_CONTACT } from '../data/laboratoryData';

export function WhatsAppFloatingButton() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href={LAB_CONTACT.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contattaci su WhatsApp — New Camera Service"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{
        opacity: 1,
        y: isHovered ? -2 : [0, -6, 0],
        scale: isHovered ? 1.1 : [1, 1.04, 1],
      }}
      transition={{
        opacity: { duration: 0.35, delay: 0.3 },
        y: isHovered
          ? { duration: 0.2, ease: 'easeOut' }
          : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
        scale: isHovered
          ? { type: 'spring', stiffness: 360, damping: 22 }
          : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
      }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] p-3 text-white shadow-[0_10px_30px_rgba(37,211,102,0.38)] ring-2 ring-white/25 transition-colors hover:bg-[#20BD5A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
    >
      <AnimatePresence initial={false}>
        {isHovered && (
          <motion.span
            initial={{ width: 0, opacity: 0, marginLeft: 0 }}
            animate={{ width: 'auto', opacity: 1, marginLeft: 6 }}
            exit={{ width: 0, opacity: 0, marginLeft: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden whitespace-nowrap font-display text-sm font-semibold tracking-tight text-white"
          >
            Contattaci
          </motion.span>
        )}
      </AnimatePresence>

      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 shrink-0 fill-current"
        aria-hidden="true"
      >
        <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.73a12.74 12.74 0 0 0 6.33 1.68h.01c7.06 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.64-3.75-9.06A12.71 12.71 0 0 0 16.01 3.2Zm7.45 18.21c-.31.88-1.82 1.69-2.53 1.79-.65.1-1.47.14-2.38-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.47-6.47-5.72-.19-.25-1.54-2.05-1.54-3.91 0-1.86.97-2.77 1.32-3.15.34-.38.75-.48 1-.48h.72c.23 0 .54-.09.84.64.31.75 1.06 2.6 1.15 2.79.1.19.16.41.03.66-.12.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.39-.17.77.22.38.99 1.63 2.13 2.64 1.47 1.31 2.7 1.72 3.08 1.91.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.25-.38.51-.31.85-.19.35.13 2.2 1.04 2.58 1.23.38.19.63.28.72.44.09.16.09.91-.22 1.79Z" />
      </svg>
    </motion.a>
  );
}
