import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Camera } from 'lucide-react';
import { HERO_METRICS, LAB_ASSETS, LAB_CONTACT } from '../data/laboratoryData';

interface HeroSectionProps {
  onStartRequest: () => void;
}

interface TypewriterTextProps {
  text: string;
  start: boolean;
  delayMs?: number;
  speedMs?: number;
}

function TypewriterText({ text, start, delayMs = 0, speedMs = 24 }: TypewriterTextProps) {
  const prefersReduced = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(prefersReduced ? text.length : 0);

  useEffect(() => {
    if (prefersReduced) {
      setVisibleCount(text.length);
      return;
    }
    if (!start) return;

    let intervalId: ReturnType<typeof setInterval> | null = null;
    const timeoutId = setTimeout(() => {
      let current = 0;
      intervalId = setInterval(() => {
        current += 1;
        setVisibleCount(current);
        if (current >= text.length && intervalId) {
          clearInterval(intervalId);
          intervalId = null;
        }
      }, speedMs);
    }, delayMs);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [start, text, delayMs, speedMs, prefersReduced]);

  const isTyping = start && visibleCount < text.length && !prefersReduced;

  return (
    <span className="relative inline">
      <span>{text.slice(0, visibleCount)}</span>
      {isTyping && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[0.95em] w-[2px] translate-y-[1px] animate-pulse bg-[#EF4444]"
        />
      )}
    </span>
  );
}

export function HeroSection({ onStartRequest }: HeroSectionProps) {
  const [workbenchError, setWorkbenchError] = useState(false);
  const [storefrontError, setStorefrontError] = useState(false);
  const prefersReduced = useReducedMotion();

  const kpiRef = useRef<HTMLDivElement | null>(null);
  const kpiInView = useInView(kpiRef, { once: true, amount: 0.3 });

  const { scrollY } = useScroll();
  const rawHeadingScale = useTransform(scrollY, [0, 340], [1, 0.68]);
  const smoothHeadingScale = useSpring(rawHeadingScale, {
    stiffness: 180,
    damping: 26,
    mass: 0.6,
  });

  return (
    <section className="relative overflow-hidden border-b border-white/8 bg-[#0A0B0D]">
      {/* Real Storefront Atmospheric Backdrop */}
      {!storefrontError && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={LAB_ASSETS.storefrontPhoto}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setStorefrontError(true)}
            className="h-full w-full object-cover object-center opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0B0D] via-[#0A0B0D]/90 to-[#0A0B0D]/76" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0B0D]/55 via-transparent to-[#0A0B0D]" />
        </div>
      )}

      {/* Subtle Optical Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Extremely Large Hero Title that smoothly scales down on scroll */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-xs font-medium tracking-wide text-[#B8BEC9]">
              Nova Milanese (MB) <span aria-hidden="true" className="mx-1.5 text-white/30">·</span>{' '}
              Laboratorio Indipendente Specializzato
            </p>

            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : { scale: smoothHeadingScale, transformOrigin: 'left top' }
              }
              className="mt-4 will-change-transform"
            >
              <h1 className="max-w-3xl text-balance font-display text-[clamp(2.85rem,6.2vw,5.1rem)] font-bold leading-[1.02] tracking-tight text-white">
                Assistenza tecnica specializzata{' '}
                <span className="canon-glow-text relative inline-block">Canon.</span>
              </h1>
            </motion.div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                onClick={onStartRequest}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="liquid-red-glass-btn inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                Richiedi Riparazione
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>

              <motion.a
                href="#listino"
                whileHover={{ y: -2 }}
                className="liquid-glass-button inline-flex min-h-[46px] items-center rounded-xl px-5 py-3 text-sm font-medium text-[#F3F4F6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/35 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Consulta Listino
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: Real Repair Photo (NO captions) with Animated Optical Ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <motion.svg
              viewBox="0 0 200 200"
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -right-10 -top-10 hidden h-56 w-56 opacity-20 lg:block"
            >
              <circle
                cx="100"
                cy="100"
                r="92"
                fill="none"
                stroke="#F8FAFC"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
              <circle
                cx="100"
                cy="100"
                r="76"
                fill="none"
                stroke="#DC2626"
                strokeWidth="1.2"
                strokeDasharray="18 12"
              />
            </motion.svg>

            <div className="liquid-glass-surface relative h-full min-h-[260px] overflow-hidden rounded-2xl p-1.5">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#121418]">
                {!workbenchError ? (
                  <img
                    src={LAB_ASSETS.heroWorkbench}
                    alt="Tecnico durante la riparazione di una fotocamera sul banco di laboratorio"
                    referrerPolicy="no-referrer"
                    onError={() => setWorkbenchError(true)}
                    className="h-full w-full object-cover object-center lg:h-full"
                  />
                ) : (
                  <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-[#121418] p-8 text-center">
                    <Camera className="h-10 w-10 text-[#DC2626]" aria-hidden="true" />
                  </div>
                )}

                {/* Animated Viewfinder Focus Brackets */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-3 border border-white/15"
                >
                  <span className="absolute -left-px -top-px h-3.5 w-3.5 border-l-2 border-t-2 border-[#DC2626]" />
                  <span className="absolute -right-px -top-px h-3.5 w-3.5 border-r-2 border-t-2 border-[#DC2626]" />
                  <span className="absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2 border-[#DC2626]" />
                  <span className="absolute -bottom-px -right-px h-3.5 w-3.5 border-b-2 border-r-2 border-[#DC2626]" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Technical KPI Strip with Scroll-Triggered Typewriter Effect */}
        <motion.div
          ref={kpiRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-4"
        >
          {HERO_METRICS.map((item, idx) => (
            <div
              key={item.label}
              className="min-h-[94px] bg-[#111317]/95 px-5 py-5 transition-colors hover:bg-[#171B22]"
            >
              <div className="font-mono text-xl font-semibold tracking-tight text-white tabular-nums sm:text-2xl">
                <TypewriterText
                  text={item.value}
                  start={kpiInView}
                  delayMs={idx * 140}
                  speedMs={34}
                />
              </div>
              <div className="mt-1.5 text-xs font-medium text-[#9CA3AF]">
                <TypewriterText
                  text={item.label}
                  start={kpiInView}
                  delayMs={idx * 140 + 220}
                  speedMs={18}
                />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Box-Free High-Impact Editorial Statement Below KPI Box */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 max-w-5xl"
        >
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left center' }}
            className="mb-5 h-[2px] w-24 bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-transparent"
          />

          <p className="font-display text-xl font-medium leading-[1.45] tracking-tight text-[#D1D5DB] sm:text-2xl md:text-[1.65rem]">
            Laboratorio indipendente guidato da{' '}
            <span className="font-bold text-white underline decoration-[#DC2626] decoration-2 underline-offset-4">
              {LAB_CONTACT.owner}
            </span>
            . Riparazioni meccaniche ed elettroniche su corpi{' '}
            <span className="font-semibold text-white">Reflex, Mirrorless EOS R</span> e{' '}
            <span className="font-semibold text-white">ottiche EF ed RF</span> con{' '}
            <span className="text-[#FCA5A5] font-semibold">ricambi originali</span>,{' '}
            <span className="font-semibold text-white">pulizia sensore</span> e{' '}
            <span className="text-[#FCA5A5] font-semibold">ritiro assicurato</span> in tutta
            Italia.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
