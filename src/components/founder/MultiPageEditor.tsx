import React, { useState, useEffect } from 'react';
import { Trash2, FileText } from 'lucide-react';

export interface MultiPageEditorProps {
  pages: string[];
  onChange: (nextPages: string[]) => void;
  label?: string;
  helperText?: string;
  placeholder?: string;
  rows?: number;
  theme?: 'blue' | 'purple' | 'amber';
  textareaId?: string;
  textareaStyle?: React.CSSProperties;
  onTextareaFocus?: () => void;
  required?: boolean;
}

export const MultiPageEditor: React.FC<MultiPageEditorProps> = ({
  pages,
  onChange,
  label = 'Isi Konten Halaman Materi',
  helperText,
  placeholder = 'Tuliskan isi materi halaman ini secara lengkap...',
  rows = 5,
  theme = 'blue',
  textareaId,
  textareaStyle,
  onTextareaFocus,
  required = false,
}) => {
  const safePages = pages.length > 0 ? pages : [''];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (activeIndex >= safePages.length) {
      setActiveIndex(Math.max(0, safePages.length - 1));
    }
  }, [safePages.length, activeIndex]);

  const safeIndex = Math.min(activeIndex, safePages.length - 1);

  const activeTabClass =
    theme === 'purple'
      ? 'bg-[#5B21B6] text-white border-[#5B21B6] shadow-xs'
      : theme === 'amber'
      ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
      : 'bg-[#141888] text-white border-[#141888] shadow-xs';

  const addButtonClass =
    theme === 'purple'
      ? 'bg-[#5B21B6] hover:bg-purple-800 text-white'
      : theme === 'amber'
      ? 'bg-[#1E1B4B] hover:bg-indigo-900 text-amber-300 border border-amber-400/50'
      : 'bg-[#141888] hover:bg-[#0B0F4C] text-white';

  const handleUpdateCurrent = (value: string) => {
    const next = [...safePages];
    next[safeIndex] = value;
    onChange(next);
  };

  const handleAddNextPage = () => {
    const next = [...safePages, ''];
    onChange(next);
    setActiveIndex(next.length - 1);
  };

  const handleRemoveCurrentPage = () => {
    if (safePages.length <= 1) return;
    const next = safePages.filter((_, idx) => idx !== safeIndex);
    onChange(next);
    setActiveIndex(Math.max(0, safeIndex - 1));
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-[#141888]" />
          <span className="text-xs font-semibold text-slate-800">{label}</span>
        </div>
        <span className="text-[11px] font-bold text-[#141888] bg-white px-2.5 py-0.5 rounded-lg border border-slate-200 tabular-nums">
          Total: {safePages.length} Halaman
        </span>
      </div>

      <div
        role="tablist"
        aria-label={`Daftar halaman ${label}`}
        className="flex flex-wrap items-center gap-1.5"
      >
        {safePages.map((pg, idx) => {
          const isActive = idx === safeIndex;
          const hasText = pg.trim().length > 0;
          return (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer tabular-nums ${
                isActive
                  ? activeTabClass
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              Halaman {idx + 1}
              {!isActive && hasText ? ' •' : ''}
            </button>
          );
        })}
      </div>

      <div>
        <label
          htmlFor={safeIndex === 0 && textareaId ? textareaId : undefined}
          className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1"
        >
          Menyunting Halaman {safeIndex + 1} dari {safePages.length}
        </label>
        <textarea
          id={safeIndex === 0 ? textareaId : undefined}
          rows={rows}
          required={required && safeIndex === 0}
          value={safePages[safeIndex] ?? ''}
          onChange={(e) => handleUpdateCurrent(e.target.value)}
          onFocus={onTextareaFocus}
          style={textareaStyle}
          placeholder={
            safeIndex === 0
              ? placeholder
              : `Tuliskan isi lanjutan untuk Halaman ${safeIndex + 1}...`
          }
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#141888]/30 focus:border-[#141888]"
        />
      </div>

      {helperText && (
        <p className="text-[11px] text-slate-500">{helperText}</p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={handleRemoveCurrentPage}
          disabled={safePages.length <= 1}
          aria-label={`Hapus Halaman ${safeIndex + 1}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 disabled:opacity-40 disabled:cursor-not-allowed text-rose-700 text-[11px] font-bold transition cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Hapus Halaman</span>
        </button>

        <button
          type="button"
          onClick={handleAddNextPage}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-[11px] font-bold transition cursor-pointer ${addButtonClass}`}
        >
          <span>+ Tambah Halaman Selanjutnya</span>
        </button>
      </div>
    </div>
  );
};
