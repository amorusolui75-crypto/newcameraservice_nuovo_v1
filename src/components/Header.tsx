import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { LAB_ASSETS } from '../data/laboratoryData';

interface HeaderProps {
  onNavigateToForm: () => void;
}

const NAV_LINKS = [
  { href: '#servizi', label: 'Servizi' },
  { href: '#listino', label: 'Listino' },
  { href: '#spedizione', label: 'Spedizione' },
  { href: '#recensioni', label: 'Recensioni' },
  { href: '#faq', label: 'FAQ Errori' },
  { href: '#contatti', label: 'Contatti' },
];

export function Header({ onNavigateToForm }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onNavigateToForm();
  };

  return (
    <header className="sticky top-2 z-40 px-2.5 sm:top-2.5 sm:px-4">
      {/* SVG Optical Refraction Filter for Apple Liquid Glass Distortion */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="apple-liquid-glass" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.025"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="2.5" result="smoothNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="smoothNoise"
              scale="14"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="relative w-full rounded-2xl">
        {/* Liquid Glass Frosted & Refracted Backdrop Layer */}
        <div
          aria-hidden="true"
          className="liquid-glass-backdrop pointer-events-none absolute inset-0 rounded-2xl"
        />

        {/* Specular Glass Highlight Arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-white/55 to-transparent"
        />

        {/* Animated Red Luminous Edge Trail (Crisp Ring + Soft Glow) */}
        <div
          aria-hidden="true"
          className="liquid-red-border-ring pointer-events-none absolute inset-0 rounded-2xl p-[1.5px]"
        />
        <div
          aria-hidden="true"
          className="liquid-red-border-ring pointer-events-none absolute -inset-px rounded-2xl p-[2.5px] opacity-70 blur-[4px]"
        />

        {/* Foreground Content (3-Zone Top Bar Contract) */}
        <div className="relative z-10 flex h-16 items-center justify-between gap-8 px-5 sm:h-[72px] sm:px-7">
          {/* Zone 1: Transparent Official Logo (slightly larger than text) + Brand Wordmark */}
          <a
            href="#"
            className="flex items-center gap-3 font-display text-[15px] font-bold tracking-tight text-white whitespace-nowrap shrink-0 sm:text-base focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
          >
            <img
              src={LAB_ASSETS.shopLogo}
              alt=""
              className="h-10 w-auto shrink-0 object-contain drop-shadow-[0_0_2px_rgba(255,255,255,0.45)] sm:h-11"
            />
            <span>New Camera Service</span>
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Navigazione principale"
            className="hidden md:flex items-center gap-8 text-[14.5px] font-medium text-[#D1D5DB]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#EF4444] after:transition-all after:duration-150 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action on desktop + mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCtaClick}
              className="liquid-red-glass-btn hidden sm:inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              Richiedi Assistenza
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Chiudi menu' : 'Apri menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white md:hidden hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-[#DC2626]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Accent Inside Bottom Edge */}
        <div className="relative z-10 mx-4 overflow-hidden rounded-full">
          <motion.div
            style={{ scaleX, transformOrigin: '0% 50%' }}
            className="h-[1.5px] w-full bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-white/70"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Liquid Glass Mobile Drawer */}
      {mobileOpen && (
        <div className="liquid-glass-backdrop relative mt-2 w-full rounded-2xl border border-white/15 p-3 md:hidden">
          <nav aria-label="Menu mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium text-[#E5E7EB] hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCtaClick}
              className="liquid-red-glass-btn mt-1.5 flex min-h-[44px] w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
            >
              Richiedi Assistenza
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
