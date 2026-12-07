import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, RotateCcw, Search } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ENTRIES, type FaqCategory } from '../data/laboratoryData';

export function FaqSection() {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('tutte');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>('err-01');

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return FAQ_ENTRIES.filter((entry) => {
      const matchesCategory =
        selectedCategory === 'tutte' || entry.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        entry.question.toLowerCase().includes(query) ||
        entry.answer.toLowerCase().includes(query) ||
        (entry.code && entry.code.toLowerCase().includes(query))
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleToggle = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleReset = () => {
    setSelectedCategory('tutte');
    setSearchQuery('');
  };

  return (
    <section id="faq" className="border-b border-white/8 bg-[#0A0B0D] py-16 text-white lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium text-[#DC2626]">Supporto tecnico rapido</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
            FAQ su codici errore, pulizia sensore e garanzia.
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 text-sm leading-relaxed text-[#A1A7B3] sm:text-base"
          >
            Risposte chiare ai codici di errore più frequenti e alle regole operative del
            laboratorio prima di inviare la tua attrezzatura.
          </motion.p>
        </motion.div>

        {/* Filter Controls with Smooth Sliding Crimson Glass Pill + Search */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <div
            role="tablist"
            aria-label="Filtra domande frequenti"
            className="relative flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#121418] p-1.5"
          >
            {FAQ_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative z-10 min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#A1A7B3] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="faq-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.85 }}
                      className="liquid-red-glass-btn absolute inset-0 -z-10 rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cerca codice (es. Err 01, GLS...)"
              aria-label="Cerca nelle FAQ tecniche"
              className="h-11 w-full rounded-xl border border-white/10 bg-[#121418] pl-9 pr-3 text-sm text-white placeholder-[#6B7280] focus:border-[#DC2626] focus:outline-none"
            />
          </div>
        </motion.div>

        {/* Accordion List or Empty State */}
        {filteredFaqs.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 divide-y divide-white/8 overflow-hidden rounded-xl border border-white/10 bg-[#121418]"
          >
            {filteredFaqs.map((item, idx) => {
              const isOpen = openFaqId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => handleToggle(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.025] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#DC2626] sm:px-6"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3AF]">
                        <span>{item.categoryLabel}</span>
                        {item.code && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-[#DC2626]">{item.code}</span>
                          </>
                        )}
                      </div>
                      <div className="mt-1 font-display text-sm font-semibold text-white sm:text-base">
                        {item.question}
                      </div>
                    </div>

                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#9CA3AF] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-t border-white/6 bg-[#0F1115]"
                      >
                        <div className="px-5 py-4 text-sm leading-relaxed text-[#D1D5DB] sm:px-6">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-white/8 bg-[#121418] px-6 py-12 text-center">
            <p className="text-sm font-medium text-white">
              Nessuna FAQ trovata per “{searchQuery}”.
            </p>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              Prova a cambiare categoria o a ripristinare i filtri di ricerca.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="liquid-glass-button mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium text-white hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Mostra tutte le FAQ
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
