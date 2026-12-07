import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/laboratoryData';

const PREVIEW_LIMIT = 96;

function getPreviewPrefix(text: string): { preview: string; isTruncated: boolean } {
  if (text.length <= PREVIEW_LIMIT) {
    return { preview: text, isTruncated: false };
  }
  const sliced = text.slice(0, PREVIEW_LIMIT);
  const lastSpace = sliced.lastIndexOf(' ');
  const cleanCut = lastSpace > 60 ? sliced.slice(0, lastSpace) : sliced;
  return { preview: cleanCut, isTruncated: true };
}

export function ReviewsSection() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleReview = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="recensioni"
      className="border-b border-white/8 bg-[#0A0B0D] py-16 text-white lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="text-xs font-medium text-[#DC2626]"
            >
              Recensioni verificate su Google
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance"
            >
              La fiducia di agenzie e fotografi professionisti.
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 self-start rounded-xl border border-white/12 bg-[#121418] px-4 py-2.5 sm:self-auto"
          >
            <div className="flex items-center gap-0.5 text-[#FBBF24]" aria-label="5 stelle su 5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <span className="font-mono text-xs font-semibold text-white tabular-nums">
              5,0 / 5 su Google
            </span>
          </motion.div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {CUSTOMER_REVIEWS.map((review, index) => {
            const spanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            const isExpanded = Boolean(expandedIds[review.id]);
            const { preview, isTruncated } = getPreviewPrefix(review.text);

            return (
              <motion.article
                key={review.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                  layout: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                }}
                className={`flex flex-col justify-between rounded-xl border border-white/10 bg-[#121418] p-6 transition-colors hover:border-white/20 ${spanClass}`}
              >
                <div>
                  {/* Author Name Highlighted First + 5 Stars */}
                  <div className="flex items-start justify-between gap-3 border-b border-white/8 pb-3.5">
                    <div>
                      <h3 className="font-display text-base font-bold tracking-tight text-white">
                        {review.author}
                      </h3>
                      <div className="mt-1 text-[11px] font-medium text-[#9CA3AF]">
                        Recensione verificata Google
                      </div>
                    </div>

                    <div
                      className="flex shrink-0 items-center gap-0.5 pt-0.5 text-[#FBBF24]"
                      aria-label={`${review.rating} stelle su 5`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                  </div>

                  {/* Review Quote with Clickable Three Dots (...) to Read in Full */}
                  <div className="mt-4 text-sm leading-relaxed text-[#D1D5DB]">
                    <AnimatePresence mode="wait" initial={false}>
                      {isExpanded || !isTruncated ? (
                        <motion.div
                          key="full"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <p>“{review.text}”</p>
                          {isTruncated && (
                            <button
                              type="button"
                              onClick={() => toggleReview(review.id)}
                              className="mt-2 inline-flex items-center text-xs font-semibold text-[#F87171] hover:underline focus-visible:outline-2 focus-visible:outline-[#DC2626]"
                            >
                              Mostra meno
                            </button>
                          )}
                        </motion.div>
                      ) : (
                        <motion.p
                          key="preview"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          “{preview}
                          <button
                            type="button"
                            onClick={() => toggleReview(review.id)}
                            aria-label={`Leggi tutta la recensione di ${review.author}`}
                            title="Clicca per leggere tutta la recensione"
                            className="ml-1 inline-flex items-center rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-xs font-bold tracking-widest text-[#F87171] transition-colors hover:bg-[#DC2626]/30 hover:text-white focus-visible:outline-2 focus-visible:outline-[#DC2626]"
                          >
                            ...
                          </button>
                          ”
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-end border-t border-white/8 pt-4">
                  <a
                    href={review.googleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass-button inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium text-[#E5E7EB] transition-all hover:border-[#F87171]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-[#DC2626]"
                  >
                    Vedi su Google
                    <ExternalLink className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
