import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Crown,
  Flame,
  HeartHandshake,
  History,
  Quote,
  ScrollText,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  DONATUR_ABADI_SUBMENU,
  DonaturAbadiSubmenuId,
  MainViewMode,
  DonorEndowmentTier,
  EternalEndowmentDonor,
  ClosingTributeData,
  ETERNAL_ENDOWMENT_DONORS,
  MANUSCRIPT_DONORS,
  ManuscriptArchiveCategory,
  ManuscriptDonorEntry,
  PENJAGA_GERBANG_CLOSING,
  TextFormattingConfig,
  filterEndowmentDonors,
  filterManuscriptDonors,
  getEndowmentDonorReaderState,
  getManuscriptDonorReaderState,
} from '../utils/sanctumLogic';
import { ResilientImage } from './ResilientImage';
import { BetaReadingJourneyBar } from './BetaReadingJourneyBar';
import { SanctumPaginationBar } from './SanctumPaginationBar';

interface DonaturAbadiViewProps {
  activeSubmenu: DonaturAbadiSubmenuId;
  endowmentDonors?: EternalEndowmentDonor[];
  manuscriptDonors?: ManuscriptDonorEntry[];
  closingTribute?: ClosingTributeData;
  onSelectSubmenu: (submenu: DonaturAbadiSubmenuId) => void;
  onOpenFounderDashboard?: () => void;
  onBackToBeranda: () => void;
  textFormat?: TextFormattingConfig;
  getFormattedTextStyle?: (format: TextFormattingConfig) => React.CSSProperties;
  onNavigatePublicTarget?: (view: MainViewMode, subTarget?: string) => void;
  fontScale?: number;
  onChangeFontScale?: (scale: number) => void;
  resetSignal?: number;
}

const DEFAULT_DONATUR_FORMAT: TextFormattingConfig = {
  fontSize: 16,
  stylePreset: 'Normal',
  align: 'left',
  bold: false,
  italic: false,
  underline: false,
};

const ENDOWMENT_TIER_OPTIONS: ('Semua' | DonorEndowmentTier)[] = [
  'Semua',
  'Pelindung Utama Lentera',
  'Wali Dana Abadi',
  'Penyokong Gerbang',
];

const MANUSCRIPT_CATEGORY_OPTIONS: ('Semua' | ManuscriptArchiveCategory)[] = [
  'Semua',
  'Naskah Filsafat & Kosmologi',
  'Manuskrip Hermeneutika',
  'Arsip Geometri Sakral',
  'Catatan Golden Dawn',
];

export const DonaturAbadiView: React.FC<DonaturAbadiViewProps> = ({
  activeSubmenu,
  endowmentDonors = ETERNAL_ENDOWMENT_DONORS,
  manuscriptDonors = MANUSCRIPT_DONORS,
  closingTribute = PENJAGA_GERBANG_CLOSING,
  onSelectSubmenu,
  onOpenFounderDashboard,
  onBackToBeranda,
  textFormat = DEFAULT_DONATUR_FORMAT,
  getFormattedTextStyle = () => ({}),
  onNavigatePublicTarget,
  fontScale = 1,
  onChangeFontScale,
  resetSignal,
}) => {
  // Catalog search & filters
  const [donorQuery, setDonorQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState<'Semua' | DonorEndowmentTier>(
    'Semua'
  );

  const [manuscriptQuery, setManuscriptQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    'Semua' | ManuscriptArchiveCategory
  >('Semua');

  // Full-page editorial reading states (Fase Klik -> Artikel)
  const [readingDonor, setReadingDonor] =
    useState<EternalEndowmentDonor | null>(null);
  const [readingDonorPage, setReadingDonorPage] = useState<number>(1);
  const [readDonorIds, setReadDonorIds] = useState<number[]>([]);

  const [readingManuscript, setReadingManuscript] =
    useState<ManuscriptDonorEntry | null>(null);
  const [readingManuscriptPage, setReadingManuscriptPage] = useState<number>(1);
  const [readManuscriptIds, setReadManuscriptIds] = useState<number[]>([]);

  // Comfort controls inside full-page readers
  const [readerFontSize, setReaderFontSize] = useState<
    'normal' | 'large' | 'xlarge'
  >('large');
  const [readerPaperTone, setReaderPaperTone] = useState<'pure' | 'warm'>(
    'pure'
  );

  // Penutup ceremonial tribute interaction
  const [lanternHonoredCount, setLanternHonoredCount] = useState<number>(108);
  const [hasSignedTribute, setHasSignedTribute] = useState<boolean>(false);

  // Close open full-page reader when submenu switches or Header link resets
  useEffect(() => {
    setReadingDonor(null);
    setReadingDonorPage(1);
    setReadingManuscript(null);
    setReadingManuscriptPage(1);
  }, [activeSubmenu, resetSignal]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDonorReader = (
    donor: EternalEndowmentDonor,
    initialPage = 1
  ) => {
    setReadingManuscript(null);
    setReadingDonor(donor);
    setReadingDonorPage(Math.max(1, initialPage));
    scrollToTop();
  };

  const openManuscriptReader = (
    entry: ManuscriptDonorEntry,
    initialPage = 1
  ) => {
    setReadingDonor(null);
    setReadingManuscript(entry);
    setReadingManuscriptPage(Math.max(1, initialPage));
    scrollToTop();
  };

  const toggleDonorRead = (id: number) => {
    setReadDonorIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleManuscriptRead = (id: number) => {
    setReadManuscriptIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleHonorGatekeepers = () => {
    if (!hasSignedTribute) {
      setHasSignedTribute(true);
      setLanternHonoredCount((prev) => prev + 1);
    }
  };

  const filteredDonors = filterEndowmentDonors(
    endowmentDonors,
    donorQuery,
    selectedTier
  );
  const filteredManuscripts = filterManuscriptDonors(
    manuscriptDonors,
    manuscriptQuery,
    selectedCategory
  );

  const activeSubmenuMeta =
    DONATUR_ABADI_SUBMENU.find((item) => item.id === activeSubmenu) ||
    DONATUR_ABADI_SUBMENU[0];

  const allowDropCap =
    !textFormat || textFormat.align === 'left' || textFormat.align === 'justify';

  const proseSizeClass =
    readerFontSize === 'normal'
      ? 'text-base'
      : readerFontSize === 'large'
      ? 'text-lg'
      : 'text-xl';

  const paperBgClass =
    readerPaperTone === 'warm'
      ? 'bg-[#FBF9F5] border-[#D4AF37]/40'
      : 'bg-white border-slate-200/80';

  const renderReaderComfortStrip = () => (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 py-3 px-4 rounded-xl bg-[#FBF9F5] border border-slate-200/80 text-xs">
      <div className="flex items-center gap-2 font-serif font-bold text-[#0B1942]">
        <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
        <span>Kenyamanan Ruang Baca</span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <span className="text-slate-500 mr-1">Ukuran Huruf:</span>
          {(['normal', 'large', 'xlarge'] as const).map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setReaderFontSize(sz)}
              className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                readerFontSize === sz
                  ? 'bg-[#0B1942] text-amber-200'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-[#D4AF37]/60'
              }`}
            >
              {sz === 'normal' ? 'Normal' : sz === 'large' ? 'Besar' : 'Ekstra'}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <span className="text-slate-500 mr-1">Latar:</span>
          {(['pure', 'warm'] as const).map((tone) => (
            <button
              key={tone}
              type="button"
              onClick={() => setReaderPaperTone(tone)}
              className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                readerPaperTone === tone
                  ? 'bg-[#0B1942] text-amber-200'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-[#D4AF37]/60'
              }`}
            >
              {tone === 'pure' ? 'Putih Bersih' : 'Krem Hangat'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTopSubmenuRail = () => (
    <div className="sticky top-16 lg:top-20 z-30 bg-[#FDFCF7]/95 backdrop-blur-md border-b border-[#D4AF37]/25 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-2.5 lg:py-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 lg:gap-4">
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onBackToBeranda}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-amber-800" />
              <span>Beranda Sanctum</span>
            </button>
            {onOpenFounderDashboard && (
              <button
                type="button"
                onClick={onOpenFounderDashboard}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B1942] hover:bg-[#141888] text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-bold transition-colors cursor-pointer"
              >
                <Crown className="w-3.5 h-3.5" />
                <span>Kelola di Dasbor Pendiri</span>
              </button>
            )}
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-amber-800">
              <Crown className="w-4 h-4 text-[#D4AF37]" />
              <span>Donatur Abadi · {activeSubmenuMeta.code}</span>
            </div>
          </div>

          <div
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full min-w-0 pb-0.5 lg:pb-0 lg:flex-wrap"
            role="tablist"
            aria-label="Submenu Donatur Abadi (Eternal Donors)"
          >
            {DONATUR_ABADI_SUBMENU.map((item) => {
              const isActive = activeSubmenu === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setReadingDonor(null);
                    setReadingManuscript(null);
                    onSelectSubmenu(item.id);
                    scrollToTop();
                  }}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#0B1942] text-amber-200 shadow-sm border border-[#D4AF37]/50'
                      : 'bg-white text-slate-700 hover:bg-amber-50/70 hover:text-[#0B1942] border border-slate-200/80'
                  }`}
                >
                  <span className="text-[10px] font-mono opacity-75">
                    {item.code}
                  </span>
                  <span>
                    {item.id === 'profil-donatur'
                      ? 'Profil Donatur'
                      : item.id === 'donatur-naskah'
                      ? 'Donatur Naskah'
                      : 'Penutup · Penjaga Gerbang'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  const renderClosingTributePlaque = (isPrimaryPage = false) => (
    <section
      id="closingTributePlaque"
      aria-label={closingTribute.title}
      className="relative rounded-3xl overflow-hidden border-2 border-[#D4AF37]/60 bg-gradient-to-b from-[#0B1942] via-[#102052] to-[#081231] text-white shadow-2xl p-6 lg:p-12"
    >
      <div className="rounded-2xl border border-[#D4AF37]/30 p-6 lg:p-10 space-y-8 bg-[#081231]/30">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#081231]/80 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-mono uppercase tracking-[0.2em]">
            <Flame className="w-3.5 h-3.5" />
            <span>{closingTribute.eyebrow}</span>
          </div>
          {isPrimaryPage ? (
            <h1 className="font-serif text-3xl lg:text-5xl font-bold leading-tight text-white [text-wrap:balance]">
              {closingTribute.title}
            </h1>
          ) : (
            <h2 className="font-serif text-2xl lg:text-4xl font-bold leading-tight text-white [text-wrap:balance]">
              {closingTribute.title}
            </h2>
          )}
          <div className="tbi-gold-hairline-center w-36 mx-auto" />
          <p className="text-slate-200 text-sm lg:text-base leading-relaxed max-w-2xl mx-auto">
            {closingTribute.subtitle}
          </p>
        </div>

        <blockquote className="max-w-3xl mx-auto p-6 lg:p-8 rounded-2xl bg-white/[0.06] border border-[#D4AF37]/40 backdrop-blur-sm text-center font-serif italic text-base lg:text-lg text-amber-100 leading-relaxed">
          {closingTribute.dedicationQuote}
        </blockquote>

        <div className="max-w-3xl mx-auto space-y-4 text-slate-100 text-sm lg:text-base leading-relaxed">
          {closingTribute.tributeParagraphs.map((para, idx) => (
            <p
              key={idx}
              className={`tbi-reading-prose ${
                idx === 0 && allowDropCap ? 'tbi-editorial-dropcap-dark' : ''
              }`}
            >
              {para}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-2 items-stretch">
          {closingTribute.honoredGatekeepers.map((gk, idx) => (
            <div
              key={idx}
              className="h-full p-5 rounded-2xl bg-[#081231]/70 border border-[#D4AF37]/35 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#D4AF37] text-[10px] font-mono uppercase tracking-[0.18em] font-semibold">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{gk.role}</span>
                </div>
                <h3 className="font-serif text-base font-bold text-white leading-snug">
                  {gk.names}
                </h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {gk.tribute}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-5 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs lg:text-sm text-amber-100">
            <Sparkles className="w-5 h-5 text-[#D4AF37] shrink-0" />
            <span>
              Piagam Penghormatan Lentera Esoteris telah ditandatangani oleh{' '}
              <strong className="text-white tabular-nums">
                {lanternHonoredCount}
              </strong>{' '}
              pembelajar Sanctum.
            </span>
          </div>

          <button
            type="button"
            onClick={handleHonorGatekeepers}
            disabled={hasSignedTribute}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 self-start lg:self-auto ${
              hasSignedTribute
                ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 cursor-default'
                : 'bg-[#D4AF37] hover:bg-amber-400 text-[#0B1942] shadow-lg cursor-pointer'
            }`}
          >
            <HeartHandshake className="w-4 h-4" />
            <span>
              {hasSignedTribute
                ? 'Penghormatan Abadi Tercatat'
                : 'Catat Apresiasi untuk Penjaga Gerbang'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );

  // =========================================================================
  // FASE 2A: RUANG BACA BIOGRAFI & WARISAN PENUH (EternalEndowmentDonor)
  // =========================================================================
  if (readingDonor) {
    const readerState = getEndowmentDonorReaderState(
      readingDonor,
      readingDonorPage
    );
    const isRead = readDonorIds.includes(readingDonor.id);
    const useDropCap = readerState.currentPage === 1 && allowDropCap;

    return (
      <main id="donorBiographyReader" className="flex-1 esoteric-white-bg pb-24">
        {renderTopSubmenuRail()}

        <article className="py-10 lg:py-16 max-w-5xl mx-auto px-4 lg:px-8 space-y-10">
          {/* Top Navigation Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setReadingDonor(null);
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#0B1942] text-[#0B1942] hover:text-white border border-slate-200 hover:border-[#0B1942] text-xs lg:text-sm font-bold transition shadow-2xs cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Profil Donatur</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setReadingDonor(null);
                  onSelectSubmenu('donatur-naskah');
                  scrollToTop();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FBF9F5] border border-slate-200 hover:border-[#D4AF37]/60 text-xs font-semibold text-slate-700 hover:text-[#0B1942] transition cursor-pointer"
              >
                <span>Buka Donatur Naskah</span>
              </button>
            </div>

            {onOpenFounderDashboard && (
              <button
                type="button"
                onClick={onOpenFounderDashboard}
                className="self-start lg:self-auto min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1942] hover:bg-[#141888] text-amber-200 border border-[#D4AF37]/40 text-xs font-bold transition cursor-pointer"
              >
                <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Kelola di Dasbor Pendiri</span>
              </button>
            )}
          </div>

          {/* Authoritative Navy-Gold Header */}
          <header className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-serif font-bold uppercase tracking-widest">
                {readingDonor.tier}
              </span>
              <span className="text-xs font-serif font-bold uppercase tracking-widest text-amber-800">
                {readingDonor.endowmentYear}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-xs font-mono text-slate-500">
                {readingDonor.code}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-xs font-serif font-bold text-[#0B1942] tabular-nums">
                Halaman {readerState.currentPage} dari {readerState.totalPages}
              </span>
            </div>

            <h1
              className="font-serif text-3xl lg:text-5xl font-bold text-[#0B1942] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              {readingDonor.name}
            </h1>

            <p className="font-serif text-base lg:text-lg font-semibold text-[#141888]">
              {readingDonor.titleRole}
            </p>

            <div className="tbi-gold-hairline w-32" />

            <figure className="pt-2">
              <div className="relative aspect-[16/9] max-h-[480px] w-full rounded-2xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-100">
                <ResilientImage
                  src={readingDonor.portrait}
                  alt={readingDonor.name}
                  fallbackLabel={readingDonor.code}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-slate-500">
                Potret Kehormatan Wali Dana Abadi · {readingDonor.endowmentFund}
              </figcaption>
            </figure>
          </header>

          {/* Centered Comfortable Serif Reading Column */}
          <div
            className={`max-w-3xl mx-auto rounded-2xl border shadow-sm p-6 lg:p-12 space-y-8 transition-colors ${paperBgClass}`}
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200/70">
              <span className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                Biografi &amp; Warisan · Halaman{' '}
                {String(readerState.currentPage).padStart(2, '0')}
              </span>
              <span className="text-xs text-slate-500 font-serif tabular-nums">
                {readerState.currentPage} / {readerState.totalPages}
              </span>
            </div>

            {renderReaderComfortStrip()}

            {/* Informasi Kontribusi Abadi */}
            <div className="rounded-2xl bg-[#FBF9F5] border border-[#D4AF37]/40 p-5 lg:p-6 space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-800 font-bold">
                Informasi Kontribusi Abadi (Endowment Record)
              </div>
              <h2 className="font-serif text-lg lg:text-xl font-bold text-[#0B1942]">
                {readingDonor.endowmentFund}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                {readingDonor.legacyContribution}
              </p>
            </div>

            {/* Motto Terbingkai Emas */}
            <blockquote className="rounded-2xl bg-gradient-to-br from-[#FBF9F5] via-white to-[#FBF9F5] border-2 border-[#D4AF37]/50 px-6 py-6 lg:px-8 lg:py-7 text-center space-y-2 shadow-xs">
              <Quote className="w-5 h-5 text-[#D4AF37] mx-auto" />
              <p className="font-serif italic text-base lg:text-xl text-[#0B1942] leading-relaxed">
                “{readingDonor.motto}”
              </p>
              <footer className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-800 pt-1">
                Ikrar Pelindung Lentera · {readingDonor.name}
              </footer>
            </blockquote>

            {/* Biografi Lead on Page 1 when distinct from pages[0] */}
            {readerState.currentPage === 1 && readerState.hasDistinctLead && (
              <p
                className={`tbi-reading-prose font-serif text-slate-800 ${proseSizeClass} leading-relaxed whitespace-pre-line ${
                  useDropCap ? 'tbi-editorial-dropcap' : ''
                }`}
                style={getFormattedTextStyle(textFormat)}
              >
                {readingDonor.biography}
              </p>
            )}

            {/* Multi-page Biography Content from pages[] */}
            <div
              className={`tbi-reading-prose font-serif text-slate-800 ${proseSizeClass} leading-relaxed space-y-6 whitespace-pre-line`}
              style={getFormattedTextStyle(textFormat)}
            >
              {readerState.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className={
                    pIdx === 0 && useDropCap && !readerState.hasDistinctLead
                      ? 'tbi-editorial-dropcap'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Chronological Milestones */}
            {readingDonor.milestones.length > 0 && (
              <div className="rounded-2xl bg-[#FBF9F5] border border-slate-200/80 p-5 lg:p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#0B1942] font-bold">
                  <History className="w-4 h-4 text-[#D4AF37]" />
                  <span>Tonggak Kronologis Dana Abadi</span>
                </div>
                <ol className="space-y-3">
                  {readingDonor.milestones.map((ms, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#0B1942] text-[#D4AF37] font-mono text-[11px] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                        {idx + 1}
                      </span>
                      <span>{ms}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <SanctumPaginationBar
              currentPage={readerState.currentPage}
              totalPages={readerState.totalPages}
              onPageChange={(nextPage) => {
                setReadingDonorPage(nextPage);
                scrollToTop();
              }}
            />

            <div className="pt-6 border-t border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setReadingDonor(null);
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 text-xs lg:text-sm font-bold text-[#0B1942] hover:text-[#141888] transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Direktori Donatur Abadi</span>
              </button>

              <button
                type="button"
                onClick={() => toggleDonorRead(readingDonor.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer self-start lg:self-auto ${
                  isRead
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#0B1942] text-white border border-[#D4AF37]/40 hover:bg-[#141888]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {isRead
                    ? 'Biografi Telah Ditandai Dibaca'
                    : 'Tandai Biografi Selesai'}
                </span>
              </button>
            </div>
          </div>
        </article>

        <BetaReadingJourneyBar
          currentView="donatur-abadi"
          currentStepIndex={5}
          currentStepTitle={`Profil Donatur · ${readingDonor.code}`}
          fontScale={fontScale}
          onChangeFontScale={onChangeFontScale}
          relatedItems={[
            {
              label: '← Kembali ke Profil Donatur',
              onClick: () => {
                setReadingDonor(null);
                scrollToTop();
              },
            },
            ...DONATUR_ABADI_SUBMENU.map((item) => ({
              label: item.pageTitle,
              active: activeSubmenu === item.id,
              onClick: () => {
                setReadingDonor(null);
                onSelectSubmenu(item.id);
              },
            })),
          ]}
          prevTarget={{
            label: 'Kembali: Golden Dawn',
            onClick: () =>
              onNavigatePublicTarget
                ? onNavigatePublicTarget('golden-dawn', 'apa-itu-golden-dawn')
                : onBackToBeranda(),
          }}
          nextTarget={{
            label: 'Kembali ke Awal (Beranda)',
            onClick: () =>
              onNavigatePublicTarget
                ? onNavigatePublicTarget('public')
                : onBackToBeranda(),
          }}
        />
      </main>
    );
  }

  // =========================================================================
  // FASE 2B: RUANG BACA TELAAH MANUSKRIP PENUH (ManuscriptDonorEntry)
  // =========================================================================
  if (readingManuscript) {
    const readerState = getManuscriptDonorReaderState(
      readingManuscript,
      readingManuscriptPage
    );
    const isRead = readManuscriptIds.includes(readingManuscript.id);
    const useDropCap = readerState.currentPage === 1 && allowDropCap;

    return (
      <main id="manuscriptArticleReader" className="flex-1 esoteric-white-bg pb-24">
        {renderTopSubmenuRail()}

        <article className="py-10 lg:py-16 max-w-5xl mx-auto px-4 lg:px-8 space-y-10">
          {/* Top Navigation Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setReadingManuscript(null);
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#0B1942] text-[#0B1942] hover:text-white border border-slate-200 hover:border-[#0B1942] text-xs lg:text-sm font-bold transition shadow-2xs cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Donatur Naskah</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setReadingManuscript(null);
                  onSelectSubmenu('profil-donatur');
                  scrollToTop();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FBF9F5] border border-slate-200 hover:border-[#D4AF37]/60 text-xs font-semibold text-slate-700 hover:text-[#0B1942] transition cursor-pointer"
              >
                <span>Buka Profil Donatur</span>
              </button>
            </div>

            {onOpenFounderDashboard && (
              <button
                type="button"
                onClick={onOpenFounderDashboard}
                className="self-start lg:self-auto min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1942] hover:bg-[#141888] text-amber-200 border border-[#D4AF37]/40 text-xs font-bold transition cursor-pointer"
              >
                <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Kelola di Dasbor Pendiri</span>
              </button>
            )}
          </div>

          {/* Authoritative Navy-Gold Header */}
          <header className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-mono font-bold uppercase tracking-widest">
                {readingManuscript.accessionCode}
              </span>
              <span className="text-xs font-serif font-bold uppercase tracking-widest text-amber-800">
                {readingManuscript.category}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-xs font-serif font-bold text-[#0B1942] tabular-nums">
                Halaman {readerState.currentPage} dari {readerState.totalPages}
              </span>
            </div>

            <h1
              className="font-serif text-3xl lg:text-5xl font-bold text-[#0B1942] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              {readingManuscript.manuscriptTitle}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-xs lg:text-sm text-slate-600 font-medium">
              <span>
                Pewakaf Manuskrip:{' '}
                <strong className="text-[#0B1942]">
                  {readingManuscript.donorName}
                </strong>
              </span>
              <span aria-hidden="true" className="text-[#D4AF37]">
                ·
              </span>
              <span>Asal: {readingManuscript.originEra}</span>
              <span aria-hidden="true" className="text-[#D4AF37]">
                ·
              </span>
              <span>Dihibahkan: {readingManuscript.donatedDate}</span>
            </div>

            <div className="tbi-gold-hairline w-32" />

            <figure className="pt-2">
              <div className="relative aspect-[16/9] max-h-[480px] w-full rounded-2xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-100">
                <ResilientImage
                  src={readingManuscript.coverImage}
                  alt={readingManuscript.manuscriptTitle}
                  fallbackLabel={readingManuscript.accessionCode}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-slate-500">
                Folio Arsip Wakaf · {readingManuscript.accessionCode} — Status:{' '}
                {readingManuscript.conditionStatus}
              </figcaption>
            </figure>
          </header>

          {/* Centered Comfortable Serif Reading Column */}
          <div
            className={`max-w-3xl mx-auto rounded-2xl border shadow-sm p-6 lg:p-12 space-y-8 transition-colors ${paperBgClass}`}
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200/70">
              <span className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                Telaah Manuskrip · Halaman{' '}
                {String(readerState.currentPage).padStart(2, '0')}
              </span>
              <span className="text-xs text-slate-500 font-serif tabular-nums">
                {readerState.currentPage} / {readerState.totalPages}
              </span>
            </div>

            {renderReaderComfortStrip()}

            {/* Provenans, Status Kondisi & Riwayat Restorasi */}
            <div className="rounded-2xl bg-[#FBF9F5] border border-[#D4AF37]/35 p-5 lg:p-6 space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pb-4 border-b border-slate-200/70">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-800 font-bold">
                    Status Kondisi Arsip
                  </div>
                  <p className="text-sm font-serif font-bold text-[#0B1942] mt-1">
                    {readingManuscript.conditionStatus}
                  </p>
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-800 font-bold">
                    Era &amp; Asal Koleksi
                  </div>
                  <p className="text-sm font-serif font-semibold text-slate-800 mt-1">
                    {readingManuscript.originEra}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-800 font-bold">
                  Ringkasan Provenans (Provenance Summary)
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {readingManuscript.provenanceSummary}
                </p>
              </div>

              {readingManuscript.restorationHistory.length > 0 && (
                <div className="pt-3 border-t border-slate-200/70 space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0B1942] font-bold">
                    Riwayat Restorasi &amp; Konservasi Naskah
                  </div>
                  <ul className="space-y-1.5">
                    {readingManuscript.restorationHistory.map((step, i) => (
                      <li
                        key={i}
                        className="text-xs lg:text-sm text-slate-700 flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="text-amber-800 font-bold mt-0.5">
                          •
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Active Page Content from pages[] */}
            <div
              className={`tbi-reading-prose font-serif text-slate-800 ${proseSizeClass} leading-relaxed space-y-6 whitespace-pre-line`}
              style={getFormattedTextStyle(textFormat)}
            >
              {readerState.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className={
                    pIdx === 0 && useDropCap ? 'tbi-editorial-dropcap' : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <SanctumPaginationBar
              currentPage={readerState.currentPage}
              totalPages={readerState.totalPages}
              onPageChange={(nextPage) => {
                setReadingManuscriptPage(nextPage);
                scrollToTop();
              }}
            />

            <div className="pt-6 border-t border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setReadingManuscript(null);
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 text-xs lg:text-sm font-bold text-[#0B1942] hover:text-[#141888] transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Arsip Manuskrip Wakaf</span>
              </button>

              <button
                type="button"
                onClick={() => toggleManuscriptRead(readingManuscript.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer self-start lg:self-auto ${
                  isRead
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#0B1942] text-white border border-[#D4AF37]/40 hover:bg-[#141888]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {isRead
                    ? 'Manuskrip Telah Dikaji'
                    : 'Tandai Telah Dikaji'}
                </span>
              </button>
            </div>
          </div>
        </article>

        <BetaReadingJourneyBar
          currentView="donatur-abadi"
          currentStepIndex={5}
          currentStepTitle={`Donatur Naskah · ${readingManuscript.accessionCode}`}
          fontScale={fontScale}
          onChangeFontScale={onChangeFontScale}
          relatedItems={[
            {
              label: '← Kembali ke Donatur Naskah',
              onClick: () => {
                setReadingManuscript(null);
                scrollToTop();
              },
            },
            ...DONATUR_ABADI_SUBMENU.map((item) => ({
              label: item.pageTitle,
              active: activeSubmenu === item.id,
              onClick: () => {
                setReadingManuscript(null);
                onSelectSubmenu(item.id);
              },
            })),
          ]}
          prevTarget={{
            label: 'Kembali: Golden Dawn',
            onClick: () =>
              onNavigatePublicTarget
                ? onNavigatePublicTarget('golden-dawn', 'apa-itu-golden-dawn')
                : onBackToBeranda(),
          }}
          nextTarget={{
            label: 'Kembali ke Awal (Beranda)',
            onClick: () =>
              onNavigatePublicTarget
                ? onNavigatePublicTarget('public')
                : onBackToBeranda(),
          }}
        />
      </main>
    );
  }

  // =========================================================================
  // FASE 1: KATALOG KARTU & PLAKAT PENUTUP (Mobile 1 Kolom · PC 3 Kolom)
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F172A] pb-24 esoteric-white-bg">
      {renderTopSubmenuRail()}

      {/* =====================================================================
          HALAMAN 1: RIWAYAT DANA ABADI (ENDOWMENT HISTORY) — PROFIL DONATUR
         ===================================================================== */}
      {activeSubmenu === 'profil-donatur' && (
        <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-10 lg:pt-12 space-y-12">
          {/* Hero Section */}
          <section className="rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-gradient-to-br from-[#0B1942] via-[#102052] to-[#081231] text-white shadow-xl p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] font-mono uppercase tracking-[0.2em]">
                  <Award className="w-3.5 h-3.5" />
                  <span>
                    Donatur Abadi (Eternal Donors) · Riwayat Dana Abadi
                    (Endowment History)
                  </span>
                </div>
                <h1 className="font-serif text-3xl lg:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
                  Profil Donatur
                </h1>
                <div className="tbi-gold-hairline w-28" />
                <p className="tbi-reading-prose tbi-editorial-dropcap-dark text-slate-200 text-sm lg:text-base leading-relaxed">
                  Direktori kehormatan yang merekam{' '}
                  <strong>Riwayat Dana Abadi (Endowment History)</strong> para
                  dermawan, wali keilmuan, dan pelindung gerbang literasi. Klik
                  kartu mana pun untuk membaca biografi lengkap, motto, serta
                  jejak warisan abadi mereka.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3.5 shrink-0">
                <div className="p-4 rounded-xl bg-white/[0.06] border border-[#D4AF37]/30 backdrop-blur-sm">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37]">
                    Donatur Tercatat
                  </div>
                  <div className="font-serif text-2xl font-bold text-white mt-1 tabular-nums">
                    {endowmentDonors.length} Wali Abadi
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.06] border border-[#D4AF37]/30 backdrop-blur-sm">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37]">
                    Mandat Dana
                  </div>
                  <div className="font-serif text-2xl font-bold text-white mt-1 tabular-nums">
                    100 Tahun+
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Filter & Search Bar */}
          <section className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Filter Tingkat Donatur Abadi"
            >
              {ENDOWMENT_TIER_OPTIONS.map((tier) => (
                <button
                  key={tier}
                  type="button"
                  role="tab"
                  aria-selected={selectedTier === tier}
                  onClick={() => setSelectedTier(tier)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    selectedTier === tier
                      ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50 shadow-sm'
                      : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:bg-amber-50'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={donorQuery}
                onChange={(e) => setDonorQuery(e.target.value)}
                placeholder="Cari nama donatur atau dana abadi..."
                aria-label="Cari profil donatur atau riwayat dana abadi"
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-[#FBF9F5] text-xs lg:text-sm text-[#0B1942] focus:outline-none focus:ring-2 focus:ring-[#0B1942]/25"
              />
            </div>
          </section>

          {/* Direktori Donatur Abadi Grid (Mobile 1 Kolom · PC 3 Kolom) */}
          {filteredDonors.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center space-y-3 shadow-sm">
              <p className="font-serif text-lg font-bold text-[#0B1942]">
                Profil donatur tidak ditemukan
              </p>
              <p className="text-sm text-slate-600">
                Tidak ada entri Riwayat Dana Abadi yang cocok dengan kata kunci
                atau filter tier Anda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDonorQuery('');
                  setSelectedTier('Semua');
                }}
                className="px-4 py-2 rounded-xl bg-[#0B1942] text-amber-200 border border-[#D4AF37]/40 text-xs font-semibold cursor-pointer"
              >
                Tampilkan Semua Profil Donatur
              </button>
            </div>
          ) : (
            <div
              id="endowmentDonorsGrid"
              className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch"
            >
              {filteredDonors.map((donor) => {
                const readerState = getEndowmentDonorReaderState(donor, 1);
                const isRead = readDonorIds.includes(donor.id);

                return (
                  <article
                    key={donor.id}
                    className="relative h-full group rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full rounded-t-2xl overflow-hidden bg-[#0B1942] shrink-0">
                      <ResilientImage
                        src={donor.portrait}
                        alt={donor.name}
                        fallbackLabel={donor.code}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#081231]/80 via-[#081231]/20 to-transparent" />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded bg-[#0B1942]/95 border border-[#D4AF37]/50 text-[#D4AF37] text-[10px] font-mono uppercase tracking-wider font-bold truncate max-w-[62%]">
                          {donor.tier}
                        </span>
                        <span className="px-2.5 py-1 rounded bg-[#081231]/90 border border-white/20 text-amber-100 text-[10px] font-mono font-semibold whitespace-nowrap shrink-0 tabular-nums">
                          {donor.endowmentYear}
                        </span>
                      </div>
                      {isRead && (
                        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-emerald-900/90 border border-emerald-400/40 text-emerald-200 text-[10px] font-mono flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Biografi Dibaca</span>
                        </div>
                      )}
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                          <span className="truncate">{donor.code}</span>
                          <span className="shrink-0 font-semibold text-amber-800 tabular-nums">
                            {readerState.totalPages} Halaman Biografi
                          </span>
                        </div>

                        <div className="space-y-1">
                          <h2 className="font-serif text-xl font-bold text-[#0B1942] group-hover:text-[#141888] transition-colors leading-snug line-clamp-2">
                            <button
                              type="button"
                              id={`btn-open-donor-${donor.id}`}
                              onClick={() => openDonorReader(donor, 1)}
                              className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0 after:z-0 cursor-pointer"
                            >
                              {donor.name}
                            </button>
                          </h2>
                          <p className="font-serif text-xs font-semibold text-[#141888] line-clamp-1">
                            {donor.titleRole}
                          </p>
                        </div>

                        <blockquote className="rounded-xl bg-[#FBF9F5] border border-[#D4AF37]/30 px-3.5 py-2.5 font-serif italic text-xs text-slate-700 leading-relaxed line-clamp-3">
                          “{donor.motto}”
                        </blockquote>
                      </div>

                      <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-slate-500 truncate">
                          {donor.milestones.length} Tonggak Abadi
                        </span>
                        <span className="text-xs font-serif font-bold text-[#0B1942] group-hover:text-[#D4AF37] inline-flex items-center gap-1 shrink-0 transition-colors">
                          <span>Baca Biografi &amp; Warisan</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Penghormatan Penutup (Gold-Framed Editorial Plaque) */}
          {renderClosingTributePlaque(false)}

          {/* Cross-navigation footer bar */}
          <div className="rounded-2xl bg-gradient-to-r from-[#0B1942] via-[#102052] to-[#081231] text-white p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border border-[#D4AF37]/40 shadow-lg">
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37]">
                Navigasi Donatur Abadi Berikutnya
              </div>
              <p className="font-serif text-lg lg:text-xl font-bold [text-wrap:balance]">
                Jelajahi Arsip Donatur Naskah &amp; Piagam Penjaga Gerbang
                Lentera Esoteris
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onSelectSubmenu('donatur-naskah');
                  scrollToTop();
                }}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-colors cursor-pointer"
              >
                Buka Donatur Naskah
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectSubmenu('penutup');
                  scrollToTop();
                }}
                className="px-4 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-amber-400 text-[#0B1942] text-xs font-bold transition-colors cursor-pointer"
              >
                Buka Halaman Penutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          HALAMAN 2: RIWAYAT NASKAH (MANUSCRIPT HISTORY) — DONATUR NASKAH
         ===================================================================== */}
      {activeSubmenu === 'donatur-naskah' && (
        <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-10 lg:pt-12 space-y-12">
          {/* Hero Section */}
          <section className="rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-gradient-to-br from-[#0B1942] via-[#102052] to-[#081231] text-white shadow-xl p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] font-mono uppercase tracking-[0.2em]">
                  <ScrollText className="w-3.5 h-3.5" />
                  <span>
                    Donatur Abadi (Eternal Donors) · Riwayat Naskah (Manuscript
                    History)
                  </span>
                </div>
                <h1 className="font-serif text-3xl lg:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
                  Donatur Naskah
                </h1>
                <div className="tbi-gold-hairline w-28" />
                <p className="tbi-reading-prose tbi-editorial-dropcap-dark text-slate-200 text-sm lg:text-base leading-relaxed">
                  Galeri arsip <strong>Riwayat Naskah (Manuscript History)</strong>{' '}
                  yang mendokumentasikan manuskrip langka, asal-usul historis
                  (provenans), serta dedikasi para{' '}
                  <strong>Donatur Naskah</strong>. Pilih kartu naskah untuk
                  memasuki ruang telaah multi-halaman penuh.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.06] border border-[#D4AF37]/30 backdrop-blur-sm shrink-0">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37]">
                  Koleksi Naskah Hibah · {readManuscriptIds.length}/
                  {manuscriptDonors.length} Dikaji
                </div>
                <div className="font-serif text-2xl font-bold text-white mt-1 tabular-nums">
                  {manuscriptDonors.length} Manuskrip Abadi
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Telaah Manuskrip &amp; Provenans Multi-Halaman
                </div>
              </div>
            </div>
          </section>

          {/* Filter & Search Bar */}
          <section className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Filter Kategori Naskah"
            >
              {MANUSCRIPT_CATEGORY_OPTIONS.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50 shadow-sm'
                      : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:bg-amber-50'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={manuscriptQuery}
                onChange={(e) => setManuscriptQuery(e.target.value)}
                placeholder="Cari judul naskah, kode, atau donatur..."
                aria-label="Cari riwayat naskah atau nama donatur naskah"
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-[#FBF9F5] text-xs lg:text-sm text-[#0B1942] focus:outline-none focus:ring-2 focus:ring-[#0B1942]/25"
              />
            </div>
          </section>

          {/* Arsip Manuskrip Wakaf Grid (Mobile 1 Kolom · PC 3 Kolom) */}
          {filteredManuscripts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center space-y-3 shadow-sm">
              <p className="font-serif text-lg font-bold text-[#0B1942]">
                Riwayat naskah tidak ditemukan
              </p>
              <p className="text-sm text-slate-600">
                Tidak ada naskah yang sesuai dengan pencarian atau kategori yang
                dipilih.
              </p>
              <button
                type="button"
                onClick={() => {
                  setManuscriptQuery('');
                  setSelectedCategory('Semua');
                }}
                className="px-4 py-2 rounded-xl bg-[#0B1942] text-amber-200 border border-[#D4AF37]/40 text-xs font-semibold cursor-pointer"
              >
                Tampilkan Semua Naskah
              </button>
            </div>
          ) : (
            <div
              id="manuscriptDonorsGrid"
              className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch"
            >
              {filteredManuscripts.map((entry) => {
                const readerState = getManuscriptDonorReaderState(entry, 1);
                const isRead = readManuscriptIds.includes(entry.id);

                return (
                  <article
                    key={entry.id}
                    className="relative h-full group rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full rounded-t-2xl overflow-hidden bg-[#0B1942] shrink-0">
                      <ResilientImage
                        src={entry.coverImage}
                        alt={entry.manuscriptTitle}
                        fallbackLabel={entry.accessionCode}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#081231]/85 via-[#081231]/25 to-transparent" />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded bg-[#0B1942]/95 border border-[#D4AF37]/50 text-[#D4AF37] text-[10px] font-mono uppercase tracking-wider font-bold truncate max-w-[58%]">
                          {entry.category}
                        </span>
                        <span className="px-2.5 py-1 rounded bg-[#081231]/90 border border-white/20 text-amber-100 text-[10px] font-mono truncate max-w-[40%]">
                          {entry.originEra}
                        </span>
                      </div>
                      {isRead && (
                        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-emerald-900/90 border border-emerald-400/40 text-emerald-200 text-[10px] font-mono flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Telah Dikaji</span>
                        </div>
                      )}
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                          <span className="truncate">{entry.accessionCode}</span>
                          <span className="shrink-0 font-semibold text-amber-800 tabular-nums">
                            {readerState.totalPages} Halaman Naskah
                          </span>
                        </div>

                        <div className="space-y-1">
                          <h2 className="font-serif text-lg lg:text-xl font-bold text-[#0B1942] group-hover:text-[#141888] transition-colors leading-snug line-clamp-2">
                            <button
                              type="button"
                              id={`btn-open-manuscript-${entry.id}`}
                              onClick={() => openManuscriptReader(entry, 1)}
                              className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0 after:z-0 cursor-pointer"
                            >
                              {entry.manuscriptTitle}
                            </button>
                          </h2>
                          <p className="font-serif text-xs font-semibold text-[#141888] line-clamp-1">
                            Pewakaf: {entry.donorName}
                          </p>
                        </div>

                        <p className="tbi-reading-prose text-slate-600 text-sm leading-relaxed line-clamp-2">
                          {readerState.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-slate-500 truncate">
                          {entry.donatedDate}
                        </span>
                        <span className="text-xs font-serif font-bold text-[#0B1942] group-hover:text-[#D4AF37] inline-flex items-center gap-1 shrink-0 transition-colors">
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Telaah Manuskrip</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Penghormatan Penutup (Gold-Framed Editorial Plaque) */}
          {renderClosingTributePlaque(false)}

          {/* Cross-navigation footer bar */}
          <div className="rounded-2xl bg-gradient-to-r from-[#0B1942] via-[#102052] to-[#081231] text-white p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border border-[#D4AF37]/40 shadow-lg">
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37]">
                Navigasi Donatur Abadi
              </div>
              <p className="font-serif text-lg lg:text-xl font-bold [text-wrap:balance]">
                Jelajahi Direktori Profil Donatur &amp; Halaman Penutup Penjaga
                Gerbang Lentera Esoteris
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onSelectSubmenu('profil-donatur');
                  scrollToTop();
                }}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-colors cursor-pointer"
              >
                Kembali ke Profil Donatur
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectSubmenu('penutup');
                  scrollToTop();
                }}
                className="px-4 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-amber-400 text-[#0B1942] text-xs font-bold transition-colors cursor-pointer"
              >
                Buka Halaman Penutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          HALAMAN 3: PENUTUP — PLAKAT PENGHORMATAN PENJAGA GERBANG LENTERA ESOTERIS
         ===================================================================== */}
      {activeSubmenu === 'penutup' && (
        <div className="max-w-5xl mx-auto px-4 lg:px-8 pt-10 lg:pt-14 space-y-10">
          {renderClosingTributePlaque(true)}

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                onSelectSubmenu('profil-donatur');
                scrollToTop();
              }}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 hover:border-[#D4AF37]/50 text-xs font-semibold text-[#0B1942] transition-colors cursor-pointer"
            >
              Kembali ke Profil Donatur (Riwayat Dana Abadi)
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectSubmenu('donatur-naskah');
                scrollToTop();
              }}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 hover:border-[#D4AF37]/50 text-xs font-semibold text-[#0B1942] transition-colors cursor-pointer"
            >
              Buka Donatur Naskah (Riwayat Naskah)
            </button>
          </div>
        </div>
      )}

      <BetaReadingJourneyBar
        currentView="donatur-abadi"
        currentStepIndex={5}
        currentStepTitle={`Donatur Abadi · ${activeSubmenuMeta.pageTitle}`}
        fontScale={fontScale}
        onChangeFontScale={onChangeFontScale}
        relatedItems={DONATUR_ABADI_SUBMENU.map((item) => ({
          label: item.pageTitle,
          active: activeSubmenu === item.id,
          onClick: () => {
            onSelectSubmenu(item.id);
            scrollToTop();
          },
        }))}
        prevTarget={{
          label: 'Kembali: Golden Dawn',
          onClick: () =>
            onNavigatePublicTarget
              ? onNavigatePublicTarget('golden-dawn', 'apa-itu-golden-dawn')
              : onBackToBeranda(),
        }}
        nextTarget={{
          label: 'Kembali ke Awal (Beranda)',
          onClick: () =>
            onNavigatePublicTarget
              ? onNavigatePublicTarget('public')
              : onBackToBeranda(),
        }}
      />
    </div>
  );
};
