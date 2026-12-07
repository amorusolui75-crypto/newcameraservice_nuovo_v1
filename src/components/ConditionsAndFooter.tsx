import { motion } from 'motion/react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { GENERAL_CONDITIONS, LAB_CONTACT, OPENING_HOURS } from '../data/laboratoryData';

export function ConditionsAndFooter() {
  return (
    <>
      {/* General Conditions Section (Dark Optical Lab Theme) */}
      <section id="condizioni" className="border-b border-white/8 bg-[#0A0B0D] py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#DC2626]">Trasparenza operativa</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                Condizioni Generali
              </h2>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 text-sm leading-relaxed text-[#A1A7B3]"
              >
                Norme applicate a tutte le lavorazioni, i preventivi e la presa in carico presso il
                laboratorio di Nova Milanese.
              </motion.p>
            </div>

            <div className="lg:col-span-8">
              <ol className="divide-y divide-white/8 rounded-xl border border-white/8 bg-[#121418]">
                {GENERAL_CONDITIONS.map((condition, index) => (
                  <motion.li
                    key={condition}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-start gap-4 px-5 py-4 text-sm text-[#D1D5DB]"
                  >
                    <span className="font-mono text-xs font-semibold text-[#DC2626] mt-0.5 tabular-nums">
                      0{index + 1}.
                    </span>
                    <span className="leading-relaxed">{condition}</span>
                  </motion.li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact & Quiet Footer */}
      <footer id="contatti" className="bg-[#08090B] py-14 text-white">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-10 border-b border-white/8 pb-12 md:grid-cols-12">
            {/* Brand & Address */}
            <div className="md:col-span-4">
              <div className="font-display text-lg font-bold text-white">
                {LAB_CONTACT.businessName}
              </div>
              <p className="mt-1 text-xs text-[#9CA3AF]">
                di {LAB_CONTACT.owner} — Assistenza Tecnica Specializzata
              </p>
              <div className="mt-4 flex items-start gap-2 text-sm text-[#D1D5DB]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                <div>
                  <div>{LAB_CONTACT.address}</div>
                  <div>{LAB_CONTACT.cityZip}</div>
                </div>
              </div>
            </div>

            {/* Direct Contacts */}
            <div className="md:col-span-4">
              <div className="text-xs font-semibold text-white">Contatti diretti</div>
              <ul className="mt-3 space-y-2.5 text-sm text-[#A1A7B3]">
                <li>
                  <a
                    href={LAB_CONTACT.phoneHref}
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                    <span className="font-mono tabular-nums">{LAB_CONTACT.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={LAB_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                    <span>WhatsApp Laboratorio</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${LAB_CONTACT.email}`}
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                    <span className="font-mono">{LAB_CONTACT.email}</span>
                  </a>
                </li>
                <li className="text-xs text-[#9CA3AF]">
                  PEC: <span className="font-mono text-[#D1D5DB]">{LAB_CONTACT.pec}</span>
                </li>
              </ul>
            </div>

            {/* Hours Summary */}
            <div className="md:col-span-4">
              <div className="text-xs font-semibold text-white">Orari di apertura</div>
              <dl className="mt-3 space-y-1.5 text-xs text-[#A1A7B3]">
                {OPENING_HOURS.slice(0, 5).map((row) => (
                  <div key={row.day} className="flex justify-between gap-2">
                    <dt>{row.day}</dt>
                    <dd className="font-mono tabular-nums text-[#D1D5DB]">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {LAB_CONTACT.businessName} di {LAB_CONTACT.owner}. Tutti
              i diritti riservati.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#servizi" className="hover:text-white">
                Servizi
              </a>
              <a href="#listino" className="hover:text-white">
                Listino
              </a>
              <a href="#spedizione" className="hover:text-white">
                Spedizione
              </a>
              <a href="#recensioni" className="hover:text-white">
                Recensioni
              </a>
              <a href="#faq" className="hover:text-white">
                FAQ Errori
              </a>
              <a href="#condizioni" className="hover:text-white">
                Condizioni Generali
              </a>
            </div>
          </div>
        </motion.div>
      </footer>
    </>
  );
}
