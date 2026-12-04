import React, { useState, useEffect } from 'react';
import {
  KeyRound,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Sparkles,
  Image as ImageIcon,
  Network,
  Compass,
  ScrollText,
  SlidersHorizontal,
  Crown,
} from 'lucide-react';
import {
  KapsulWaktuSubmenuId,
  MainViewMode,
  KapsulWaktuFeatureDoc,
  GaleriSeniArtwork,
  SephirotBlogEntry,
  KAPSUL_WAKTU_SUBMENU,
  KAPSUL_WAKTU_FEATURES,
  GALERI_SENI_ARTWORKS,
  SEPHIROT_MATRIX_CONTENT,
  DEFAULT_SEPHIROT_BLOGS,
  getKapsulFeatureReaderState,
  getGaleriArtworkReaderState,
  getSephirotBlogReaderState,
} from '../utils/sanctumLogic';
import { ResilientImage } from './ResilientImage';
import { BetaReadingJourneyBar } from './BetaReadingJourneyBar';
import { SanctumPaginationBar } from './SanctumPaginationBar';

interface KapsulWaktuViewProps {
  activeSubmenu: KapsulWaktuSubmenuId;
  kapsulFeatures?: KapsulWaktuFeatureDoc[];
  galeriArtworks?: GaleriSeniArtwork[];
  sephirotBlogs?: SephirotBlogEntry[];
  onSelectSubmenu: (id: KapsulWaktuSubmenuId) => void;
  onOpenFounderDashboard?: () => void;
  onBackToBeranda: () => void;
  onNavigatePublicTarget?: (view: MainViewMode, subTarget?: string) => void;
  fontScale?: number;
  onChangeFontScale?: (scale: number) => void;
  resetSignal?: number;
}

const cleanEditorialSubtitle = (raw: string): string =>
  raw
    .replace(/\s*·\s*Baca Blog\s*·\s*Halaman PDF:\s*Halaman\s*\d+\s*dari\s*\d+/gi, '')
    .replace(/\s*·\s*Halaman PDF:\s*Halaman\s*\d+\s*dari\s*\d+/gi, '')
    .replace(/&\s*Halaman PDF/gi, '& Kajian Editorial')
    .replace(/\bHalaman PDF\b/gi, 'Arsip Multi-Halaman')
    .trim();

export const KapsulWaktuView: React.FC<KapsulWaktuViewProps> = ({
  activeSubmenu,
  kapsulFeatures = KAPSUL_WAKTU_FEATURES,
  galeriArtworks = GALERI_SENI_ARTWORKS,
  sephirotBlogs = DEFAULT_SEPHIROT_BLOGS,
  onSelectSubmenu,
  onOpenFounderDashboard,
  onBackToBeranda,
  onNavigatePublicTarget,
  fontScale = 1,
  onChangeFontScale,
  resetSignal,
}) => {
  const [readingFeatureDoc, setReadingFeatureDoc] =
    useState<KapsulWaktuFeatureDoc | null>(null);
  const [readingFeaturePage, setReadingFeaturePage] = useState<number>(1);

  const [readingGaleriArtwork, setReadingGaleriArtwork] =
    useState<GaleriSeniArtwork | null>(null);
  const [readingGaleriPage, setReadingGaleriPage] = useState<number>(1);

  const [readingSephirotBlog, setReadingSephirotBlog] =
    useState<SephirotBlogEntry | null>(null);
  const [readingSephirotPage, setReadingSephirotPage] = useState<number>(1);

  const [readFeatures, setReadFeatures] = useState<Record<string, boolean>>({});
  const [readGaleriBlogs, setReadGaleriBlogs] = useState<Record<number, boolean>>(
    {}
  );
  const [readSephirotBlogs, setReadSephirotBlogs] = useState<
    Record<number, boolean>
  >({});

  const [readerFontSize, setReaderFontSize] = useState<
    'normal' | 'large' | 'xlarge'
  >('large');
  const [readerPaperTone, setReaderPaperTone] = useState<'pure' | 'warm'>(
    'pure'
  );

  // Close open full-article reader when switching submenu or triggering header reset
  useEffect(() => {
    setReadingFeatureDoc(null);
    setReadingGaleriArtwork(null);
    setReadingSephirotBlog(null);
    setReadingFeaturePage(1);
    setReadingGaleriPage(1);
    setReadingSephirotPage(1);
  }, [activeSubmenu, resetSignal]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenFeatureReader = (doc: KapsulWaktuFeatureDoc) => {
    setReadingGaleriArtwork(null);
    setReadingSephirotBlog(null);
    setReadingFeatureDoc(doc);
    setReadingFeaturePage(1);
    scrollToTop();
  };

  const handleOpenGaleriReader = (art: GaleriSeniArtwork) => {
    setReadingFeatureDoc(null);
    setReadingSephirotBlog(null);
    setReadingGaleriArtwork(art);
    setReadingGaleriPage(1);
    scrollToTop();
  };

  const handleOpenSephirotReader = (blog: SephirotBlogEntry) => {
    setReadingFeatureDoc(null);
    setReadingGaleriArtwork(null);
    setReadingSephirotBlog(blog);
    setReadingSephirotPage(1);
    scrollToTop();
  };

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
    <div className="bg-[#FDFCF7]/95 backdrop-blur-md border-b border-slate-200/80 sticky top-16 lg:top-20 z-30 shadow-2xs">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-2.5 lg:py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 lg:gap-4">
        <div className="hidden lg:flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.18em] text-[#0B1942] shrink-0">
          <KeyRound className="w-4 h-4 text-[#D4AF37]" />
          <span>Kapsul Waktu</span>
        </div>

        <div
          role="tablist"
          aria-label="Submenu Navigasi Kapsul Waktu"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full pb-0.5 lg:pb-0 lg:flex-wrap"
        >
          {KAPSUL_WAKTU_SUBMENU.map((item) => {
            const isActive = activeSubmenu === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setReadingFeatureDoc(null);
                  setReadingGaleriArtwork(null);
                  setReadingSephirotBlog(null);
                  onSelectSubmenu(item.id);
                  if (item.isSeparatePage) {
                    scrollToTop();
                  } else {
                    setTimeout(() => {
                      const el = document.getElementById(`section-${item.id}`);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 50);
                  }
                }}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50 shadow-xs'
                    : 'bg-white border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/60 hover:text-[#0B1942]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  // =========================================================================
  // KARTU KATALOG A: DOKUMEN KAPSUL WAKTU (KapsulWaktuFeatureDoc)
  // =========================================================================
  const renderFeatureEditorialCard = (doc: KapsulWaktuFeatureDoc) => {
    const state = getKapsulFeatureReaderState(doc, 1);
    const isHighlighted = activeSubmenu === doc.id;
    const badgeCode = doc.pdfDocumentCode || doc.standardKey;

    return (
      <article
        key={doc.id}
        id={`section-${doc.id}`}
        className={`relative h-full bg-white rounded-2xl border shadow-sm hover:shadow-xl hover:border-[#D4AF37]/70 transition-all duration-300 overflow-hidden flex flex-col group scroll-mt-32 ${
          isHighlighted
            ? 'border-[#0B1942] ring-2 ring-[#D4AF37]/35'
            : 'border-slate-200/80'
        }`}
      >
        {/* Cover Image (aspect-[16/10], rounded-t-2xl, hover zoom) */}
        <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden rounded-t-2xl border-b border-slate-100">
          <ResilientImage
            src={doc.image}
            alt={doc.title}
            fallbackLabel={doc.label}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/45 via-transparent to-transparent" />
        </div>

        {/* Card Content */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="inline-block px-2.5 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-serif font-bold uppercase tracking-widest truncate max-w-[180px]">
                  {badgeCode}
                </span>
                <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-amber-800">
                  {doc.label}
                </span>
              </div>
              <span className="text-[11px] font-serif text-slate-500 tabular-nums shrink-0">
                {state.totalPages} Hal
              </span>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-serif font-bold text-lg lg:text-xl text-[#0B1942] group-hover:text-[#141888] transition-colors leading-snug line-clamp-2">
                <button
                  type="button"
                  id={`btn-open-kapsul-${doc.id}`}
                  onClick={() => handleOpenFeatureReader(doc)}
                  className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0 after:z-0 cursor-pointer"
                >
                  {doc.title}
                </button>
              </h3>
              <p className="font-serif text-xs font-semibold text-[#141888] line-clamp-1">
                {cleanEditorialSubtitle(doc.subtitle)}
              </p>
            </div>

            <p className="tbi-reading-prose text-slate-600 text-sm leading-relaxed line-clamp-2">
              {state.excerpt}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
            <span className="text-[11px] font-mono text-slate-500 truncate">
              {doc.standardKey}
            </span>
            <span className="text-xs font-serif font-bold text-[#0B1942] group-hover:text-[#D4AF37] inline-flex items-center gap-1 shrink-0 transition-colors">
              <span>Buka Arsip Kapsul</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </article>
    );
  };

  // =========================================================================
  // KARTU KATALOG B: GALERI SENI (GaleriSeniArtwork)
  // =========================================================================
  const renderGaleriEditorialCard = (art: GaleriSeniArtwork) => {
    const state = getGaleriArtworkReaderState(art, 1);

    return (
      <article
        key={art.id}
        id={`galeri-gulir-${art.id}`}
        className="relative h-full bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/70 transition-all duration-300 overflow-hidden flex flex-col group scroll-mt-32"
      >
        {/* Framed Artwork Cover (aspect-[16/10], rounded-t-2xl, hover zoom) */}
        <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden rounded-t-2xl border-b border-[#D4AF37]/25">
          <ResilientImage
            src={art.image}
            alt={art.title}
            fallbackLabel={art.archiveCode}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/45 via-transparent to-transparent" />
        </div>

        {/* Card Content */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="inline-block px-2.5 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-serif font-bold uppercase tracking-widest shrink-0">
                  {art.archiveCode}
                </span>
                <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-amber-800 line-clamp-1">
                  {art.medium}
                </span>
              </div>
              <span className="text-[11px] font-serif text-slate-500 tabular-nums shrink-0">
                {state.totalPages} Hal
              </span>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-serif font-bold text-lg lg:text-xl text-[#0B1942] group-hover:text-[#141888] transition-colors leading-snug line-clamp-2">
                <button
                  type="button"
                  id={`btn-baca-blog-galeri-${art.id}`}
                  onClick={() => handleOpenGaleriReader(art)}
                  className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0 after:z-0 cursor-pointer"
                >
                  {art.title}
                </button>
              </h3>
              <p className="font-serif text-xs font-semibold text-[#141888] line-clamp-1">
                {art.author} · {art.scrollOrder}
              </p>
            </div>

            <p className="tbi-reading-prose text-slate-600 text-sm leading-relaxed line-clamp-2">
              {state.excerpt}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
            <span className="text-xs font-mono text-slate-500 truncate">
              {art.date}
            </span>
            <span className="text-xs font-serif font-bold text-[#0B1942] group-hover:text-[#D4AF37] inline-flex items-center gap-1 shrink-0 transition-colors">
              <span>Telaah Karya Seni</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </article>
    );
  };

  // =========================================================================
  // KARTU KATALOG C: PETA SEPHIROT (SephirotBlogEntry)
  // =========================================================================
  const renderSephirotEditorialCard = (blog: SephirotBlogEntry) => {
    const state = getSephirotBlogReaderState(blog, 1);

    return (
      <article
        key={blog.id}
        id={`sephirot-card-${blog.id}`}
        className="relative h-full bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/70 transition-all duration-300 overflow-hidden flex flex-col group scroll-mt-32"
      >
        {/* Illustrative Cover (aspect-[16/10], rounded-t-2xl, hover zoom) */}
        <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden rounded-t-2xl border-b border-slate-100">
          <ResilientImage
            src={blog.image}
            alt={blog.title}
            fallbackLabel={blog.blogNumberLabel}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/45 via-transparent to-transparent" />
        </div>

        {/* Card Content */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="inline-block px-2.5 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-serif font-bold uppercase tracking-widest truncate max-w-[180px]">
                  {blog.code}
                </span>
                <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-amber-800 line-clamp-1">
                  {blog.pillar || blog.sephirotScope}
                </span>
              </div>
              <span className="text-[11px] font-serif text-slate-500 tabular-nums shrink-0">
                {state.totalPages} Hal
              </span>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-serif font-bold text-lg lg:text-xl text-[#0B1942] group-hover:text-[#141888] transition-colors leading-snug line-clamp-2">
                <button
                  type="button"
                  id={`btn-baca-blog-sephirot-${blog.id}`}
                  onClick={() => handleOpenSephirotReader(blog)}
                  className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0 after:z-0 cursor-pointer"
                >
                  {blog.title}
                </button>
              </h3>
              <p className="font-serif text-xs font-semibold text-[#141888] line-clamp-1">
                {blog.sephirotScope} · {blog.author}
              </p>
            </div>

            <p className="tbi-reading-prose text-slate-600 text-sm leading-relaxed line-clamp-2">
              {state.excerpt}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
            <span className="text-xs font-mono text-slate-500 truncate">
              {blog.blogNumberLabel}
            </span>
            <span className="text-xs font-serif font-bold text-[#0B1942] group-hover:text-[#D4AF37] inline-flex items-center gap-1 shrink-0 transition-colors">
              <span>Baca Kajian Sephirot</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </article>
    );
  };

  // =========================================================================
  // FASE 2A: RUANG BACA PENUH — DOKUMEN KAPSUL WAKTU (KapsulWaktuFeatureDoc)
  // =========================================================================
  if (readingFeatureDoc) {
    const readerState = getKapsulFeatureReaderState(
      readingFeatureDoc,
      readingFeaturePage
    );
    const isRead = !!readFeatures[readingFeatureDoc.id];
    const useDropCap = readerState.currentPage === 1;
    const isGaleriOrSephirotIntro =
      readingFeatureDoc.id === 'galeri-seni' ||
      readingFeatureDoc.id === 'peta-sephirot';

    return (
      <main id="kapsulFeatureArticleReader" className="flex-1 esoteric-white-bg">
        {renderTopSubmenuRail()}

        <article className="py-10 lg:py-16 max-w-5xl mx-auto px-4 lg:px-8 space-y-10">
          {/* Top Navigation Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
            <button
              type="button"
              onClick={() => {
                setReadingFeatureDoc(null);
                scrollToTop();
              }}
              className="inline-flex items-center gap-2 self-start px-4 py-2.5 rounded-xl bg-white hover:bg-[#0B1942] text-[#0B1942] hover:text-white border border-slate-200 hover:border-[#0B1942] text-xs lg:text-sm font-bold transition shadow-2xs cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
              <span>Kembali ke Kapsul Waktu</span>
            </button>

            <div className="flex flex-wrap items-center gap-3">
              {isGaleriOrSephirotIntro && (
                <button
                  type="button"
                  onClick={() => {
                    setReadingFeatureDoc(null);
                    onSelectSubmenu(
                      readingFeatureDoc.id as KapsulWaktuSubmenuId
                    );
                    scrollToTop();
                  }}
                  className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FBF9F5] border border-[#D4AF37]/50 hover:bg-[#0B1942] text-[#0B1942] hover:text-white text-xs font-bold transition cursor-pointer"
                >
                  <span>
                    Buka Koleksi{' '}
                    {readingFeatureDoc.id === 'galeri-seni'
                      ? 'Galeri Seni'
                      : 'Peta Sephirot'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </button>
              )}
              {onOpenFounderDashboard && (
                <button
                  type="button"
                  onClick={onOpenFounderDashboard}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1942] hover:bg-[#141888] text-amber-200 border border-[#D4AF37]/40 text-xs font-bold transition cursor-pointer"
                >
                  <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Kelola di Dasbor Pendiri</span>
                </button>
              )}
            </div>
          </div>

          {/* Authoritative Archive Header */}
          <header className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-serif font-bold uppercase tracking-widest">
                {readingFeatureDoc.pdfDocumentCode ||
                  readingFeatureDoc.standardKey}
              </span>
              <span className="text-xs font-serif font-bold uppercase tracking-widest text-amber-800">
                {readingFeatureDoc.standardKey}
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
              {readingFeatureDoc.title}
            </h1>

            <p className="font-serif text-base lg:text-xl font-semibold text-[#141888] leading-relaxed">
              {cleanEditorialSubtitle(readingFeatureDoc.subtitle)}
            </p>

            {(readingFeatureDoc.blogAuthor || readingFeatureDoc.blogDate) && (
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                {readingFeatureDoc.blogAuthor && (
                  <span>
                    Kurator:{' '}
                    <strong className="font-semibold text-[#0B1942]">
                      {readingFeatureDoc.blogAuthor}
                    </strong>
                  </span>
                )}
                {readingFeatureDoc.blogAuthor && readingFeatureDoc.blogDate && (
                  <span aria-hidden="true" className="text-[#D4AF37]">
                    ·
                  </span>
                )}
                {readingFeatureDoc.blogDate && (
                  <span>{readingFeatureDoc.blogDate}</span>
                )}
              </div>
            )}

            <div className="tbi-gold-hairline w-32" />

            <figure className="pt-2">
              <div className="relative aspect-[16/9] max-h-[480px] w-full rounded-2xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-100">
                <ResilientImage
                  src={readingFeatureDoc.image}
                  alt={readingFeatureDoc.title}
                  fallbackLabel={readingFeatureDoc.label}
                  className="w-full h-full object-cover"
                />
              </div>
            </figure>
          </header>

          {/* Centered Comfortable Serif Reading Column */}
          <div
            className={`max-w-3xl mx-auto rounded-2xl border shadow-sm p-6 lg:p-12 space-y-8 transition-colors ${paperBgClass}`}
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200/70">
              <span className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                {readingFeatureDoc.label} · Halaman{' '}
                {String(readerState.currentPage).padStart(2, '0')}
              </span>
              <span className="text-xs text-slate-500 font-serif tabular-nums">
                {readerState.currentPage} / {readerState.totalPages}
              </span>
            </div>

            {renderReaderComfortStrip()}

            {/* Page 1: Primary Narrative (description) + Gold-Accented KeyPoints Box */}
            {readerState.currentPage === 1 && (
              <div className="space-y-7">
                {readerState.hasDistinctLead && (
                  <p
                    className={`tbi-reading-prose font-serif text-slate-800 ${proseSizeClass} leading-relaxed whitespace-pre-line tbi-editorial-dropcap`}
                  >
                    {readingFeatureDoc.description}
                  </p>
                )}

                {readingFeatureDoc.keyPoints.length > 0 && (
                  <aside
                    aria-label="Poin Kunci Arsip Kapsul Waktu"
                    className="rounded-2xl bg-[#FBF9F5] border border-[#D4AF37]/50 p-6 lg:p-7 space-y-3.5"
                  >
                    <p className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                      <span>Poin Kunci Standardisasi &amp; Kajian</span>
                    </p>
                    <ul className="space-y-2.5">
                      {readingFeatureDoc.keyPoints.map((pt, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </aside>
                )}
              </div>
            )}

            {/* Active Page Paragraphs from pages[] / pdfOpeningPages[] */}
            <div
              className={`tbi-reading-prose font-serif text-slate-800 ${proseSizeClass} leading-relaxed space-y-6 whitespace-pre-line`}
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

            <SanctumPaginationBar
              currentPage={readerState.currentPage}
              totalPages={readerState.totalPages}
              onPageChange={(nextPage) => {
                setReadingFeaturePage(nextPage);
                scrollToTop();
              }}
            />

            <div className="pt-6 border-t border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setReadingFeatureDoc(null);
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 text-xs lg:text-sm font-bold text-[#0B1942] hover:text-[#141888] transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Kapsul Waktu</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setReadFeatures((prev) => ({
                    ...prev,
                    [readingFeatureDoc.id]: !prev[readingFeatureDoc.id],
                  }))
                }
                className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer self-start lg:self-auto ${
                  isRead
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#0B1942] text-white border border-[#D4AF37]/40 hover:bg-[#141888]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {isRead
                    ? 'Arsip Telah Ditandai Selesai'
                    : 'Tandai Selesai Dibaca'}
                </span>
              </button>
            </div>
          </div>
        </article>

        <BetaReadingJourneyBar
          currentView="kapsul-waktu"
          currentStepIndex={3}
          currentStepTitle={`Kapsul Waktu · ${readingFeatureDoc.label}`}
          fontScale={fontScale}
          onChangeFontScale={onChangeFontScale}
          relatedItems={[
            {
              label: '← Kembali ke Kapsul Waktu',
              onClick: () => {
                setReadingFeatureDoc(null);
                scrollToTop();
              },
            },
            {
              label: 'Galeri Seni',
              onClick: () => {
                setReadingFeatureDoc(null);
                onSelectSubmenu('galeri-seni');
              },
            },
            {
              label: 'Peta Sephirot',
              onClick: () => {
                setReadingFeatureDoc(null);
                onSelectSubmenu('peta-sephirot');
              },
            },
          ]}
          prevTarget={{
            label: 'Kembali: Orbit Codex',
            onClick: () =>
              onNavigatePublicTarget
                ? onNavigatePublicTarget('codex', 'apa-itu-codex')
                : onBackToBeranda(),
          }}
          nextTarget={
            onNavigatePublicTarget
              ? {
                  label: 'Lanjut: Golden Dawn (Tahap 4)',
                  onClick: () =>
                    onNavigatePublicTarget('golden-dawn', 'apa-itu-golden-dawn'),
                }
              : undefined
          }
        />
      </main>
    );
  }

  // =========================================================================
  // FASE 2B: RUANG BACA PENUH — KARYA GALERI SENI (GaleriSeniArtwork)
  // =========================================================================
  if (readingGaleriArtwork) {
    const readerState = getGaleriArtworkReaderState(
      readingGaleriArtwork,
      readingGaleriPage
    );
    const isRead = !!readGaleriBlogs[readingGaleriArtwork.id];
    const useDropCap = readerState.currentPage === 1;

    return (
      <main id="galeriArtworkArticleReader" className="flex-1 esoteric-white-bg">
        {renderTopSubmenuRail()}

        <article className="py-10 lg:py-16 max-w-5xl mx-auto px-4 lg:px-8 space-y-10">
          {/* Top Navigation Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setReadingGaleriArtwork(null);
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#0B1942] text-[#0B1942] hover:text-white border border-slate-200 hover:border-[#0B1942] text-xs lg:text-sm font-bold transition shadow-2xs cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Galeri Seni</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setReadingGaleriArtwork(null);
                  onSelectSubmenu('apa-itu-kapsul-waktu');
                  scrollToTop();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FBF9F5] border border-slate-200 hover:border-[#D4AF37]/60 text-xs font-semibold text-slate-700 hover:text-[#0B1942] transition cursor-pointer"
              >
                <span>Kapsul Waktu</span>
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

          {/* Authoritative Curatorial Header */}
          <header className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-serif font-bold uppercase tracking-widest">
                {readingGaleriArtwork.archiveCode}
              </span>
              <span className="text-xs font-serif font-bold uppercase tracking-widest text-amber-800">
                {readingGaleriArtwork.medium}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-xs font-serif font-bold text-[#0B1942] tabular-nums">
                {readingGaleriArtwork.scrollOrder} · Halaman{' '}
                {readerState.currentPage} dari {readerState.totalPages}
              </span>
            </div>

            <h1
              className="font-serif text-3xl lg:text-5xl font-bold text-[#0B1942] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              {readingGaleriArtwork.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span>
                Kurator:{' '}
                <strong className="font-semibold text-[#0B1942]">
                  {readingGaleriArtwork.author}
                </strong>
              </span>
              <span aria-hidden="true" className="text-[#D4AF37]">
                ·
              </span>
              <span>{readingGaleriArtwork.date}</span>
            </div>

            <div className="tbi-gold-hairline w-32" />

            {/* Museum Curatorial Artwork Frame */}
            <figure className="pt-2">
              <div className="p-3 lg:p-5 rounded-2xl bg-[#0B1942] border border-[#D4AF37]/50 shadow-2xl space-y-3">
                <div className="relative aspect-[16/9] max-h-[520px] w-full rounded-xl overflow-hidden border border-[#D4AF37]/30 bg-slate-950">
                  <ResilientImage
                    src={readingGaleriArtwork.image}
                    alt={readingGaleriArtwork.title}
                    fallbackLabel={readingGaleriArtwork.archiveCode}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 px-1 text-xs text-slate-200">
                  <span className="font-serif font-bold tracking-wider uppercase text-[#D4AF37]">
                    {readingGaleriArtwork.archiveCode} ·{' '}
                    {readingGaleriArtwork.blogNumberLabel}
                  </span>
                  <span className="font-serif text-slate-300">
                    Medium: {readingGaleriArtwork.medium}
                  </span>
                </figcaption>
              </div>
            </figure>
          </header>

          {/* Curatorial Narrative + Multi-Page Continuation */}
          <div
            className={`max-w-3xl mx-auto rounded-2xl border shadow-sm p-6 lg:p-12 space-y-8 transition-colors ${paperBgClass}`}
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200/70">
              <span className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                Uraian Kuratorial · Halaman{' '}
                {String(readerState.currentPage).padStart(2, '0')}
              </span>
              <span className="text-xs text-slate-500 font-serif tabular-nums">
                {readerState.currentPage} / {readerState.totalPages}
              </span>
            </div>

            {renderReaderComfortStrip()}

            {readerState.currentPage === 1 && readerState.hasDistinctLead && (
              <p className="tbi-reading-prose font-serif text-slate-800 text-lg leading-relaxed whitespace-pre-line tbi-editorial-dropcap">
                {readingGaleriArtwork.description}
              </p>
            )}

            <div
              className={`tbi-reading-prose font-serif text-slate-800 ${proseSizeClass} leading-relaxed space-y-6 whitespace-pre-line`}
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

            <SanctumPaginationBar
              currentPage={readerState.currentPage}
              totalPages={readerState.totalPages}
              onPageChange={(nextPage) => {
                setReadingGaleriPage(nextPage);
                scrollToTop();
              }}
            />

            <div className="pt-6 border-t border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setReadingGaleriArtwork(null);
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 text-xs lg:text-sm font-bold text-[#0B1942] hover:text-[#141888] transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Galeri Seni</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setReadGaleriBlogs((prev) => ({
                    ...prev,
                    [readingGaleriArtwork.id]: !prev[readingGaleriArtwork.id],
                  }))
                }
                className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer self-start lg:self-auto ${
                  isRead
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#0B1942] text-white border border-[#D4AF37]/40 hover:bg-[#141888]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {isRead
                    ? 'Karya Telah Ditandai Selesai'
                    : 'Tandai Selesai Ditelaah'}
                </span>
              </button>
            </div>
          </div>
        </article>

        <BetaReadingJourneyBar
          currentView="kapsul-waktu"
          currentStepIndex={3}
          currentStepTitle={`Galeri Seni · ${readingGaleriArtwork.title}`}
          fontScale={fontScale}
          onChangeFontScale={onChangeFontScale}
          relatedItems={[
            {
              label: '← Kembali ke Galeri Seni',
              onClick: () => {
                setReadingGaleriArtwork(null);
                scrollToTop();
              },
            },
            {
              label: 'Peta Sephirot',
              onClick: () => {
                setReadingGaleriArtwork(null);
                onSelectSubmenu('peta-sephirot');
              },
            },
          ]}
          prevTarget={{
            label: 'Kembali: Orbit Codex',
            onClick: () =>
              onNavigatePublicTarget
                ? onNavigatePublicTarget('codex', 'apa-itu-codex')
                : onBackToBeranda(),
          }}
          nextTarget={
            onNavigatePublicTarget
              ? {
                  label: 'Lanjut: Golden Dawn (Tahap 4)',
                  onClick: () =>
                    onNavigatePublicTarget('golden-dawn', 'apa-itu-golden-dawn'),
                }
              : undefined
          }
        />
      </main>
    );
  }

  // =========================================================================
  // FASE 2C: RUANG BACA PENUH — KAJIAN PETA SEPHIROT (SephirotBlogEntry)
  // =========================================================================
  if (readingSephirotBlog) {
    const readerState = getSephirotBlogReaderState(
      readingSephirotBlog,
      readingSephirotPage
    );
    const isRead = !!readSephirotBlogs[readingSephirotBlog.id];
    const useDropCap = readerState.currentPage === 1;

    return (
      <main id="sephirotBlogArticleReader" className="flex-1 esoteric-white-bg">
        {renderTopSubmenuRail()}

        <article className="py-10 lg:py-16 max-w-5xl mx-auto px-4 lg:px-8 space-y-10">
          {/* Top Navigation Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setReadingSephirotBlog(null);
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#0B1942] text-[#0B1942] hover:text-white border border-slate-200 hover:border-[#0B1942] text-xs lg:text-sm font-bold transition shadow-2xs cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Peta Sephirot</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setReadingSephirotBlog(null);
                  onSelectSubmenu('apa-itu-kapsul-waktu');
                  scrollToTop();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FBF9F5] border border-slate-200 hover:border-[#D4AF37]/60 text-xs font-semibold text-slate-700 hover:text-[#0B1942] transition cursor-pointer"
              >
                <span>Kapsul Waktu</span>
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

          {/* Authoritative Sephirot Header */}
          <header className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-serif font-bold uppercase tracking-widest">
                {readingSephirotBlog.code}
              </span>
              <span className="text-xs font-serif font-bold uppercase tracking-widest text-amber-800">
                {readingSephirotBlog.sephirotScope}
              </span>
              {readingSephirotBlog.pillar && (
                <>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-xs font-serif font-semibold text-[#141888]">
                    {readingSephirotBlog.pillar}
                  </span>
                </>
              )}
            </div>

            <h1
              className="font-serif text-3xl lg:text-5xl font-bold text-[#0B1942] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              {readingSephirotBlog.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span>
                Oleh{' '}
                <strong className="font-semibold text-[#0B1942]">
                  {readingSephirotBlog.author}
                </strong>
              </span>
              <span aria-hidden="true" className="text-[#D4AF37]">
                ·
              </span>
              <span>{readingSephirotBlog.blogNumberLabel}</span>
              <span aria-hidden="true" className="text-[#D4AF37]">
                ·
              </span>
              <span>{readingSephirotBlog.date}</span>
              <span aria-hidden="true" className="text-[#D4AF37]">
                ·
              </span>
              <span className="font-serif font-bold text-[#0B1942] tabular-nums">
                Halaman {readerState.currentPage} dari {readerState.totalPages}
              </span>
            </div>

            <div className="tbi-gold-hairline w-32" />

            <figure className="pt-2">
              <div className="relative aspect-[16/9] max-h-[480px] w-full rounded-2xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-100">
                <ResilientImage
                  src={readingSephirotBlog.image}
                  alt={readingSephirotBlog.title}
                  fallbackLabel={readingSephirotBlog.blogNumberLabel}
                  className="w-full h-full object-cover"
                />
              </div>
            </figure>
          </header>

          {/* Centered Comfortable Serif Reading Column */}
          <div
            className={`max-w-3xl mx-auto rounded-2xl border shadow-sm p-6 lg:p-12 space-y-8 transition-colors ${paperBgClass}`}
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200/70">
              <span className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                Kajian Sephirot · Halaman{' '}
                {String(readerState.currentPage).padStart(2, '0')}
              </span>
              <span className="text-xs text-slate-500 font-serif tabular-nums">
                {readerState.currentPage} / {readerState.totalPages}
              </span>
            </div>

            {renderReaderComfortStrip()}

            {/* Highlighted esotericMeaning callout BEFORE summary & pages */}
            {readingSephirotBlog.esotericMeaning && (
              <aside
                aria-label="Sorotan Makna Esoteris"
                className="rounded-2xl bg-gradient-to-br from-[#0B1942] to-[#141888] border border-[#D4AF37]/50 p-6 lg:p-7 text-white shadow-md space-y-2.5"
              >
                <p className="text-[11px] font-serif font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                  Intisari Esoteris · {readingSephirotBlog.sephirotScope}
                </p>
                <blockquote className="font-serif text-base lg:text-xl leading-relaxed text-amber-50">
                  “{readingSephirotBlog.esotericMeaning}”
                </blockquote>
              </aside>
            )}

            {readerState.currentPage === 1 && readerState.hasDistinctLead && (
              <p className="tbi-reading-prose font-serif text-slate-800 text-lg leading-relaxed whitespace-pre-line tbi-editorial-dropcap">
                {readingSephirotBlog.summary}
              </p>
            )}

            <div
              className={`tbi-reading-prose font-serif text-slate-800 ${proseSizeClass} leading-relaxed space-y-6 whitespace-pre-line`}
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

            <SanctumPaginationBar
              currentPage={readerState.currentPage}
              totalPages={readerState.totalPages}
              onPageChange={(nextPage) => {
                setReadingSephirotPage(nextPage);
                scrollToTop();
              }}
            />

            <div className="pt-6 border-t border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setReadingSephirotBlog(null);
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 text-xs lg:text-sm font-bold text-[#0B1942] hover:text-[#141888] transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Peta Sephirot</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setReadSephirotBlogs((prev) => ({
                    ...prev,
                    [readingSephirotBlog.id]: !prev[readingSephirotBlog.id],
                  }))
                }
                className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer self-start lg:self-auto ${
                  isRead
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#0B1942] text-white border border-[#D4AF37]/40 hover:bg-[#141888]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {isRead
                    ? 'Kajian Telah Ditandai Selesai'
                    : 'Tandai Selesai Dibaca'}
                </span>
              </button>
            </div>
          </div>
        </article>

        <BetaReadingJourneyBar
          currentView="kapsul-waktu"
          currentStepIndex={3}
          currentStepTitle={`Peta Sephirot · ${readingSephirotBlog.title}`}
          fontScale={fontScale}
          onChangeFontScale={onChangeFontScale}
          relatedItems={[
            {
              label: '← Kembali ke Peta Sephirot',
              onClick: () => {
                setReadingSephirotBlog(null);
                scrollToTop();
              },
            },
            {
              label: 'Galeri Seni',
              onClick: () => {
                setReadingSephirotBlog(null);
                onSelectSubmenu('galeri-seni');
              },
            },
          ]}
          prevTarget={{
            label: 'Kembali: Orbit Codex',
            onClick: () =>
              onNavigatePublicTarget
                ? onNavigatePublicTarget('codex', 'apa-itu-codex')
                : onBackToBeranda(),
          }}
          nextTarget={
            onNavigatePublicTarget
              ? {
                  label: 'Lanjut: Golden Dawn (Tahap 4)',
                  onClick: () =>
                    onNavigatePublicTarget('golden-dawn', 'apa-itu-golden-dawn'),
                }
              : undefined
          }
        />
      </main>
    );
  }

  // =========================================================================
  // FASE 1A: HALAMAN KATALOG GALERI SENI (1-Kol Mobile / 3-Kol Desktop)
  // =========================================================================
  if (activeSubmenu === 'galeri-seni') {
    return (
      <main id="kapsulGaleriSeniPage" className="flex-1 pb-24">
        {renderTopSubmenuRail()}

        <section className="pt-12 pb-14 bg-gradient-to-b from-[#FBF9F5] to-white border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 lg:px-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                <ImageIcon className="w-4 h-4 text-[#D4AF37]" />
                <span>Galeri Seni Kapsul Waktu</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-[#0B1942]">
                  {galeriArtworks.length} Karya Kuratorial
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {onOpenFounderDashboard && (
                  <button
                    type="button"
                    onClick={onOpenFounderDashboard}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-amber-200 text-xs font-bold cursor-pointer"
                  >
                    <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Kelola di Dasbor Pendiri</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onSelectSubmenu('apa-itu-kapsul-waktu')}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200/80 bg-white hover:border-[#D4AF37]/60 text-xs font-bold text-[#0B1942] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Beranda Kapsul Waktu</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectSubmenu('peta-sephirot')}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0B1942] text-white border border-[#D4AF37]/40 text-xs font-bold hover:bg-[#141888] cursor-pointer"
                >
                  <span>Buka Peta Sephirot</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </button>
              </div>
            </div>

            <div className="max-w-4xl space-y-4">
              <h1
                className="font-serif text-3xl lg:text-5xl font-bold text-[#0B1942] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Galeri Seni Kapsul Waktu:{' '}
                <span className="text-luxury-gradient">
                  Koleksi Karya Visual &amp; Kuratorial
                </span>
              </h1>
              <div className="tbi-gold-hairline w-32" />
              <p className="text-slate-600 text-base lg:text-lg leading-relaxed max-w-prose">
                Jelajahi sepuluh karya visual terkurasi dalam tradisi estetika
                The Brothers Influence. Klik setiap kartu karya untuk membuka
                bingkai museum beresolusi penuh beserta uraian kuratorial
                multi-halaman.
              </p>
            </div>
          </div>
        </section>

        {/* Grid 1 Kolom Mobile / 3 Kolom Simetris Desktop */}
        <section className="max-w-6xl mx-auto px-4 lg:px-8 py-12 lg:py-16">
          {galeriArtworks.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200/80 p-10 text-center space-y-3">
              <p className="font-serif text-lg font-bold text-[#0B1942]">
                Belum ada karya kuratorial di Galeri Seni
              </p>
              <p className="text-sm text-slate-600">
                Pendiri dapat menambahkan karya baru melalui Dasbor Pendiri.
              </p>
            </div>
          ) : (
            <div
              id="galeriScrollStream"
              className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch"
            >
              {galeriArtworks.map((art) => renderGaleriEditorialCard(art))}
            </div>
          )}
        </section>

        <BetaReadingJourneyBar
          currentView="kapsul-waktu"
          currentStepIndex={3}
          currentStepTitle="Kapsul Waktu · Galeri Seni Kuratorial"
          fontScale={fontScale}
          onChangeFontScale={onChangeFontScale}
          relatedItems={[
            {
              label: 'Beranda Kapsul Waktu',
              onClick: () => onSelectSubmenu('apa-itu-kapsul-waktu'),
            },
            {
              label: 'Galeri Seni',
              active: true,
              onClick: () => onSelectSubmenu('galeri-seni'),
            },
            {
              label: 'Peta Sephirot',
              onClick: () => onSelectSubmenu('peta-sephirot'),
            },
          ]}
          prevTarget={{
            label: 'Kembali: Orbit Codex',
            onClick: () =>
              onNavigatePublicTarget
                ? onNavigatePublicTarget('codex', 'apa-itu-codex')
                : onBackToBeranda(),
          }}
          nextTarget={
            onNavigatePublicTarget
              ? {
                  label: 'Lanjut: Golden Dawn (Tahap 4)',
                  onClick: () =>
                    onNavigatePublicTarget('golden-dawn', 'apa-itu-golden-dawn'),
                }
              : undefined
          }
        />
      </main>
    );
  }

  // =========================================================================
  // FASE 1B: HALAMAN KATALOG PETA SEPHIROT (1-Kol Mobile / 3-Kol Desktop)
  // =========================================================================
  if (activeSubmenu === 'peta-sephirot') {
    return (
      <main id="kapsulPetaSephirotPage" className="flex-1 pb-24">
        {renderTopSubmenuRail()}

        <section className="pt-12 pb-14 bg-gradient-to-b from-[#FBF9F5] to-white border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 lg:px-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                <Network className="w-4 h-4 text-[#D4AF37]" />
                <span>Peta Sephirot Kapsul Waktu</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-[#0B1942]">
                  Matriks · {sephirotBlogs.length} Kajian Sephirot · Kebenaran
                  Esoteris
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {onOpenFounderDashboard && (
                  <button
                    type="button"
                    onClick={onOpenFounderDashboard}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-amber-200 text-xs font-bold cursor-pointer"
                  >
                    <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Kelola di Dasbor Pendiri</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onSelectSubmenu('galeri-seni')}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200/80 bg-white hover:border-[#D4AF37]/60 text-xs font-bold text-[#0B1942] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Ke Galeri Seni ({galeriArtworks.length} Karya)</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectSubmenu('apa-itu-kapsul-waktu')}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0B1942] text-white border border-[#D4AF37]/40 text-xs font-bold hover:bg-[#141888] cursor-pointer"
                >
                  <span>Beranda Kapsul Waktu</span>
                </button>
              </div>
            </div>

            <div className="max-w-4xl space-y-4">
              <h1
                className="font-serif text-3xl lg:text-5xl font-bold text-[#0B1942] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Peta Sephirot:{' '}
                <span className="text-luxury-gradient">
                  Arsitektur Matriks, Sepuluh Simpul &amp; Kebenaran Esoteris
                </span>
              </h1>
              <div className="tbi-gold-hairline w-32" />
              <p className="text-slate-600 text-base lg:text-lg leading-relaxed max-w-prose">
                Telusuri kajian <strong className="text-[#0B1942]">Apa Itu Matriks?</strong>{' '}
                beserta tiga belas artikel editorial Peta Sephirot dari Kether
                hingga Malkuth. Klik setiap kartu kajian untuk membaca intisari
                esoteris serta uraian multi-halamannya secara utuh.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 lg:px-8 py-12 space-y-16">
          {/* BAGIAN 01: APA ITU MATRIKS? */}
          <section
            id="apa-itu-matriks"
            className="rounded-2xl bg-white border border-slate-200/80 shadow-sm p-6 lg:p-10 space-y-8"
          >
            <div className="max-w-prose space-y-3">
              <p className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                Bagian 01 · Peta Sephirot
              </p>
              <h2 className="font-serif text-2xl lg:text-4xl font-bold text-[#0B1942] leading-tight">
                {SEPHIROT_MATRIX_CONTENT.matrixTitle}
              </h2>
              <p className="text-xs lg:text-sm font-semibold text-[#141888]">
                {SEPHIROT_MATRIX_CONTENT.matrixSubtitle}
              </p>
              <div className="tbi-gold-hairline w-24" />
              <p className="tbi-reading-prose tbi-editorial-dropcap text-slate-700 text-sm lg:text-base leading-relaxed">
                {SEPHIROT_MATRIX_CONTENT.matrixDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              <div className="h-full group rounded-2xl bg-[#FBF9F5] border border-slate-200/80 hover:border-[#D4AF37]/60 hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between">
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                  <ResilientImage
                    src={SEPHIROT_MATRIX_CONTENT.gambar1First.image}
                    alt={SEPHIROT_MATRIX_CONTENT.gambar1First.title}
                    fallbackLabel="Gambar 1 Matriks Makrokosmos"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="font-serif font-bold uppercase tracking-wider text-[#D4AF37]">
                      {SEPHIROT_MATRIX_CONTENT.gambar1First.badge}
                    </span>
                    <span>Matriks Makrokosmos</span>
                  </div>
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <h3 className="font-serif text-lg lg:text-xl font-bold text-[#0B1942]">
                    {SEPHIROT_MATRIX_CONTENT.gambar1First.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {SEPHIROT_MATRIX_CONTENT.gambar1First.caption}
                  </p>
                </div>
              </div>

              <div className="h-full group rounded-2xl bg-[#FBF9F5] border border-slate-200/80 hover:border-[#D4AF37]/60 hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between">
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                  <ResilientImage
                    src={SEPHIROT_MATRIX_CONTENT.gambar1Second.image}
                    alt={SEPHIROT_MATRIX_CONTENT.gambar1Second.title}
                    fallbackLabel="Gambar 1 Matriks Mikrokosmos"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="font-serif font-bold uppercase tracking-wider text-[#D4AF37]">
                      {SEPHIROT_MATRIX_CONTENT.gambar1Second.badge}
                    </span>
                    <span>Matriks Mikrokosmos</span>
                  </div>
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <h3 className="font-serif text-lg lg:text-xl font-bold text-[#0B1942]">
                    {SEPHIROT_MATRIX_CONTENT.gambar1Second.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {SEPHIROT_MATRIX_CONTENT.gambar1Second.caption}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BAGIAN 02: KATALOG KARTU KAJIAN SEPHIROT (1-Kol Mobile / 3-Kol Desktop) */}
          <section id="sepuluh-gambar-sephirot" className="space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-3xl space-y-2">
                <p className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                  Bagian 02 · Peta Sephirot
                </p>
                <h2 className="font-serif text-2xl lg:text-4xl font-bold text-[#0B1942] leading-tight">
                  Kajian Peta Sephirot &amp; Penjelasan Sepuluh Simpul Cahaya
                </h2>
                <p className="text-slate-600 text-sm lg:text-base leading-relaxed max-w-prose">
                  Klik setiap kartu kajian Peta Sephirot di bawah ini untuk
                  membuka artikel lengkap beserta sorotan Intisari Esoteris dan
                  halaman lanjutannya.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 self-start lg:self-auto px-3.5 py-2 rounded-xl bg-[#0B1942]/5 border border-[#0B1942]/15 text-xs font-serif font-bold text-[#0B1942]">
                <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                <span>{sephirotBlogs.length} Kajian Sephirot</span>
              </div>
            </div>

            {sephirotBlogs.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200/80 p-10 text-center space-y-2">
                <p className="font-serif text-lg font-bold text-[#0B1942]">
                  Belum ada kajian Peta Sephirot
                </p>
                <p className="text-sm text-slate-600">
                  Tambahkan kajian Peta Sephirot melalui Dasbor Pendiri.
                </p>
              </div>
            ) : (
              <div
                id="sephirotBlogsGrid"
                className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch"
              >
                {sephirotBlogs.map((blog) => renderSephirotEditorialCard(blog))}
              </div>
            )}
          </section>

          {/* BAGIAN 03: KEBENARAN ESOTERIS */}
          <section
            id="kebenaran-esoteris"
            className="rounded-2xl bg-[#0B1942] border border-[#D4AF37]/40 text-white p-6 lg:p-12 space-y-6 shadow-lg"
          >
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                Bagian 03 · Sintesis Peta Sephirot
              </p>
              <h2 className="font-serif text-2xl lg:text-4xl font-bold text-white leading-tight">
                {SEPHIROT_MATRIX_CONTENT.esotericTruthTitle}
              </h2>
              <p className="text-xs lg:text-sm text-amber-200 font-medium">
                {SEPHIROT_MATRIX_CONTENT.esotericTruthSubtitle}
              </p>
              <div className="tbi-gold-hairline w-28 pt-1 opacity-75" />
            </div>

            <div className="space-y-5 max-w-prose text-slate-200 text-sm lg:text-base leading-relaxed">
              {SEPHIROT_MATRIX_CONTENT.esotericTruthParagraphs.map(
                (para, idx) => (
                  <p
                    key={idx}
                    className={idx === 0 ? 'tbi-editorial-dropcap-dark' : ''}
                  >
                    {para}
                  </p>
                )
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-5 border-t border-white/15 items-stretch">
              {SEPHIROT_MATRIX_CONTENT.esotericTruthAxioms.map((axiom, idx) => (
                <div
                  key={idx}
                  className="h-full p-4 rounded-xl bg-white/8 border border-[#D4AF37]/25 text-xs lg:text-sm text-slate-100 leading-relaxed"
                >
                  <span className="font-serif font-bold text-[#D4AF37] mr-2">
                    0{idx + 1}.
                  </span>
                  {axiom}
                </div>
              ))}
            </div>
          </section>
        </div>

        <BetaReadingJourneyBar
          currentView="kapsul-waktu"
          currentStepIndex={3}
          currentStepTitle="Kapsul Waktu · Peta Sephirot & Kebenaran Esoteris"
          fontScale={fontScale}
          onChangeFontScale={onChangeFontScale}
          relatedItems={[
            {
              label: 'Beranda Kapsul Waktu',
              onClick: () => onSelectSubmenu('apa-itu-kapsul-waktu'),
            },
            {
              label: 'Galeri Seni',
              onClick: () => onSelectSubmenu('galeri-seni'),
            },
            {
              label: 'Peta Sephirot',
              active: true,
              onClick: () => onSelectSubmenu('peta-sephirot'),
            },
          ]}
          prevTarget={{
            label: 'Kembali: Orbit Codex',
            onClick: () =>
              onNavigatePublicTarget
                ? onNavigatePublicTarget('codex', 'apa-itu-codex')
                : onBackToBeranda(),
          }}
          nextTarget={
            onNavigatePublicTarget
              ? {
                  label: 'Lanjut: Golden Dawn (Tahap 4)',
                  onClick: () =>
                    onNavigatePublicTarget('golden-dawn', 'apa-itu-golden-dawn'),
                }
              : undefined
          }
        />
      </main>
    );
  }

  // =========================================================================
  // FASE 1C: BERANDA KAPSUL WAKTU — KATALOG ARSIP & KONSEPTUAL BLOG
  // =========================================================================
  const archiveFeatureCards = kapsulFeatures.filter(
    (f) => f.id !== 'galeri-seni' && f.id !== 'peta-sephirot'
  );

  return (
    <main id="kapsulWaktuView" className="flex-1 pb-24">
      {renderTopSubmenuRail()}

      {/* Hero Editorial Kapsul Waktu */}
      <section className="pt-12 pb-14 bg-gradient-to-b from-[#FBF9F5] to-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
              <Compass className="w-4 h-4 text-[#D4AF37]" />
              <span>Kunci Standardisasi Lintas Zaman</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-[#0B1942]">Kapsul Waktu TBI</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {onOpenFounderDashboard && (
                <button
                  type="button"
                  onClick={onOpenFounderDashboard}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-amber-200 text-xs font-bold transition cursor-pointer shadow-xs"
                >
                  <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Kelola di Dasbor Pendiri</span>
                </button>
              )}
              <button
                type="button"
                onClick={onBackToBeranda}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200/80 bg-white hover:border-[#D4AF37]/60 text-xs font-bold text-[#0B1942] transition cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Kembali ke Beranda Utama</span>
              </button>
            </div>
          </div>

          <div className="max-w-4xl space-y-4">
            <h1
              className="font-serif text-3xl lg:text-5xl font-bold text-[#0B1942] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Kapsul Waktu:{' '}
              <span className="text-luxury-gradient">
                Arsip Konseptual, Galeri Seni &amp; Peta Sephirot
              </span>
            </h1>
            <div className="tbi-gold-hairline w-32" />
            <p className="text-slate-600 text-base lg:text-lg leading-relaxed max-w-prose">
              Pilih setiap kartu arsip{' '}
              <strong className="text-[#0B1942] font-semibold">
                Kapsul Waktu &amp; Codex 1–6
              </strong>{' '}
              di bawah ini untuk membaca naskah secara penuh, atau masuki ruang
              kuratorial{' '}
              <strong className="text-[#0B1942] font-semibold">
                Galeri Seni
              </strong>{' '}
              serta{' '}
              <strong className="text-[#0B1942] font-semibold">
                Peta Sephirot
              </strong>
              .
            </p>
          </div>

          {/* Portal Cepat ke Ruang Kuratorial Terpisah: Galeri Seni & Peta Sephirot */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2 items-stretch">
            <div className="h-full rounded-2xl bg-white border border-slate-200/80 hover:border-[#D4AF37]/60 hover:shadow-xl transition-all duration-300 p-6 lg:p-7 flex flex-col justify-between gap-4 shadow-sm">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-serif font-bold uppercase tracking-[0.16em] text-[#0B1942]">
                  <span>Koleksi Kuratorial · STD-KW-GS</span>
                  <span className="text-amber-800">
                    {galeriArtworks.length} Karya Visual
                  </span>
                </div>
                <h2 className="font-serif text-xl lg:text-2xl font-bold text-[#0B1942]">
                  Galeri Seni Kapsul Waktu
                </h2>
                <div className="tbi-gold-hairline w-20" />
                <p className="text-slate-600 text-sm leading-relaxed">
                  Galeri karya seni kuratorial dalam bingkai museum lengkap
                  dengan uraian makna estetika dan kajian multi-halaman.
                </p>
              </div>
              <div className="flex items-center pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    onSelectSubmenu('galeri-seni');
                    scrollToTop();
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-white text-xs font-bold flex items-center gap-2 transition cursor-pointer"
                >
                  <ImageIcon className="w-4 h-4 text-[#D4AF37]" />
                  <span>Jelajahi Galeri Seni ({galeriArtworks.length} Karya)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </button>
              </div>
            </div>

            <div className="h-full rounded-2xl bg-white border border-slate-200/80 hover:border-[#D4AF37]/60 hover:shadow-xl transition-all duration-300 p-6 lg:p-7 flex flex-col justify-between gap-4 shadow-sm">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-serif font-bold uppercase tracking-[0.16em] text-[#0B1942]">
                  <span>Peta Emanasi · STD-KW-PS</span>
                  <span className="text-amber-800">
                    Matriks &amp; {sephirotBlogs.length} Kajian
                  </span>
                </div>
                <h2 className="font-serif text-xl lg:text-2xl font-bold text-[#0B1942]">
                  Peta Sephirot &amp; Kebenaran Esoteris
                </h2>
                <div className="tbi-gold-hairline w-20" />
                <p className="text-slate-600 text-sm leading-relaxed">
                  Memuat telaah Apa Itu Matriks?, 10 simpul Sephirot dari Kether
                  hingga Malkuth, serta sintesis Kebenaran Esoteris.
                </p>
              </div>
              <div className="flex items-center pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    onSelectSubmenu('peta-sephirot');
                    scrollToTop();
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-white text-xs font-bold flex items-center gap-2 transition cursor-pointer"
                >
                  <Network className="w-4 h-4 text-[#D4AF37]" />
                  <span>Jelajahi Peta Sephirot ({sephirotBlogs.length} Kajian)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Katalog Kartu Dokumen Kapsul Waktu & Codex 1–6 (Mobile 1-Col / Desktop 3-Col) */}
      <section className="max-w-6xl mx-auto px-4 lg:px-8 py-12 lg:py-16 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
              <ScrollText className="w-4 h-4 text-[#D4AF37]" />
              <span>Arsip &amp; Konseptual Blog</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0B1942]">
                Kapsul Waktu &amp; Codex 1–6
              </span>
            </div>
            <h2 className="font-serif text-2xl lg:text-3xl font-bold text-[#0B1942] leading-tight">
              Katalog Naskah Kapsul Waktu
            </h2>
            <p className="text-slate-600 text-sm lg:text-base max-w-prose">
              Klik setiap kartu di bawah ini untuk membuka artikel arsip
              lengkap beserta poin kunci dan halaman lanjutannya.
            </p>
          </div>
          <span className="text-xs font-serif font-bold text-[#0B1942] bg-[#FBF9F5] border border-slate-200 px-3.5 py-2 rounded-xl self-start lg:self-auto">
            {archiveFeatureCards.length} Naskah Tersedia
          </span>
        </div>

        <div
          id="kapsulFeatureGrid"
          className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch"
        >
          {archiveFeatureCards.map((doc) => renderFeatureEditorialCard(doc))}
        </div>
      </section>

      <BetaReadingJourneyBar
        currentView="kapsul-waktu"
        currentStepIndex={3}
        currentStepTitle="Kapsul Waktu · Arsip Konseptual, Galeri Seni & Peta Sephirot"
        fontScale={fontScale}
        onChangeFontScale={onChangeFontScale}
        relatedItems={[
          {
            label: 'Apa Itu Kapsul Waktu',
            active: activeSubmenu === 'apa-itu-kapsul-waktu',
            onClick: () => onSelectSubmenu('apa-itu-kapsul-waktu'),
          },
          {
            label: `Galeri Seni (${galeriArtworks.length} Karya)`,
            onClick: () => onSelectSubmenu('galeri-seni'),
          },
          {
            label: `Peta Sephirot (${sephirotBlogs.length} Kajian)`,
            onClick: () => onSelectSubmenu('peta-sephirot'),
          },
        ]}
        prevTarget={{
          label: 'Kembali: Orbit Codex',
          onClick: () =>
            onNavigatePublicTarget
              ? onNavigatePublicTarget('codex', 'apa-itu-codex')
              : onBackToBeranda(),
        }}
        nextTarget={
          onNavigatePublicTarget
            ? {
                label: 'Lanjut: Golden Dawn (Tahap 4)',
                onClick: () =>
                  onNavigatePublicTarget('golden-dawn', 'apa-itu-golden-dawn'),
              }
            : undefined
        }
      />
    </main>
  );
};
