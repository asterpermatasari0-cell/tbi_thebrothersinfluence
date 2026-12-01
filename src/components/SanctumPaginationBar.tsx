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
  const isDark = variant === 'dark';

  return (
    <nav
      aria-label="Navigasi Halaman Bacaan"
      className={`flex flex-wrap items-center justify-between gap-2 pt-3 border-t ${
        isDark ? 'border-amber-400/20' : 'border-slate-200'
      } ${className}`}
    >
      <span
        className={`font-serif text-xs font-bold tabular-nums ${
          isDark ? 'text-amber-300' : 'text-[#141888]'
        }`}
      >
        Halaman {safeCurrent} dari {totalPages}
      </span>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={safeCurrent <= 1}
          onClick={() => onPageChange(Math.max(1, safeCurrent - 1))}
          className={`inline-flex items-center gap-1 ${
            compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3 py-1.5 text-xs'
          } rounded-xl font-bold border transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
            isDark
              ? 'border-white/20 bg-white/10 hover:bg-white/20 text-white'
              : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-800'
          }`}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Halaman Sebelumnya</span>
        </button>

        <button
          type="button"
          disabled={safeCurrent >= totalPages}
          onClick={() => onPageChange(Math.min(totalPages, safeCurrent + 1))}
          className={`inline-flex items-center gap-1 ${
            compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3 py-1.5 text-xs'
          } rounded-xl font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
            isDark
              ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
              : 'bg-[#141888] hover:bg-[#0B0F4C] text-white'
          }`}
        >
          <span>Halaman Selanjutnya</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </nav>
  );
};
