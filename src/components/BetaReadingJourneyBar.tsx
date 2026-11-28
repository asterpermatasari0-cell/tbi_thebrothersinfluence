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
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 mb-8"
    >
      <div className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-8 shadow-xs space-y-6">
        {/* Top Row: Step & Mobile Reading Scale Control */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <p className="text-xs font-serif font-bold uppercase tracking-widest text-[#141888] flex items-center gap-1.5">
              <BookOpenCheck className="w-4 h-4 text-[#C59B27] shrink-0" />
              <span>
                Panduan Baca Berkelanjutan · Tahap {currentStepIndex} dari 5
              </span>
            </p>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-950">
              {currentStepTitle}
            </h2>
          </div>

          {onChangeFontScale && (
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-2xl p-1.5 self-start sm:self-auto">
              <span className="px-2 text-[11px] font-bold text-slate-600 flex items-center gap-1">
                <Smartphone className="w-3.5 h-3.5 text-[#141888]" />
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
                    className={`min-h-[38px] px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer ${
                      active
                        ? 'bg-[#141888] text-amber-300 shadow-xs'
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

        {/* Visual Sequence Rail */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {SANCTUM_SEQUENCE.map((item) => {
            const isCurrent = item.view === currentView;
            return (
              <div
                key={item.view}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border ${
                  isCurrent
                    ? 'bg-[#141888]/8 border-[#141888]/40 text-[#141888] font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                {item.step}. {item.shortLabel}
              </div>
            );
          })}
        </div>

        {/* Related Materials inside this module */}
        {relatedItems.length > 0 && (
          <div className="space-y-2.5">
            <p className="text-xs font-serif font-bold uppercase tracking-wider text-slate-500">
              Materi Terkait untuk Dibaca di Bagian Ini:
            </p>
            <div className="flex flex-wrap gap-2">
              {relatedItems.map((rel, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={rel.onClick}
                  className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    rel.active
                      ? 'bg-[#141888] text-amber-300 border-[#141888]'
                      : 'bg-slate-50 hover:bg-white text-slate-800 border-slate-200 hover:border-[#141888]/40'
                  }`}
                >
                  {rel.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Linear Start-to-Finish Prev / Top / Next Actions */}
        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
          {prevTarget ? (
            <button
              type="button"
              onClick={prevTarget.onClick}
              className="min-h-[48px] px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-[#141888] text-slate-800 text-xs sm:text-sm font-bold flex items-center justify-center sm:justify-start gap-2 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#141888] shrink-0" />
              <span className="truncate">{prevTarget.label}</span>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="min-h-[48px] px-4 py-3 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 text-[#C59B27] shrink-0" />
            <span>Kembali ke Awal Halaman</span>
          </button>

          {nextTarget ? (
            <button
              type="button"
              onClick={nextTarget.onClick}
              className="min-h-[48px] px-4 py-3 rounded-2xl bg-[#141888] hover:bg-[#0B0F4C] text-white text-xs sm:text-sm font-bold flex items-center justify-center sm:justify-end gap-2 shadow-xs transition cursor-pointer"
            >
              <span className="truncate">{nextTarget.label}</span>
              <ArrowRight className="w-4 h-4 text-amber-300 shrink-0" />
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}
        </div>
      </div>
    </section>
  );
};
