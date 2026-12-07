import { useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  LAB_ASSETS,
  PRICE_LIST,
  SERVICE_CAPABILITIES,
  type ServicePresetId,
} from '../data/laboratoryData';
import {
  LensOpticsGraphic,
  SensorDiagnosticGraphic,
  ShutterAndBodyGraphic,
} from './OpticalGraphics';

interface ServicesAndPricingProps {
  onSelectService: (preset: ServicePresetId) => void;
}

const REVEAL_PROPS = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

function ScrollEnlargeGraphic({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });
  const rawScale = useTransform(scrollYProgress, [0, 1], [0.88, 1.04]);
  const smoothScale = useSpring(rawScale, {
    stiffness: 170,
    damping: 26,
    mass: 0.7,
  });

  return (
    <div ref={containerRef} className="py-1">
      <motion.div
        style={prefersReduced ? undefined : { scale: smoothScale }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ServicesAndPricing({ onSelectService }: ServicesAndPricingProps) {
  const [elementsError, setElementsError] = useState(false);

  return (
    <>
      {/* Services & Interactive Optical Schematics (Dark Lab Theme) */}
      <section id="servizi" className="border-b border-white/8 bg-[#0D0F13] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...REVEAL_PROPS}
            className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4 }}
                className="text-xs font-medium text-[#DC2626]"
              >
                Competenze di laboratorio
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance"
              >
                Assistenza tecnica specializzata al sistema Canon
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="mt-3 text-sm leading-relaxed text-[#A1A7B3] sm:text-base"
              >
                Ogni intervento segue procedure di diagnosi strumentale, sostituzione con parti
                originali e collaudo finale prima della riconsegna. Esplora gli schemi interattivi
                qui sotto per visualizzare le aree di intervento.
              </motion.p>
            </div>

            {!elementsError && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="lg:col-span-5"
              >
                <div className="overflow-hidden rounded-xl border border-white/12 bg-[#121418] shadow-lg">
                  <img
                    src={LAB_ASSETS.opticalElements}
                    alt="Banco tecnico di laboratorio con obiettivi fotografici, calibri e attrezzatura di precisione"
                    referrerPolicy="no-referrer"
                    onError={() => setElementsError(true)}
                    className="h-48 w-full object-cover object-center sm:h-56"
                  />
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* 3 Illustrated Capability Blocks with Progressive Scroll Enlargement on Graphics */}
          <div className="mt-10 space-y-7">
            {/* 01. Bodies + Interactive Shutter/AF/IBIS Schematic */}
            <motion.div
              {...REVEAL_PROPS}
              className="grid grid-cols-1 items-center gap-6 rounded-xl border border-white/8 bg-[#121418] p-6 transition-colors hover:border-white/16 sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                  {SERVICE_CAPABILITIES[0].number} {SERVICE_CAPABILITIES[0].title}
                </h3>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.06 }}
                  className="mt-3 text-sm leading-relaxed text-[#A1A7B3]"
                >
                  {SERVICE_CAPABILITIES[0].description}
                </motion.p>
                <ul className="mt-5 space-y-2 border-t border-white/8 pt-4 text-sm text-[#D1D5DB]">
                  {SERVICE_CAPABILITIES[0].details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#DC2626] select-none">
                        —
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-6">
                <ScrollEnlargeGraphic>
                  <ShutterAndBodyGraphic />
                </ScrollEnlargeGraphic>
              </div>
            </motion.div>

            {/* 02. Lenses + Interactive Lens & Diaphragm Schematic */}
            <motion.div
              {...REVEAL_PROPS}
              className="grid grid-cols-1 items-center gap-6 rounded-xl border border-white/8 bg-[#121418] p-6 transition-colors hover:border-white/16 sm:p-8 lg:grid-cols-12"
            >
              <div className="order-2 lg:order-1 lg:col-span-6">
                <ScrollEnlargeGraphic>
                  <LensOpticsGraphic />
                </ScrollEnlargeGraphic>
              </div>
              <div className="order-1 lg:order-2 lg:col-span-6">
                <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                  {SERVICE_CAPABILITIES[1].number} {SERVICE_CAPABILITIES[1].title}
                </h3>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.06 }}
                  className="mt-3 text-sm leading-relaxed text-[#A1A7B3]"
                >
                  {SERVICE_CAPABILITIES[1].description}
                </motion.p>
                <ul className="mt-5 space-y-2 border-t border-white/8 pt-4 text-sm text-[#D1D5DB]">
                  {SERVICE_CAPABILITIES[1].details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#DC2626] select-none">
                        —
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* 03. Sensor Cleaning & Diagnostics + Interactive FF/APS-C Sweep Schematic */}
            <motion.div
              {...REVEAL_PROPS}
              className="grid grid-cols-1 items-center gap-6 rounded-xl border border-white/8 bg-[#121418] p-6 transition-colors hover:border-white/16 sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                  {SERVICE_CAPABILITIES[2].number} {SERVICE_CAPABILITIES[2].title}
                </h3>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.06 }}
                  className="mt-3 text-sm leading-relaxed text-[#A1A7B3]"
                >
                  {SERVICE_CAPABILITIES[2].description}
                </motion.p>
                <ul className="mt-5 space-y-2 border-t border-white/8 pt-4 text-sm text-[#D1D5DB]">
                  {SERVICE_CAPABILITIES[2].details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#DC2626] select-none">
                        —
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-6">
                <ScrollEnlargeGraphic>
                  <SensorDiagnosticGraphic />
                </ScrollEnlargeGraphic>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Price List Section */}
      <section
        id="listino"
        className="border-b border-white/8 bg-[#0A0B0D] py-16 text-white lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...REVEAL_PROPS}
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="text-xs font-medium text-[#DC2626]">Listino prezzi aggiornato</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
                Tariffe trasparenti, IVA inclusa.
              </h2>
            </div>
            <p className="text-xs text-[#9CA3AF]">
              Seleziona una voce per precompilare il servizio nel modulo di presa in carico.
            </p>
          </motion.div>

          <motion.div
            {...REVEAL_PROPS}
            className="mt-8 divide-y divide-white/8 overflow-hidden rounded-xl border border-white/10 bg-[#121418]"
          >
            {PRICE_LIST.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center sm:p-6"
              >
                <div className="max-w-2xl">
                  <h3 className="font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#A1A7B3]">{item.subtitle}</p>
                </div>

                <div className="flex items-center justify-between gap-6 sm:justify-end shrink-0">
                  <div className="text-left sm:text-right">
                    <div className="font-mono text-lg font-semibold text-white tabular-nums">
                      {item.priceLabel}
                    </div>
                    <div className="text-xs text-[#9CA3AF]">{item.vatNote}</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(item.id)}
                    className="liquid-glass-button inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#F87171]/70 hover:bg-[#DC2626]/35 hover:shadow-[0_0_22px_rgba(239,68,68,0.45)] focus-visible:outline-2 focus-visible:outline-[#DC2626]"
                  >
                    Seleziona
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
