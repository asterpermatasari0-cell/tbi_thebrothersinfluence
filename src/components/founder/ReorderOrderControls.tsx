import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface ReorderOrderControlsProps {
  itemLabel: string;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  compact?: boolean;
}

export const ReorderOrderControls: React.FC<ReorderOrderControlsProps> = ({
  itemLabel,
  canMoveUp,
  canMoveDown,
  onMoveUp,
  onMoveDown,
  compact = false,
}) => {
  const sizeClass = compact
    ? 'min-h-[38px] min-w-[38px] p-2 lg:min-h-[30px] lg:min-w-[30px] lg:p-1.5'
    : 'min-h-[38px] min-w-[38px] p-2 lg:min-h-[32px] lg:min-w-[32px] lg:p-1.5';

  return (
    <div
      className="inline-flex items-center gap-1 shrink-0"
      role="group"
      aria-label={`Atur urutan ${itemLabel}`}
    >
      <button
        type="button"
        disabled={!canMoveUp}
        onClick={onMoveUp}
        aria-label={`Geser naik ${itemLabel}`}
        title={canMoveUp ? `Geser naik: ${itemLabel}` : 'Sudah berada di urutan teratas'}
        className={`${sizeClass} rounded-lg bg-white border border-slate-200 text-[#0B1942] transition flex items-center justify-center shadow-2xs ${
          canMoveUp
            ? 'hover:border-[#D4AF37] hover:bg-amber-50/70 hover:text-[#141888] cursor-pointer active:scale-95'
            : 'opacity-35 cursor-not-allowed'
        }`}
      >
        <ChevronUp className="w-4 h-4" strokeWidth={2.3} />
      </button>
      <button
        type="button"
        disabled={!canMoveDown}
        onClick={onMoveDown}
        aria-label={`Geser turun ${itemLabel}`}
        title={canMoveDown ? `Geser turun: ${itemLabel}` : 'Sudah berada di urutan terbawah'}
        className={`${sizeClass} rounded-lg bg-white border border-slate-200 text-[#0B1942] transition flex items-center justify-center shadow-2xs ${
          canMoveDown
            ? 'hover:border-[#D4AF37] hover:bg-amber-50/70 hover:text-[#141888] cursor-pointer active:scale-95'
            : 'opacity-35 cursor-not-allowed'
        }`}
      >
        <ChevronDown className="w-4 h-4" strokeWidth={2.3} />
      </button>
    </div>
  );
};
