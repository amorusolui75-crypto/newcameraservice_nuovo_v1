import { useState } from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw, Sparkles } from 'lucide-react';

/**
 * 01. Interactive & Animated Shutter / Mount / 5-Axis IBIS Schematic
 */
export function ShutterAndBodyGraphic() {
  const [activeLayer, setActiveLayer] = useState<'otturatore' | 'baionetta' | 'ibis'>(
    'otturatore'
  );
  const [shutterSpeed, setShutterSpeed] = useState<'1/4000s' | '1/60s'>('1/4000s');
  const [shutterCount, setShutterCount] = useState(14280);
  const [shutterTriggered, setShutterTriggered] = useState(false);
  const [ibisEnabled, setIbisEnabled] = useState(true);

  const handleTrigger = () => {
    if (shutterTriggered) return;
    setShutterTriggered(true);
    setShutterCount((prev) => prev + 1);
    const duration = shutterSpeed === '1/4000s' ? 320 : 620;
    setTimeout(() => setShutterTriggered(false), duration);
  };

  return (
    <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-[#0B0D11] p-4 shadow-inner">
      {/* Top Interactive Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-3">
        <span className="font-mono text-xs font-medium text-[#CBD5E1]">Banco Corpo Macchina</span>
        <div className="relative flex items-center gap-1 rounded-lg bg-white/[0.04] p-0.5">
          {(
            [
              { id: 'otturatore', label: 'Otturatore' },
              { id: 'baionetta', label: 'Baionetta' },
              { id: 'ibis', label: 'IBIS 5 Assi' },
            ] as const
          ).map((tab) => {
            const isActive = activeLayer === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveLayer(tab.id);
                  if (tab.id === 'otturatore') handleTrigger();
                }}
                className={`relative z-10 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  isActive ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="shutter-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="liquid-red-glass-btn absolute inset-0 -z-10 rounded-md"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive SVG Viewfinder & Mechanism */}
      <div className="my-3.5 flex items-center justify-center">
        <svg
          viewBox="0 0 300 160"
          className="h-40 w-full max-w-[310px] cursor-pointer"
          onClick={handleTrigger}
          role="img"
          aria-label="Grafica tecnica animata di mirino, baionetta e otturatore EOS"
        >
          <rect
            x="14"
            y="10"
            width="272"
            height="140"
            rx="8"
            fill="#0F131A"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.2"
          />

          {/* Top Calibration Ruler */}
          {[42, 78, 114, 150, 186, 222, 258].map((x) => (
            <line
              key={x}
              x1={x}
              y1="10"
              x2={x}
              y2="17"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1"
            />
          ))}

          {/* Precision EF / RF Bayonet Mount Ring */}
          <motion.circle
            cx="150"
            cy="80"
            r="52"
            fill="none"
            stroke={activeLayer === 'baionetta' ? '#EF4444' : 'rgba(255,255,255,0.2)'}
            strokeWidth={activeLayer === 'baionetta' ? '2.8' : '1.4'}
            strokeDasharray={activeLayer === 'baionetta' ? '18 7' : 'none'}
            animate={{ rotate: activeLayer === 'baionetta' ? 360 : 0 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '150px', originY: '80px' }}
          />
          <circle
            cx="150"
            cy="80"
            r="45"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
          />

          {/* Sequential Gold Electronic Contact Pins */}
          {[-35, -25, -15, -5, 5, 15, 25, 35].map((dx, i) => (
            <motion.rect
              key={dx}
              x={150 + dx - 3}
              y="123"
              width="6"
              height="4.5"
              rx="1"
              fill={activeLayer === 'baionetta' ? '#FBBF24' : 'rgba(251,191,36,0.3)'}
              animate={
                activeLayer === 'baionetta'
                  ? { opacity: [0.35, 1, 0.35], y: [123, 121.5, 123] }
                  : { opacity: 0.35, y: 123 }
              }
              transition={{ duration: 1.4, delay: i * 0.12, repeat: Infinity }}
            />
          ))}

          {/* Floating 5-Axis IBIS Sensor Frame */}
          <motion.g
            animate={
              activeLayer === 'ibis' && ibisEnabled
                ? { x: [0, 4, -4, 3, -2, 0], y: [0, -3, 2, -2, 3, 0], rotate: [0, 1.2, -1.2, 0.6, 0] }
                : { x: 0, y: 0, rotate: 0 }
            }
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '150px', originY: '80px' }}
          >
            <rect
              x="110"
              y="54"
              width="80"
              height="52"
              rx="3"
              fill="#171C26"
              stroke={activeLayer === 'ibis' ? '#EF4444' : 'rgba(255,255,255,0.35)'}
              strokeWidth="1.6"
            />
            {[
              [130, 68],
              [150, 68],
              [170, 68],
              [130, 80],
              [150, 80],
              [170, 80],
              [130, 92],
              [150, 92],
              [170, 92],
            ].map(([cx, cy], idx) => (
              <rect
                key={idx}
                x={cx - 2.5}
                y={cy - 2.5}
                width="5"
                height="5"
                fill="none"
                stroke={idx === 4 ? '#EF4444' : 'rgba(255,255,255,0.45)'}
                strokeWidth="1"
              />
            ))}
          </motion.g>

          {/* Dual Shutter Curtain Sweep */}
          <motion.rect
            x="110"
            y="54"
            width="80"
            height="52"
            fill="#0A0B0D"
            stroke="#EF4444"
            strokeWidth="1.2"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: shutterTriggered ? [0, 1, 0] : 0 }}
            transition={{
              duration: shutterSpeed === '1/4000s' ? 0.24 : 0.52,
              ease: 'easeInOut',
            }}
            style={{ originY: '54px' }}
          />
        </svg>
      </div>

      {/* Contextual Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3 text-[11px]">
        {activeLayer === 'otturatore' && (
          <>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleTrigger}
                className="inline-flex items-center gap-1 rounded-md bg-[#DC2626]/25 px-2.5 py-1 font-mono text-[11px] font-semibold text-white ring-1 ring-[#DC2626]/50 transition-colors hover:bg-[#DC2626]/45"
              >
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                Test Scatto
              </button>
              <button
                type="button"
                onClick={() =>
                  setShutterSpeed((prev) => (prev === '1/4000s' ? '1/60s' : '1/4000s'))
                }
                className="rounded-md bg-white/[0.05] px-2 py-1 font-mono text-[11px] text-[#CBD5E1] hover:text-white"
              >
                {shutterSpeed}
              </button>
            </div>
            <span className="font-mono text-[#9CA3AF] tabular-nums">
              Scatti: <strong className="text-white">{shutterCount.toLocaleString('it-IT')}</strong>
            </span>
          </>
        )}

        {activeLayer === 'baionetta' && (
          <>
            <span className="text-[#CBD5E1]">Diagnostica pin dorati & gioco flangia EF / RF</span>
            <span className="font-mono font-semibold text-emerald-400">8/8 PIN OK</span>
          </>
        )}

        {activeLayer === 'ibis' && (
          <>
            <button
              type="button"
              onClick={() => setIbisEnabled((prev) => !prev)}
              className="rounded-md bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-white ring-1 ring-white/15 hover:bg-white/12"
            >
              {ibisEnabled ? 'IBIS Attivo · 5 Assi' : 'IBIS Bloccato'}
            </button>
            <span className="font-mono text-[#9CA3AF]">Compensazione X/Y/Roll</span>
          </>
        )}
      </div>
    </div>
  );
}

/**
 * 02. Interactive 8-Blade Optical Iris & Floating Focus Group Schematic
 */
export function LensOpticsGraphic() {
  const [apertureIdx, setApertureIdx] = useState(1);
  const [focusIdx, setFocusIdx] = useState(1);

  const apertures = [
    { label: 'f/1.4', radius: 29, rotation: 0 },
    { label: 'f/2.8', radius: 22, rotation: 14 },
    { label: 'f/5.6', radius: 14, rotation: 28 },
    { label: 'f/11', radius: 7.5, rotation: 42 },
  ];

  const focusDistances = [
    { label: '0.35 m', shiftX: 14 },
    { label: '1.5 m', shiftX: 5 },
    { label: '∞', shiftX: -4 },
  ];

  const currentAp = apertures[apertureIdx];
  const currentFocus = focusDistances[focusIdx];

  return (
    <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-[#0B0D11] p-4 shadow-inner">
      {/* Top Aperture Pill Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-3">
        <span className="font-mono text-xs font-medium text-[#CBD5E1]">Banco Ottico & Iride</span>
        <div className="relative flex items-center gap-1 rounded-lg bg-white/[0.04] p-0.5">
          {apertures.map((ap, i) => {
            const isActive = apertureIdx === i;
            return (
              <button
                key={ap.label}
                type="button"
                onClick={() => setApertureIdx(i)}
                className={`relative z-10 rounded-md px-2 py-1 font-mono text-[11px] tabular-nums transition-colors ${
                  isActive ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="aperture-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="liquid-red-glass-btn absolute inset-0 -z-10 rounded-md"
                  />
                )}
                {ap.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Lens Optical Elements & Multi-Blade Iris SVG */}
      <div className="my-3.5 flex items-center justify-center">
        <svg
          viewBox="0 0 300 150"
          className="h-36 w-full max-w-[310px]"
          role="img"
          aria-label="Sezione stilizzata animata di un obiettivo e lamelle diaframma"
        >
          {/* Optical Axis */}
          <line
            x1="10"
            y1="75"
            x2="290"
            y2="75"
            stroke="rgba(255,255,255,0.14)"
            strokeDasharray="4 4"
            strokeWidth="1"
          />

          {/* Dynamic Converging Light Rays */}
          <motion.path
            animate={{
              d: `M 16 40 L 82 40 L ${132 + currentFocus.shiftX} 54 L 228 ${
                75 - currentAp.radius * 0.48
              } L 284 75 L 228 ${75 + currentAp.radius * 0.48} L ${
                132 + currentFocus.shiftX
              } 96 L 82 110 L 16 110`,
            }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            fill="none"
            stroke="#EF4444"
            strokeOpacity="0.6"
            strokeWidth="1.3"
          />

          {/* Front Aspherical Glass Element */}
          <path
            d="M 42 30 Q 60 75 42 120 L 56 120 Q 74 75 56 30 Z"
            fill="#1A202C"
            stroke="rgba(255,255,255,0.38)"
            strokeWidth="1.2"
          />

          {/* Red Series Ring */}
          <line x1="68" y1="22" x2="68" y2="128" stroke="#DC2626" strokeWidth="2.8" />

          {/* Floating Focusing Glass Group (slides smoothly on Focus Distance selection) */}
          <motion.g
            animate={{ x: currentFocus.shiftX }}
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}
          >
            <path
              d="M 96 36 Q 86 75 96 114 L 110 114 Q 100 75 110 36 Z"
              fill="#202838"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.2"
            />
            <path
              d="M 122 44 Q 130 75 122 106 L 132 106 Q 140 75 132 44 Z"
              fill="#192130"
              stroke="#EF4444"
              strokeOpacity="0.7"
              strokeWidth="1.1"
            />
          </motion.g>

          {/* Realistic 8-Blade Rotating Diaphragm on Right */}
          <g transform="translate(230, 75)">
            <circle
              cx="0"
              cy="0"
              r="42"
              fill="#0E1117"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.5"
            />
            <circle
              cx="0"
              cy="0"
              r="36"
              fill="none"
              stroke="#DC2626"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            {/* Iris Blades */}
            <motion.g
              animate={{ rotate: currentAp.rotation }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            >
              {Array.from({ length: 8 }).map((_, idx) => {
                const angle = idx * 45;
                return (
                  <line
                    key={idx}
                    x1={Math.cos((angle * Math.PI) / 180) * 35}
                    y1={Math.sin((angle * Math.PI) / 180) * 35}
                    x2={Math.cos(((angle + 58) * Math.PI) / 180) * currentAp.radius}
                    y2={Math.sin(((angle + 58) * Math.PI) / 180) * currentAp.radius}
                    stroke="rgba(255,255,255,0.34)"
                    strokeWidth="1.2"
                  />
                );
              })}
            </motion.g>
            <motion.circle
              cx="0"
              cy="0"
              fill="#07080B"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="1.5"
              animate={{ r: currentAp.radius }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            />
          </g>
        </svg>
      </div>

      {/* Bottom Focus Distance Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3 text-[11px]">
        <div className="flex items-center gap-1.5">
          <span className="text-[#9CA3AF]">Fuoco:</span>
          {focusDistances.map((dist, idx) => (
            <button
              key={dist.label}
              type="button"
              onClick={() => setFocusIdx(idx)}
              className={`rounded px-2 py-0.5 font-mono text-[11px] transition-colors ${
                focusIdx === idx
                  ? 'bg-white/15 font-semibold text-white'
                  : 'text-[#9CA3AF] hover:text-white'
              }`}
            >
              {dist.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-white tabular-nums">
          Diaframma {currentAp.label} · USM/STM
        </span>
      </div>
    </div>
  );
}

/**
 * 03. Interactive CMOS Sensor Cleaning & Contamination Simulator
 */
const DUST_SPECKS = [
  { id: 'd1', x: 96, y: 46, r: 2.2 },
  { id: 'd2', x: 132, y: 78, r: 1.8 },
  { id: 'd3', x: 174, y: 54, r: 2.5 },
  { id: 'd4', x: 204, y: 86, r: 1.9 },
];

export function SensorDiagnosticGraphic() {
  const [format, setFormat] = useState<'full-frame' | 'aps-c'>('full-frame');
  const [isClean, setIsClean] = useState(false);
  const [cleaningPass, setCleaningPass] = useState(false);

  const handleStartCleaning = () => {
    if (cleaningPass) return;
    setCleaningPass(true);
    setTimeout(() => {
      setIsClean(true);
    }, 680);
    setTimeout(() => {
      setCleaningPass(false);
    }, 1250);
  };

  return (
    <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-[#0B0D11] p-4 shadow-inner">
      {/* Format Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-3">
        <span className="font-mono text-xs font-medium text-[#CBD5E1]">Sensore & Checkup</span>
        <div className="relative flex items-center gap-1 rounded-lg bg-white/[0.04] p-0.5">
          {(
            [
              { id: 'full-frame', label: 'Full Frame' },
              { id: 'aps-c', label: 'APS-C' },
            ] as const
          ).map((tab) => {
            const isActive = format === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFormat(tab.id)}
                className={`relative z-10 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  isActive ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="sensor-format-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="liquid-red-glass-btn absolute inset-0 -z-10 rounded-md"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive CMOS Cleaning SVG */}
      <div className="my-3.5 flex items-center justify-center">
        <svg
          viewBox="0 0 300 140"
          className="h-36 w-full max-w-[310px]"
          role="img"
          aria-label="Schema animato pulizia sensore CMOS Full Frame e APS-C"
        >
          <rect
            x="40"
            y="18"
            width="220"
            height="104"
            rx="5"
            fill="#141820"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.2"
          />

          {/* Active Format Frame */}
          <motion.rect
            rx="2"
            fill="#1B2333"
            stroke="#EF4444"
            strokeWidth="1.5"
            animate={
              format === 'full-frame'
                ? { x: 64, y: 28, width: 172, height: 84 }
                : { x: 96, y: 40, width: 108, height: 60 }
            }
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          />

          {/* Sensor Grid */}
          <line x1="150" y1="28" x2="150" y2="112" stroke="rgba(255,255,255,0.12)" />
          <line x1="64" y1="70" x2="236" y2="70" stroke="rgba(255,255,255,0.12)" />

          {/* Simulated Dust Specks (cleared on cleaning sweep) */}
          {!isClean &&
            DUST_SPECKS.map((dust) => (
              <motion.circle
                key={dust.id}
                cx={dust.x}
                cy={dust.y}
                r={dust.r}
                fill="#FBBF24"
                animate={{ opacity: cleaningPass ? [0.85, 0] : [0.55, 0.95, 0.55] }}
                transition={{ duration: cleaningPass ? 0.6 : 2.2, repeat: cleaningPass ? 0 : Infinity }}
              />
            ))}

          {/* Optical Cleaning Swab Sweep */}
          <motion.rect
            y="26"
            width="12"
            height="88"
            rx="2"
            fill="url(#sweepGlow)"
            initial={{ x: 66, opacity: 0.45 }}
            animate={
              cleaningPass
                ? { x: [66, 226, 66], opacity: 1 }
                : { x: [66, 226, 66], opacity: 0.45 }
            }
            transition={{
              duration: cleaningPass ? 1.15 : 4.8,
              repeat: cleaningPass ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          />
          <defs>
            <linearGradient id="sweepGlow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0" />
              <stop offset="50%" stopColor="#EF4444" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Bottom Interactive Cleaning Action & Price Info */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3 text-[11px]">
        <div className="flex items-center gap-1.5">
          {!isClean ? (
            <button
              type="button"
              onClick={handleStartCleaning}
              className="inline-flex items-center gap-1 rounded-md bg-[#DC2626]/25 px-2.5 py-1 font-mono text-[11px] font-semibold text-white ring-1 ring-[#DC2626]/50 transition-colors hover:bg-[#DC2626]/45"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {cleaningPass ? 'Pulizia in corso...' : 'Simula Pulizia'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsClean(false)}
              className="inline-flex items-center gap-1 rounded-md bg-emerald-500/20 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-500/40 hover:bg-emerald-500/30"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Sensore Pulito · Ripeti
            </button>
          )}
        </div>

        <span className="font-mono text-[#CBD5E1] tabular-nums">
          {format === 'full-frame' ? '36×24 mm · € 50' : 'APS-C · € 40'}
        </span>
      </div>
    </div>
  );
}

/**
 * 04. Animated GLS Transit Route Schematic
 */
export function GlsRouteGraphic() {
  return (
    <div className="mt-5 rounded-md border border-white/8 bg-[#0E1014] p-4">
      <div className="flex items-center justify-between font-mono text-[11px] text-[#9CA3AF]">
        <span>Cliente (Italia)</span>
        <span className="text-[#DC2626]">Corriere GLS Assicurato</span>
        <span>Nova Milanese (MB)</span>
      </div>
      <svg viewBox="0 0 360 32" className="mt-2 h-7 w-full" aria-hidden="true">
        <line
          x1="12"
          y1="16"
          x2="348"
          y2="16"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />
        <circle cx="12" cy="16" r="4" fill="#9CA3AF" />
        <circle cx="348" cy="16" r="4" fill="#DC2626" />
        <motion.rect
          y="10"
          width="18"
          height="12"
          rx="2"
          fill="#DC2626"
          animate={{ x: [18, 322, 18] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
}
