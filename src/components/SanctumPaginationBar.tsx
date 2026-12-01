import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface SanctumPaginationBarProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export const SanctumPaginationBar: React.FC<SanctumPaginationBarProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  variant = 'light',
  compact = false,
  className = '',
}) => {
  if (totalPages <= 1) return null;

  const safeCurrent = Math.min(Math.max(1, currentPage), totalPages);
  const progressPercent = Math.round((safeCurrent / totalPages) * 100);
  const isDark = variant === 'dark';

  return (
    <nav
      aria-label="Navigasi Halaman Bacaan"
      className={`pt-4 mt-2 space-y-3 border-t ${
        isDark ? 'border-[#D4AF37]/25' : 'border-slate-200/80'
      } ${className}`}
    >
      {/* Minimalist Navy & Gold Progress Track */}
      <div
        role="progressbar"
        aria-valuenow={safeCurrent}
        aria-valuemin={1}
        aria-valuemax={totalPages}
        aria-label={`Progres halaman ${safeCurrent} dari ${totalPages}`}
        className={`w-full h-1 rounded-full overflow-hidden ${
          isDark ? 'bg-white/10' : 'bg-slate-200/80'
        }`}
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            isDark
              ? 'bg-gradient-to-r from-[#D4AF37] to-amber-200'
              : 'bg-gradient-to-r from-[#0B1942] via-[#141888] to-[#D4AF37]'
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <span
          className={`font-serif text-xs font-bold tracking-wide tabular-nums ${
            isDark ? 'text-amber-200' : 'text-[#0B1942]'
          }`}
        >
          Halaman {safeCurrent} dari {totalPages}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={safeCurrent <= 1}
            onClick={() => onPageChange(Math.max(1, safeCurrent - 1))}
            className={`inline-flex items-center gap-1.5 ${
              compact ? 'px-3 py-1.5 text-[11px]' : 'px-3.5 py-2 text-xs'
            } rounded-xl font-semibold border transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              isDark
                ? 'border-white/20 bg-white/8 hover:bg-white/15 text-white'
                : 'border-slate-200 bg-white hover:border-[#0B1942] text-[#0B1942]'
            }`}
          >
            <ChevronLeft className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Halaman Sebelumnya</span>
          </button>

          <button
            type="button"
            disabled={safeCurrent >= totalPages}
            onClick={() => onPageChange(Math.min(totalPages, safeCurrent + 1))}
            className={`inline-flex items-center gap-1.5 ${
              compact ? 'px-3 py-1.5 text-[11px]' : 'px-4 py-2 text-xs'
            } rounded-xl font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-xs ${
              isDark
                ? 'bg-[#D4AF37] hover:bg-amber-300 text-[#0B1942]'
                : 'bg-[#0B1942] hover:bg-[#141888] text-white border border-[#D4AF37]/40'
            }`}
          >
            <span>Halaman Selanjutnya</span>
            <ChevronRight
              className={`w-3.5 h-3.5 ${isDark ? 'text-[#0B1942]' : 'text-[#D4AF37]'}`}
            />
          </button>
        </div>
      </div>
    </nav>
  );
};
