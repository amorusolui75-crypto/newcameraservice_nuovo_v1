import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, ExternalLink, MapPin, PackageCheck, Truck } from 'lucide-react';
import { LAB_ASSETS, LAB_CONTACT, OPENING_HOURS } from '../data/laboratoryData';
import { GlsRouteGraphic } from './OpticalGraphics';

interface ShippingSectionProps {
  onGoToIntakeForm: (preferredDelivery: 'sede' | 'gls') => void;
}

export function ShippingSection({ onGoToIntakeForm }: ShippingSectionProps) {
  const [storefrontError, setStorefrontError] = useState(false);

  return (
    <section
      id="spedizione"
      className="border-b border-white/8 bg-[#0D0F13] py-16 text-white lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium text-[#DC2626]">Logistica e consegna</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
            Spedizione assicurata con corriere GLS o consegna in laboratorio.
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 text-sm leading-relaxed text-[#A1A7B3] sm:text-base"
          >
            Puoi consegnare la tua attrezzatura direttamente a Nova Milanese oppure richiedere il
            ritiro e la riconsegna a domicilio tramite corriere espresso assicurato GLS in tutta
            Italia.
          </motion.p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* GLS Insured Shipping Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-lg border border-white/8 bg-[#121418] p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-white/8 pb-4">
                <div className="flex items-center gap-2.5">
                  <Truck className="h-5 w-5 text-[#DC2626]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Spedizione con Corriere GLS Assicurato
                  </h3>
                </div>
                <span className="font-mono text-sm font-semibold text-white tabular-nums">
                  € 16,00 / tratta
                </span>
              </div>

              <GlsRouteGraphic />

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-md border border-white/8 bg-[#0E1014] p-3.5">
                  <div className="font-mono text-base font-semibold text-white tabular-nums">
                    € 16,00
                  </div>
                  <div className="mt-0.5 text-xs text-[#9CA3AF]">Tariffa fissa a tratta</div>
                </div>
                <div className="rounded-md border border-white/8 bg-[#0E1014] p-3.5">
                  <div className="font-mono text-base font-semibold text-white tabular-nums">
                    Fino a 3 kg
                  </div>
                  <div className="mt-0.5 text-xs text-[#9CA3AF]">Peso massimo collo</div>
                </div>
                <div className="rounded-md border border-white/8 bg-[#0E1014] p-3.5">
                  <div className="font-mono text-base font-semibold text-white tabular-nums">
                    € 1.500,00
                  </div>
                  <div className="mt-0.5 text-xs text-[#9CA3AF]">Copertura assicurativa</div>
                </div>
              </div>

              <h4 className="mt-6 text-sm font-semibold text-white">
                Istruzioni obbligatorie prima di spedire il pacco
              </h4>
              <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A1A7B3]">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#DC2626] mt-0.5">01.</span>
                  <span>
                    Scarica e stampa il{' '}
                    <strong className="text-white">
                      Modulo Invio Prodotto in Riparazione (PDF)
                    </strong>
                    , compilalo a lettere maiuscole e inseriscilo all’interno del pacco.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#DC2626] mt-0.5">02.</span>
                  <span>
                    Imballa con cura corpo macchina e obiettivo utilizzando materiale antiurto
                    adeguato per prevenire danni durante il trasporto.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#DC2626] mt-0.5">03.</span>
                  <span>
                    Non inserire batterie, schede di memoria, cavi o manuali, salvo quando
                    strettamente collegati al problema riscontrato.
                  </span>
                </li>
              </ol>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/8 pt-5">
              <a
                href={LAB_ASSETS.shippingFormPdf}
                download="Modulo_Invio_Prodotto_NewCameraService.pdf"
                className="liquid-glass-button inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-white/35 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
              >
                <Download className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                Scarica Modulo Invio Prodotto (PDF)
              </a>
            </div>
          </motion.div>

          {/* In-Person Drop-Off with Storefront Photo & Opening Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-lg border border-white/8 bg-[#121418] p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-2.5 border-b border-white/8 pb-4">
                <MapPin className="h-5 w-5 text-[#DC2626]" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-white">
                  Consegna di persona in sede
                </h3>
              </div>

              {!storefrontError && (
                <div className="relative mt-4 h-40 overflow-hidden rounded-md border border-white/10 bg-[#0E1014]">
                  <img
                    src={LAB_ASSETS.storefrontPhoto}
                    alt="Ingresso del laboratorio New Camera Service a Nova Milanese"
                    referrerPolicy="no-referrer"
                    onError={() => setStorefrontError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              )}

              <div className="mt-4 text-sm text-[#D1D5DB]">
                <p className="font-semibold text-white">{LAB_CONTACT.businessName}</p>
                <p className="mt-1 text-[#A1A7B3]">
                  {LAB_CONTACT.address} — {LAB_CONTACT.cityZip}
                </p>
                <a
                  href={LAB_CONTACT.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-red-glass-btn mt-3.5 inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                >
                  <MapPin className="h-4 w-4 text-white" aria-hidden="true" />
                  <span>Apri indicazioni su Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-85" aria-hidden="true" />
                </a>
              </div>

              <h4 className="mt-6 text-xs font-semibold text-[#D1D5DB]">
                Orari di apertura laboratorio
              </h4>
              <dl className="mt-3 divide-y divide-white/8 border-t border-white/8 text-xs sm:text-sm">
                {OPENING_HOURS.map((row) => (
                  <div key={row.day} className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-[#D1D5DB]">{row.day}</dt>
                    <dd className="font-mono text-[#A1A7B3] tabular-nums text-right">
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>

        {/* Bottom Link to Repair Request & Intake Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="liquid-glass-surface mt-8 flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <PackageCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" aria-hidden="true" />
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                Pronto per inviare o consegnare la tua attrezzatura fotografica?
              </h3>
              <p className="mt-1 text-sm text-[#B8BEC9]">
                Compila la scheda guidata di richiesta riparazione e presa in carico scegliendo
                tra consegna in sede o spedizione GLS.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onGoToIntakeForm('gls')}
            className="liquid-red-glass-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            Vai alla Richiesta Riparazione
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
