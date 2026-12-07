import { useEffect } from 'react';
import { X } from 'lucide-react';
import { GENERAL_CONDITIONS } from '../data/laboratoryData';

interface ConditionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ConditionsModal({ isOpen, onClose }: ConditionsModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="conditions-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="liquid-glass-backdrop max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/20 p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-4">
          <div>
            <h3 id="conditions-modal-title" className="font-display text-lg font-bold text-white">
              Condizioni Generali di Assistenza
            </h3>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              New Camera Service di Luigi Amoruso — Nova Milanese (MB)
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi condizioni generali"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 text-[#D1D5DB] hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ol className="mt-5 space-y-3 text-sm leading-relaxed text-[#D1D5DB]">
          {GENERAL_CONDITIONS.map((condition, index) => (
            <li key={condition} className="flex items-start gap-3">
              <span className="font-mono text-xs font-semibold text-[#DC2626] mt-1 tabular-nums">
                0{index + 1}.
              </span>
              <span>{condition}</span>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex justify-end border-t border-white/8 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="liquid-red-glass-btn inline-flex min-h-[40px] items-center rounded-xl px-5 py-2 text-xs font-semibold text-white"
          >
            Ho capito, chiudi
          </button>
        </div>
      </div>
    </div>
  );
}
