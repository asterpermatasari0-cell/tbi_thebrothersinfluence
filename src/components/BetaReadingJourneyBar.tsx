import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpenCheck,
  Smartphone,
} from 'lucide-react';
import { MainViewMode } from '../utils/sanctumLogic';

export interface JourneyLinkItem {
  label: string;
  onClick: () => void;
  active?: boolean;
}

interface BetaReadingJourneyBarProps {
  currentView: Exclude<MainViewMode, 'admin'>;
  currentStepIndex: number; // 1..5
  currentStepTitle: string;
  relatedItems: JourneyLinkItem[];
  prevTarget?: {
    label: string;
    onClick: () => void;
  };
  nextTarget?: {
    label: string;
    onClick: () => void;
  };
  fontScale?: number;
  onChangeFontScale?: (scale: number) => void;
}

const SANCTUM_SEQUENCE: {
  step: number;
  view: Exclude<MainViewMode, 'admin'>;
  shortLabel: string;
}[] = [
  { step: 1, view: 'public', shortLabel: 'Beranda & Jurnal' },
  { step: 2, view: 'codex', shortLabel: 'Orbit Codex' },
  { step: 3, view: 'kapsul-waktu', shortLabel: 'Kapsul Waktu' },
  { step: 4, view: 'golden-dawn', shortLabel: 'Golden Dawn' },
  { step: 5, view: 'donatur-abadi', shortLabel: 'Donatur Abadi' },
];

export const BetaReadingJourneyBar: React.FC<BetaReadingJourneyBarProps> = ({
  currentView,
  currentStepIndex,
  currentStepTitle,
  relatedItems,
  prevTarget,
  nextTarget,
  fontScale = 1,
  onChangeFontScale,
}) => {
  return (
    <section
      aria-label="Navigasi Lanjutan Bacaan Anggota Beta"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 mb-10"
    >
      <div className="rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        {/* Top Row: Step & Mobile Reading Scale Control */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5">
          <div className="space-y-1.5">
            <p className="text-[11px] font-serif font-bold uppercase tracking-[0.2em] text-amber-800 flex items-center gap-2">
              <BookOpenCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>
                Panduan Baca Berkelanjutan · Tahap {currentStepIndex} dari 5
              </span>
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1942]">
              {currentStepTitle}
            </h2>
          </div>

          {onChangeFontScale && (
            <div className="flex flex-wrap items-center gap-1.5 bg-[#FBF9F5] border border-slate-200/90 rounded-xl p-1 self-start sm:self-auto">
              <span className="px-2.5 text-[11px] font-semibold text-slate-600 flex items-center gap-1">
                <Smartphone className="w-3.5 h-3.5 text-[#0B1942]" />
                <span>Teks:</span>
              </span>
              {[
                { label: 'A-', val: 0.95, aria: 'Perkecil teks bacaan' },
                { label: 'Standar', val: 1, aria: 'Ukuran teks standar' },
                { label: 'A+', val: 1.08, aria: 'Perbesar teks nyaman seluler' },
              ].map((opt) => {
                const active = Math.abs(fontScale - opt.val) < 0.02;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    aria-label={opt.aria}
                    aria-pressed={active}
                    onClick={() => onChangeFontScale(opt.val)}
                    className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                      active
                        ? 'bg-[#0B1942] text-amber-200 shadow-xs'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="tbi-gold-hairline" />

        {/* Visual Sequence Rail */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {SANCTUM_SEQUENCE.map((item) => {
            const isCurrent = item.view === currentView;
            return (
              <div
                key={item.view}
                className={`px-3.5 py-2 rounded-xl text-xs whitespace-nowrap shrink-0 border transition-colors ${
                  isCurrent
                    ? 'bg-[#0B1942] border-[#D4AF37]/60 text-amber-200 font-bold'
                    : 'bg-[#FBF9F5] border-slate-200/80 text-slate-500 font-medium'
                }`}
              >
                {item.step}. {item.shortLabel}
              </div>
            );
          })}
        </div>

        {/* Related Materials inside this module */}
        {relatedItems.length > 0 && (
          <div className="space-y-3">
            <p className="text-[11px] font-serif font-bold uppercase tracking-[0.18em] text-slate-500">
              Materi Terkait di Bagian Ini
            </p>
            <div className="flex flex-wrap gap-2">
              {relatedItems.map((rel, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={rel.onClick}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    rel.active
                      ? 'bg-[#0B1942] text-amber-200 border-[#D4AF37]/60'
                      : 'bg-white hover:bg-[#FBF9F5] text-slate-800 border-slate-200 hover:border-[#0B1942]'
                  }`}
                >
                  {rel.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Linear Start-to-Finish Prev / Top / Next Actions */}
        <div className="pt-5 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
          {prevTarget ? (
            <button
              type="button"
              onClick={prevTarget.onClick}
              className="min-h-[46px] px-4 py-3 rounded-xl border border-slate-200 bg-white hover:border-[#0B1942] text-[#0B1942] text-xs sm:text-sm font-bold flex items-center justify-center sm:justify-start gap-2 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span className="truncate">{prevTarget.label}</span>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="min-h-[46px] px-4 py-3 rounded-xl border border-slate-200 bg-[#FBF9F5] hover:bg-white hover:border-[#D4AF37] text-slate-700 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 text-amber-700 shrink-0" />
            <span>Kembali ke Awal Halaman</span>
          </button>

          {nextTarget ? (
            <button
              type="button"
              onClick={nextTarget.onClick}
              className="min-h-[46px] px-4 py-3 rounded-xl bg-[#0B1942] hover:bg-[#141888] text-white border border-[#D4AF37]/40 text-xs sm:text-sm font-bold flex items-center justify-center sm:justify-end gap-2 shadow-sm transition cursor-pointer"
            >
              <span className="truncate">{nextTarget.label}</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF37] shrink-0" />
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}
        </div>
      </div>
    </section>
  );
};
