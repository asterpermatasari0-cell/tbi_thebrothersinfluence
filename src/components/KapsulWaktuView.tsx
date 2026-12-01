import React, { useState, useEffect } from 'react';
import {
  KeyRound,
  ArrowLeft,
  ArrowRight,
  FileText,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  Image as ImageIcon,
  Network,
  Compass,
  ScrollText,
  X,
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
  getKapsulPdfPageContent,
  getGaleriSeniBlogPdfPageContent,
  getSephirotBlogPdfPageContent,
  getKapsulFeaturePagesList,
  getGaleriPagesList,
  getSephirotPagesList,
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
}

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
}) => {
  const [pdfPageByFeature, setPdfPageByFeature] = useState<
    Record<string, number>
  >({});
  const [readFeatures, setReadFeatures] = useState<Record<string, boolean>>({});
  const [modalFeatureDoc, setModalFeatureDoc] =
    useState<KapsulWaktuFeatureDoc | null>(null);
  const [modalPdfPage, setModalPdfPage] = useState<number>(1);
  const [readGaleriBlogs, setReadGaleriBlogs] = useState<
    Record<number, boolean>
  >({});
  const [modalGaleriBlog, setModalGaleriBlog] =
    useState<GaleriSeniArtwork | null>(null);
  const [modalGaleriBlogPage, setModalGaleriBlogPage] = useState<number>(1);
  const [readSephirotBlogs, setReadSephirotBlogs] = useState<
    Record<number, boolean>
  >({});
  const [modalSephirotBlog, setModalSephirotBlog] =
    useState<SephirotBlogEntry | null>(null);
  const [modalSephirotBlogPage, setModalSephirotBlogPage] = useState<number>(1);

  const [featureCardPageMap, setFeatureCardPageMap] = useState<
    Record<string, number>
  >({});
  const [galeriCardPageMap, setGaleriCardPageMap] = useState<
    Record<number, number>
  >({});
  const [sephirotCardPageMap, setSephirotCardPageMap] = useState<
    Record<number, number>
  >({});

  useEffect(() => {
    if (!modalFeatureDoc && !modalGaleriBlog && !modalSephirotBlog) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalFeatureDoc(null);
        setModalGaleriBlog(null);
        setModalSephirotBlog(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [modalFeatureDoc, modalGaleriBlog, modalSephirotBlog]);

  const toggleGaleriBlogRead = (blogId: number, force?: boolean) => {
    setReadGaleriBlogs((prev) => ({
      ...prev,
      [blogId]: force !== undefined ? force : !prev[blogId],
    }));
  };

  const toggleSephirotBlogRead = (blogId: number, force?: boolean) => {
    setReadSephirotBlogs((prev) => ({
      ...prev,
      [blogId]: force !== undefined ? force : !prev[blogId],
    }));
  };

  const getCurrentPdfPage = (featureId: string): number => {
    return pdfPageByFeature[featureId] || 1;
  };

  const setFeaturePdfPage = (
    featureId: string,
    page: number,
    maxPages = 100
  ) => {
    const safePage = Math.min(Math.max(1, page), Math.max(1, maxPages));
    setPdfPageByFeature((prev) => ({
      ...prev,
      [featureId]: safePage,
    }));
  };

  const toggleFeatureRead = (featureId: string, force?: boolean) => {
    setReadFeatures((prev) => ({
      ...prev,
      [featureId]: force !== undefined ? force : !prev[featureId],
    }));
  };

  const openFullPdfModal = (doc: KapsulWaktuFeatureDoc, initialPage?: number) => {
    setModalFeatureDoc(doc);
    setModalPdfPage(initialPage ?? getCurrentPdfPage(doc.id));
  };

  const renderEmbeddedPdfReader = (doc: KapsulWaktuFeatureDoc) => {
    const currentPdfPage = getCurrentPdfPage(doc.id);
    const pdfContent = getKapsulPdfPageContent(doc, currentPdfPage);
    const isRead = !!readFeatures[doc.id];
    const isBlog = !!doc.isConceptualBlog;
    const progressPercent = Math.round(
      (pdfContent.currentPage / Math.max(1, pdfContent.totalPages)) * 100
    );

    return (
      <div
        id={`pdf-reader-${doc.id}`}
        className="rounded-2xl bg-[#FBF9F5] border border-slate-200/80 shadow-sm p-5 sm:p-8 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
          <div className="flex items-center gap-2.5">
            <FileText className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <div>
              <p className="text-xs font-serif font-bold uppercase tracking-[0.18em] text-[#0B1942]">
                Halaman PDF Fitur · {doc.label}
              </p>
              <p className="text-[11px] text-slate-600 font-mono tabular-nums">
                {doc.pdfDocumentCode} · Halaman PDF: Halaman{' '}
                {pdfContent.currentPage} dari {pdfContent.totalPages}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleFeatureRead(doc.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                isRead
                  ? 'bg-emerald-700 text-white'
                  : 'bg-white border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/60'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>
                {isRead
                  ? isBlog
                    ? 'Blog Telah Dibaca'
                    : 'PDF Telah Dibaca'
                  : isBlog
                  ? 'Tandai Blog Dibaca'
                  : 'Tandai PDF Dibaca'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => openFullPdfModal(doc, currentPdfPage)}
              className="px-3.5 py-1.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>
                {isBlog
                  ? `Baca Blog (Halaman PDF Halaman ${pdfContent.currentPage} dari ${pdfContent.totalPages})`
                  : 'Buka Pembaca PDF Penuh'}
              </span>
            </button>
          </div>
        </div>

        {/* Lompat Halaman PDF */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-serif font-bold uppercase tracking-[0.16em] text-amber-800">
            Lompat Halaman PDF (Halaman 1 dari {pdfContent.totalPages}):
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {Array.from(
              new Set(
                [1, 2, 3, 25, 50, pdfContent.totalPages].filter(
                  (p) => p <= pdfContent.totalPages
                )
              )
            ).map((pNum) => (
              <button
                key={pNum}
                type="button"
                onClick={() =>
                  setFeaturePdfPage(doc.id, pNum, pdfContent.totalPages)
                }
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer tabular-nums ${
                  currentPdfPage === pNum
                    ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50'
                    : 'bg-white border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/60'
                }`}
              >
                Hal. {pNum}
              </button>
            ))}
          </div>
        </div>

        {/* Konten Halaman PDF */}
        <div className="rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-8 shadow-2xs">
          <div className="max-w-prose mx-auto space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <p className="text-xs font-serif font-bold uppercase tracking-[0.16em] text-amber-800">
                {pdfContent.heading}
              </p>
              <span className="text-xs font-mono font-bold text-[#0B1942] tabular-nums">
                Halaman {pdfContent.currentPage} dari {pdfContent.totalPages} PDF
              </span>
            </div>
            <div className="tbi-gold-hairline w-24" />
            <p
              className={`tbi-reading-prose text-slate-800 whitespace-pre-line ${
                pdfContent.currentPage === 1 ? 'tbi-editorial-dropcap' : ''
              }`}
            >
              {pdfContent.body}
            </p>
            <p className="text-[11px] text-slate-500 font-mono pt-3 border-t border-slate-100">
              {pdfContent.footnote}
            </p>
          </div>
        </div>

        {/* Visual Progress & Navigasi Halaman PDF */}
        <div className="space-y-3 pt-1">
          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-1 w-full rounded-full bg-slate-200/80 overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0B1942] via-[#141888] to-[#D4AF37] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentPdfPage <= 1}
              onClick={() =>
                setFeaturePdfPage(doc.id, currentPdfPage - 1, pdfContent.totalPages)
              }
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                currentPdfPage <= 1
                  ? 'bg-slate-200/70 text-slate-400 cursor-not-allowed'
                  : 'bg-white border border-slate-200/80 text-[#0B1942] hover:border-[#D4AF37]/60 cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Halaman Sebelumnya</span>
            </button>

            <button
              type="button"
              disabled={currentPdfPage >= pdfContent.totalPages}
              onClick={() =>
                setFeaturePdfPage(doc.id, currentPdfPage + 1, pdfContent.totalPages)
              }
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                currentPdfPage >= pdfContent.totalPages
                  ? 'bg-slate-200/70 text-slate-400 cursor-not-allowed'
                  : 'bg-[#0B1942] text-white border border-[#D4AF37]/40 hover:bg-[#141888] cursor-pointer'
              }`}
            >
              <span>
                Halaman Selanjutnya (Halaman{' '}
                {Math.min(pdfContent.totalPages, currentPdfPage + 1)} dari{' '}
                {pdfContent.totalPages})
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderTopSubmenuRail = () => (
    <div className="bg-[#FDFCF7]/95 backdrop-blur-md border-b border-slate-200/80 sticky top-16 sm:top-20 z-30 shadow-2xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
        <div className="hidden sm:flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.18em] text-[#0B1942]">
          <KeyRound className="w-4 h-4 text-[#D4AF37]" />
          <span>Kapsul Waktu</span>
        </div>

        <div
          role="tablist"
          aria-label="Submenu Navigasi Kapsul Waktu"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full pb-0.5 sm:pb-0 sm:flex-wrap"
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
                  onSelectSubmenu(item.id);
                  if (item.isSeparatePage) {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const renderFullPdfModal = () => {
    if (!modalFeatureDoc) return null;
    const pdfContent = getKapsulPdfPageContent(modalFeatureDoc, modalPdfPage);
    const isRead = !!readFeatures[modalFeatureDoc.id];
    const isBlog = !!modalFeatureDoc.isConceptualBlog;
    const isIntroKapsul = modalFeatureDoc.id === 'apa-itu-kapsul-waktu';
    const progressPercent = Math.round(
      (pdfContent.currentPage / Math.max(1, pdfContent.totalPages)) * 100
    );

    return (
      <div
        id="bacaBlogCodexModal"
        role="dialog"
        aria-modal="true"
        aria-label={
          isIntroKapsul
            ? `Baca Kapsul Waktu ${modalFeatureDoc.title}`
            : isBlog
            ? `Baca Blog ${modalFeatureDoc.title}`
            : `Pembaca PDF ${modalFeatureDoc.title}`
        }
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setModalFeatureDoc(null);
          }
        }}
        className="fixed inset-0 z-50 bg-[#0B1942]/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      >
        <div className="bg-[#FBF9F5] rounded-t-3xl sm:rounded-2xl border border-[#D4AF37]/40 max-w-4xl w-full max-h-[94vh] sm:max-h-[90vh] overflow-y-auto shadow-2xl overflow-hidden">
          {/* Header Banner Gambar Blog / Fitur */}
          <div className="relative h-44 sm:h-56 bg-[#0B1942]">
            <ResilientImage
              src={modalFeatureDoc.image}
              alt={modalFeatureDoc.title}
              fallbackLabel={modalFeatureDoc.label}
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942] via-[#0B1942]/50 to-transparent" />
            <button
              type="button"
              aria-label="Tutup pembaca PDF"
              onClick={() => setModalFeatureDoc(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-[#0B1942]/85 hover:bg-[#0B1942] text-white border border-[#D4AF37]/40 shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="absolute bottom-3 left-4 right-4 sm:bottom-5 sm:left-8 sm:right-8 text-white space-y-1">
              <p className="text-[11px] sm:text-xs font-serif font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                {isIntroKapsul
                  ? `Baca Kapsul Waktu · ${modalFeatureDoc.standardKey} · Hal. ${pdfContent.currentPage}/${pdfContent.totalPages}`
                  : isBlog
                  ? `Baca Blog · ${modalFeatureDoc.blogCategoryLabel || modalFeatureDoc.label} · Hal. ${pdfContent.currentPage}/${pdfContent.totalPages}`
                  : `${modalFeatureDoc.standardKey} · Hal. ${pdfContent.currentPage}/${pdfContent.totalPages}`}
              </p>
              <h3 className="font-serif text-lg sm:text-2xl lg:text-3xl font-bold text-white leading-snug line-clamp-2">
                {modalFeatureDoc.title}
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-200 font-mono truncate">
                {modalFeatureDoc.blogAuthor
                  ? `Oleh ${modalFeatureDoc.blogAuthor} · ${modalFeatureDoc.blogDate} · `
                  : ''}
                Kode PDF: {modalFeatureDoc.pdfDocumentCode} · Halaman{' '}
                {pdfContent.currentPage} dari {pdfContent.totalPages}
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-200/80 pb-4">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                {Array.from(
                  new Set(
                    [1, 2, 3, 10, 25, 50, 75, pdfContent.totalPages].filter(
                      (p) => p <= pdfContent.totalPages
                    )
                  )
                ).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setModalPdfPage(p);
                      setFeaturePdfPage(
                        modalFeatureDoc.id,
                        p,
                        pdfContent.totalPages
                      );
                    }}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer tabular-nums ${
                      pdfContent.currentPage === p
                        ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50'
                        : 'bg-white border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/60'
                    }`}
                  >
                    Hal. {p}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <label
                  htmlFor="kapsulModalPageInput"
                  className="text-xs font-semibold text-slate-600"
                >
                  Halaman PDF:
                </label>
                <input
                  id="kapsulModalPageInput"
                  type="number"
                  min={1}
                  max={pdfContent.totalPages}
                  value={pdfContent.currentPage}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (!Number.isNaN(val)) {
                      const safe = Math.max(
                        1,
                        Math.min(pdfContent.totalPages, val)
                      );
                      setModalPdfPage(safe);
                      setFeaturePdfPage(
                        modalFeatureDoc.id,
                        safe,
                        pdfContent.totalPages
                      );
                    }
                  }}
                  className="w-16 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-[#0B1942] text-center tabular-nums"
                />
                <span className="text-xs font-semibold text-slate-500">
                  dari {pdfContent.totalPages}
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-8 shadow-2xs">
              <div className="max-w-prose mx-auto space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                  <p className="text-xs font-serif font-bold uppercase tracking-[0.18em] text-amber-800">
                    {pdfContent.heading}
                  </p>
                  <span className="text-xs font-serif font-bold text-[#0B1942] tabular-nums">
                    Halaman PDF · Halaman {pdfContent.currentPage} dari{' '}
                    {pdfContent.totalPages}
                  </span>
                </div>
                <div className="tbi-gold-hairline w-24" />
                <p
                  className={`tbi-reading-prose text-slate-800 whitespace-pre-line ${
                    pdfContent.currentPage === 1 ? 'tbi-editorial-dropcap' : ''
                  }`}
                >
                  {pdfContent.body}
                </p>
                <p className="text-xs text-slate-500 font-mono pt-3 border-t border-slate-100">
                  {pdfContent.footnote}
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-200/80">
              <div
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-1 w-full rounded-full bg-slate-200/80 overflow-hidden"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0B1942] via-[#141888] to-[#D4AF37] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={pdfContent.currentPage <= 1}
                    onClick={() => {
                      const prev = Math.max(1, pdfContent.currentPage - 1);
                      setModalPdfPage(prev);
                      setFeaturePdfPage(
                        modalFeatureDoc.id,
                        prev,
                        pdfContent.totalPages
                      );
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                      pdfContent.currentPage <= 1
                        ? 'bg-slate-200/70 text-slate-400 cursor-not-allowed'
                        : 'bg-white border border-slate-200/80 text-[#0B1942] hover:border-[#D4AF37]/60 cursor-pointer'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4 text-[#D4AF37]" /> Halaman Sebelumnya
                  </button>
                  <button
                    type="button"
                    disabled={pdfContent.currentPage >= pdfContent.totalPages}
                    onClick={() => {
                      const next = Math.min(
                        pdfContent.totalPages,
                        pdfContent.currentPage + 1
                      );
                      setModalPdfPage(next);
                      setFeaturePdfPage(
                        modalFeatureDoc.id,
                        next,
                        pdfContent.totalPages
                      );
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                      pdfContent.currentPage >= pdfContent.totalPages
                        ? 'bg-slate-200/70 text-slate-400 cursor-not-allowed'
                        : 'bg-[#0B1942] text-white border border-[#D4AF37]/40 hover:bg-[#141888] cursor-pointer'
                    }`}
                  >
                    Halaman Selanjutnya (Halaman{' '}
                    {Math.min(pdfContent.totalPages, pdfContent.currentPage + 1)}{' '}
                    dari {pdfContent.totalPages}) <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                  </button>
                </div>

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={() => toggleFeatureRead(modalFeatureDoc.id, true)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                      isRead
                        ? 'bg-emerald-700 text-white'
                        : 'bg-[#D4AF37] text-[#0B1942] hover:bg-amber-400'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {isRead ? 'Telah Ditandai Dibaca' : 'Tandai Selesai Dibaca'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalFeatureDoc(null)}
                    className="px-4 py-2 rounded-xl border border-slate-200/80 bg-white text-xs font-bold text-slate-700 hover:border-[#D4AF37]/60 cursor-pointer"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 1. HALAMAN WEB TERPISAH: GALERI SENI (GAMBAR KONSEP GULIR + HALAMAN PDF)
  if (activeSubmenu === 'galeri-seni') {
    const galeriDoc =
      kapsulFeatures.find((f) => f.id === 'galeri-seni') ||
      KAPSUL_WAKTU_FEATURES[7];

    return (
      <main id="kapsulGaleriSeniPage" className="flex-1 pb-24">
        {renderTopSubmenuRail()}

        <section className="pt-12 pb-14 bg-gradient-to-b from-[#FBF9F5] to-white border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                <ImageIcon className="w-4 h-4 text-[#D4AF37]" />
                <span>Halaman Web Terpisah · Galeri Seni Kapsul Waktu</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-[#0B1942]">
                  {galeriArtworks.length} Gambar Konsep Gulir &amp; Halaman PDF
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
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1942] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Galeri Seni Kapsul Waktu:{' '}
                <span className="text-luxury-gradient">
                  10 Gambar Kuratorial Konsep Gulir
                </span>
              </h1>
              <div className="tbi-gold-hairline w-32" />
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-prose">
                Halaman web terpisah yang berisi{' '}
                <strong className="text-[#0B1942]">
                  Gambar, Judul, dan Deskripsi
                </strong>
                . Terdapat{' '}
                <strong className="text-[#0B1942]">
                  10 gambar yang mengisi web untuk konsep Gulir
                </strong>
                , dilengkapi dengan{' '}
                <strong className="text-[#0B1942]">
                  Halaman PDF Galeri Seni
                </strong>{' '}
                untuk dibaca oleh setiap anggota.
              </p>
            </div>

            {/* Navigasi Cepat Gulir Gambar Blog */}
            <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-2">
              <span className="text-xs font-serif font-bold uppercase tracking-[0.16em] text-amber-800 mr-1">
                Gulir Cepat ({galeriArtworks.length} Karya):
              </span>
              {galeriArtworks.map((art) => (
                <a
                  key={art.id}
                  href={`#galeri-gulir-${art.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById(
                      `galeri-gulir-${art.id}`
                    );
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-200/80 hover:border-[#D4AF37]/60 text-xs font-semibold text-[#0B1942] transition tabular-nums"
                >
                  {art.blogNumberLabel}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Konsep Gulir & Konsep Blog */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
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
          <div id="galeriScrollStream" className="space-y-10">
            {galeriArtworks.map((art, index) => {
              const isArtRead = !!readGaleriBlogs[art.id];

              return (
                <article
                  key={art.id}
                  id={`galeri-gulir-${art.id}`}
                  className="scroll-mt-36 group rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300"
                >
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-12 items-stretch ${
                      index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                    }`}
                  >
                    <div
                      className={`lg:col-span-6 relative min-h-[280px] sm:min-h-[340px] bg-slate-100 overflow-hidden ${
                        index % 2 === 1 ? 'lg:order-2' : ''
                      }`}
                    >
                      <ResilientImage
                        src={art.image}
                        alt={art.title}
                        fallbackLabel={art.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/85 via-[#0B1942]/25 to-transparent" />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-lg bg-[#0B1942]/92 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-serif font-bold">
                          {art.blogNumberLabel} · Konsep Blog
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleGaleriBlogRead(art.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition ${
                            isArtRead
                              ? 'bg-emerald-700 text-white'
                              : 'bg-white/95 text-[#0B1942] hover:bg-white'
                          }`}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>
                            {isArtRead ? 'Telah Dibaca' : 'Wajib Dibaca'}
                          </span>
                        </button>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                        <span className="font-serif font-bold uppercase tracking-wider text-[#D4AF37]">
                          {art.scrollOrder} · Konsep Blog &amp; Gulir
                        </span>
                        <span className="font-mono text-[11px] text-slate-200">
                          {art.archiveCode} · Halaman 1 dari 100
                        </span>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-4 ${
                        index % 2 === 1 ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-serif font-bold uppercase tracking-[0.16em] text-amber-800">
                            {art.blogNumberLabel} · Konsep Blog
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#0B1942]">
                            {art.scrollOrder}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{art.medium}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            Oleh {art.author} ({art.date})
                          </span>
                        </div>

                        <h2
                          className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1942] leading-snug"
                          style={{ textWrap: 'balance' }}
                        >
                          {art.title}
                        </h2>

                        <div className="tbi-gold-hairline w-20" />

                        {(() => {
                          const artPages = getGaleriPagesList(art);
                          const currentArtPage = Math.min(
                            Math.max(1, galeriCardPageMap[art.id] ?? 1),
                            artPages.length
                          );
                          return (
                            <div className="space-y-3">
                              <p
                                className={`tbi-reading-prose text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line ${
                                  currentArtPage === 1 ? 'tbi-editorial-dropcap' : ''
                                }`}
                              >
                                {artPages[currentArtPage - 1] ?? art.description}
                              </p>
                              <SanctumPaginationBar
                                currentPage={currentArtPage}
                                totalPages={artPages.length}
                                onPageChange={(p) =>
                                  setGaleriCardPageMap((prev) => ({
                                    ...prev,
                                    [art.id]: p,
                                  }))
                                }
                                compact
                              />
                            </div>
                          );
                        })()}
                      </div>

                      {/* Baris Tombol Utama: Baca Blog -> Buka Blog Halaman PDF Halaman 1 dari 100 */}
                      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            id={`btn-baca-blog-galeri-${art.id}`}
                            type="button"
                            onClick={() => {
                              setModalGaleriBlog(art);
                              setModalGaleriBlogPage(1);
                            }}
                            className="px-4 py-2.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs transition cursor-pointer"
                          >
                            <BookOpen className="w-4 h-4 text-[#D4AF37] shrink-0" />
                            <span>Baca Blog</span>
                            <span className="text-[11px] font-normal text-amber-200">
                              (Halaman PDF · Halaman 1 dari {art.pdfTotalPages})
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleGaleriBlogRead(art.id)}
                            className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                              isArtRead
                                ? 'bg-emerald-700 text-white'
                                : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/60'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>
                              {isArtRead ? 'Telah Dibaca' : 'Wajib Dibaca'}
                            </span>
                          </button>
                        </div>

                        <span className="text-xs font-mono font-semibold text-slate-500">
                          {art.blogNumberLabel} · Halaman 1 dari {art.pdfTotalPages}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          )}

          {modalGaleriBlog && (
            <div
              id="modalGaleriBlogReader"
              role="dialog"
              aria-modal="true"
              aria-label={`Baca Blog Galeri Seni ${modalGaleriBlog.title}`}
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setModalGaleriBlog(null);
                }
              }}
              className="fixed inset-0 z-50 bg-[#0B1942]/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            >
              <div className="bg-[#FBF9F5] rounded-t-3xl sm:rounded-2xl border border-[#D4AF37]/40 max-w-4xl w-full max-h-[94vh] sm:max-h-[90vh] overflow-y-auto shadow-2xl overflow-hidden">
                <div className="bg-[#0B1942] text-white px-5 py-4 sm:px-8 sm:py-5 flex items-start justify-between gap-3 border-b border-[#D4AF37]/35">
                  <div className="min-w-0">
                    <p className="text-xs font-serif font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                      Baca Blog · {modalGaleriBlog.blogNumberLabel} · Konsep Blog ({modalGaleriBlog.scrollOrder})
                    </p>
                    <h3 className="font-serif text-lg sm:text-2xl font-bold text-white mt-1">
                      {modalGaleriBlog.title}
                    </h3>
                    <p className="text-xs text-slate-200 mt-1 font-mono">
                      Oleh {modalGaleriBlog.author} · {modalGaleriBlog.date} · Kode:{' '}
                      {modalGaleriBlog.archiveCode} · Halaman PDF: Halaman{' '}
                      {modalGaleriBlogPage} dari {modalGaleriBlog.pdfTotalPages}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Tutup pembaca blog Galeri Seni"
                    onClick={() => setModalGaleriBlog(null)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {(() => {
                  const modalPageContent = getGaleriSeniBlogPdfPageContent(
                    modalGaleriBlog,
                    modalGaleriBlogPage
                  );
                  const quickPages = Array.from(
                    new Set(
                      [1, 2, 3, 10, 25, 50, 75, modalPageContent.totalPages].filter(
                        (p) => p <= modalPageContent.totalPages
                      )
                    )
                  );
                  const progressPct = Math.round(
                    (modalPageContent.currentPage /
                      Math.max(1, modalPageContent.totalPages)) *
                      100
                  );
                  return (
                    <div className="p-4 sm:p-8 space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white border border-slate-200/80 rounded-xl px-3.5 sm:px-4 py-3">
                        <span className="text-xs font-serif font-bold text-[#0B1942]">
                          Halaman PDF: Halaman {modalPageContent.currentPage} dari{' '}
                          {modalPageContent.totalPages}
                        </span>
                        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
                          {quickPages.map((p) => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => setModalGaleriBlogPage(p)}
                              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer tabular-nums ${
                                modalPageContent.currentPage === p
                                  ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50'
                                  : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/60'
                              }`}
                            >
                              Hal. {p}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-8 shadow-2xs">
                        <div className="max-w-prose mx-auto space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                            <p className="text-xs font-serif font-bold uppercase tracking-[0.18em] text-amber-800">
                              {modalPageContent.heading}
                            </p>
                            <span className="text-xs font-mono font-bold text-[#0B1942] tabular-nums">
                              Halaman {modalPageContent.currentPage} dari{' '}
                              {modalPageContent.totalPages}
                            </span>
                          </div>
                          <div className="tbi-gold-hairline w-24" />
                          <p
                            className={`tbi-reading-prose text-slate-800 whitespace-pre-line ${
                              modalPageContent.currentPage === 1 ? 'tbi-editorial-dropcap' : ''
                            }`}
                          >
                            {modalPageContent.body}
                          </p>
                          <p className="text-xs text-slate-500 font-mono pt-3 border-t border-slate-100">
                            {modalPageContent.footnote}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 pt-2 border-t border-slate-200/80">
                        <div
                          role="progressbar"
                          aria-valuenow={progressPct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          className="h-1 w-full rounded-full bg-slate-200/80 overflow-hidden"
                        >
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#0B1942] via-[#141888] to-[#D4AF37] transition-all duration-300"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              disabled={modalPageContent.currentPage <= 1}
                              onClick={() =>
                                setModalGaleriBlogPage((p) => Math.max(1, p - 1))
                              }
                              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                                modalPageContent.currentPage <= 1
                                  ? 'bg-slate-200/70 text-slate-400 cursor-not-allowed'
                                  : 'bg-white border border-slate-200/80 text-[#0B1942] hover:border-[#D4AF37]/60 cursor-pointer'
                              }`}
                            >
                              <ChevronLeft className="w-4 h-4 text-[#D4AF37]" /> Halaman Sebelumnya
                            </button>
                            <button
                              type="button"
                              disabled={
                                modalPageContent.currentPage >=
                                modalPageContent.totalPages
                              }
                              onClick={() =>
                                setModalGaleriBlogPage((p) =>
                                  Math.min(modalPageContent.totalPages, p + 1)
                                )
                              }
                              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                                modalPageContent.currentPage >=
                                modalPageContent.totalPages
                                  ? 'bg-slate-200/70 text-slate-400 cursor-not-allowed'
                                  : 'bg-[#0B1942] text-white border border-[#D4AF37]/40 hover:bg-[#141888] cursor-pointer'
                              }`}
                            >
                              Halaman Selanjutnya (Halaman{' '}
                              {Math.min(
                                modalPageContent.totalPages,
                                modalPageContent.currentPage + 1
                              )}{' '}
                              dari {modalPageContent.totalPages}){' '}
                              <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2 ml-auto">
                            <button
                              type="button"
                              onClick={() =>
                                toggleGaleriBlogRead(modalGaleriBlog.id, true)
                              }
                              className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Tandai Selesai Dibaca</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setModalGaleriBlog(null)}
                              className="px-4 py-2 rounded-xl border border-slate-200/80 bg-white text-xs font-bold text-slate-700 hover:border-[#D4AF37]/60 cursor-pointer"
                            >
                              Tutup
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          )}

          {/* Halaman PDF Fitur Galeri Seni */}
          <div className="pt-8 border-t border-slate-200/80">
            <div className="mb-4 space-y-1">
              <p className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                Dokumen PDF Terstandarisasi · Galeri Seni
              </p>
              <h2 className="font-serif text-2xl font-bold text-[#0B1942]">
                Halaman PDF Katalog Galeri Seni (10 Gambar Konsep Gulir)
              </h2>
            </div>
            {renderEmbeddedPdfReader(galeriDoc)}
          </div>
        </section>

        <BetaReadingJourneyBar
          currentView="kapsul-waktu"
          currentStepIndex={3}
          currentStepTitle="Kapsul Waktu · Galeri Seni (10 Karya Konsep Gulir)"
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

        {renderFullPdfModal()}
      </main>
    );
  }

  // 2. HALAMAN WEB TERPISAH: PETA SEPHIROT (APA ITU MATRIKS? GAMBAR 1, GAMBAR 1, BLOG SEPHIROT, KEBENARAN ESOTERIS + HALAMAN PDF)
  if (activeSubmenu === 'peta-sephirot') {
    const sephirotDoc =
      kapsulFeatures.find((f) => f.id === 'peta-sephirot') ||
      KAPSUL_WAKTU_FEATURES[8];

    return (
      <main id="kapsulPetaSephirotPage" className="flex-1 pb-24">
        {renderTopSubmenuRail()}

        {/* Hero Peta Sephirot */}
        <section className="pt-12 pb-14 bg-gradient-to-b from-[#FBF9F5] to-white border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                <Network className="w-4 h-4 text-[#D4AF37]" />
                <span>Halaman Fitur Khusus · Peta Sephirot Kapsul Waktu</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-[#0B1942]">
                  Matriks · {sephirotBlogs.length} Blog Sephirot · Kebenaran Esoteris · PDF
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
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1942] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Peta Sephirot:{' '}
                <span className="text-luxury-gradient">
                  Apa Itu Matriks, 10 Gambar Sephirot &amp; Kebenaran Esoteris
                </span>
              </h1>
              <div className="tbi-gold-hairline w-32" />
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-prose">
                Halaman web Peta Sephirot memuat kajian{' '}
                <strong className="text-[#0B1942]">Apa Itu Matriks?</strong>{' '}
                beserta dua pelat visual{' '}
                <strong className="text-[#0B1942]">Gambar 1</strong> dan{' '}
                <strong className="text-[#0B1942]">Gambar 1</strong>,{' '}
                <strong className="text-[#0B1942]">
                  Penjelasan isi dari 10 gambar Sephirot
                </strong>
                , rumusan{' '}
                <strong className="text-[#0B1942]">Kebenaran Esoteris</strong>,
                serta{' '}
                <strong className="text-[#0B1942]">
                  Halaman PDF Peta Sephirot
                </strong>{' '}
                untuk dibaca.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
          {/* BAGIAN A: APA ITU MATRIKS? + GAMBAR 1 & GAMBAR 1 */}
          <section
            id="apa-itu-matriks"
            className="rounded-2xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-10 space-y-8"
          >
            <div className="max-w-prose space-y-3">
              <p className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                Bagian 01 · Peta Sephirot
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1942] leading-tight">
                {SEPHIROT_MATRIX_CONTENT.matrixTitle}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#141888]">
                {SEPHIROT_MATRIX_CONTENT.matrixSubtitle}
              </p>
              <div className="tbi-gold-hairline w-24" />
              <p className="tbi-reading-prose tbi-editorial-dropcap text-slate-700 text-sm sm:text-base leading-relaxed">
                {SEPHIROT_MATRIX_CONTENT.matrixDescription}
              </p>
            </div>

            {/* Dua Pelat Visual: Gambar 1 dan Gambar 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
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
                <div className="p-5 sm:p-6 space-y-2 flex-1">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1942]">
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
                <div className="p-5 sm:p-6 space-y-2 flex-1">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1942]">
                    {SEPHIROT_MATRIX_CONTENT.gambar1Second.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {SEPHIROT_MATRIX_CONTENT.gambar1Second.caption}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BAGIAN B: 13 BLOG · KONSEP BLOG PETA SEPHIROT */}
          <section id="sepuluh-gambar-sephirot" className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-3xl space-y-2">
                <p className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                  Bagian 02 · Peta Sephirot · 13 Blog (Konsep Blog)
                </p>
                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1942] leading-tight">
                  13 Blog Kajian Peta Sephirot &amp; Penjelasan 10 Gambar Sephirot
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-prose">
                  Tiga belas artikel Konsep Blog terstandarisasi (Blog 01 / 13
                  hingga Blog 13 / 13) yang menguraikan kesepuluh simpul cahaya
                  Peta Sephirot dari Kether hingga Malkuth beserta tiga sintesis
                  Triad. Klik <strong className="text-[#0B1942]">Baca Blog</strong> pada setiap kartu untuk
                  membuka <strong className="text-[#0B1942]">Halaman PDF: Halaman 1 dari 100</strong>.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0B1942]/5 border border-[#0B1942]/15 text-xs font-serif font-bold text-[#0B1942]">
                <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                <span>{sephirotBlogs.length} Blog · Konsep Blog · Halaman 1 dari 100 PDF</span>
              </div>
            </div>

            {sephirotBlogs.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200/80 p-10 text-center space-y-2">
                <p className="font-serif text-lg font-bold text-[#0B1942]">
                  Belum ada blog Peta Sephirot
                </p>
                <p className="text-sm text-slate-600">
                  Tambahkan blog kajian Peta Sephirot melalui Dasbor Pendiri.
                </p>
              </div>
            ) : (
            <div
              id="sephirotBlogsGrid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch"
            >
              {sephirotBlogs.map((blog) => {
                const isBlogRead = !!readSephirotBlogs[blog.id];
                const blogTotalPdf = Math.max(1, blog.pdfTotalPages || 100);
                const cardPages = getSephirotPagesList(blog);
                const activeCardPage = Math.min(
                  sephirotCardPageMap[blog.id] || 1,
                  Math.max(1, cardPages.length)
                );
                const activeCardText = cardPages[activeCardPage - 1] ?? blog.summary;

                return (
                  <article
                    key={blog.id}
                    className="h-full group rounded-2xl bg-white border border-slate-200/80 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                        <ResilientImage
                          src={blog.image}
                          alt={blog.title}
                          fallbackLabel={blog.blogNumberLabel}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/85 via-[#0B1942]/25 to-transparent" />
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span className="text-[11px] font-serif font-bold text-[#D4AF37] bg-[#0B1942]/92 border border-[#D4AF37]/40 px-2.5 py-1 rounded-lg">
                            {blog.blogNumberLabel} · Konsep Blog
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleSephirotBlogRead(blog.id)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition ${
                              isBlogRead
                                ? 'bg-emerald-700 text-white'
                                : 'bg-white/95 text-[#0B1942] hover:bg-white'
                            }`}
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>
                              {isBlogRead ? 'Telah Dibaca' : 'Wajib Dibaca'}
                            </span>
                          </button>
                        </div>
                        <div className="absolute bottom-3 left-4 right-4 text-xs text-white">
                          <p className="font-serif font-bold text-amber-200">
                            {blog.sephirotScope}
                          </p>
                          <p className="text-[11px] text-slate-200 font-mono">
                            {blog.code} · Halaman PDF: Halaman 1 dari {blogTotalPdf}
                          </p>
                        </div>
                      </div>

                      <div className="p-6 space-y-3.5">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span>{blog.author}</span>
                          <span aria-hidden="true">·</span>
                          <span>{blog.date}</span>
                        </div>

                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1942] leading-snug">
                          {blog.title}
                        </h3>

                        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                          {activeCardText}
                        </p>

                        <SanctumPaginationBar
                          compact
                          currentPage={activeCardPage}
                          totalPages={cardPages.length}
                          onPageChange={(nextPage) =>
                            setSephirotCardPageMap((prev) => ({
                              ...prev,
                              [blog.id]: nextPage,
                            }))
                          }
                        />

                        {blog.esotericMeaning && (
                          <div className="pt-2.5 border-t border-slate-100 text-xs text-slate-700 leading-relaxed">
                            <strong className="text-[#0B1942] font-serif">
                              Intisari Esoteris:
                            </strong>{' '}
                            {blog.esotericMeaning}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-[#FBF9F5] border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                      <button
                        id={`btn-baca-blog-sephirot-${blog.id}`}
                        type="button"
                        onClick={() => {
                          setModalSephirotBlog(blog);
                          setModalSephirotBlogPage(1);
                        }}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-xs"
                      >
                        <BookOpen className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span>Baca Blog (Halaman PDF · Halaman 1 dari {blogTotalPdf})</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
            )}

            {modalSephirotBlog && (
              <div
                id="modalSephirotBlogReader"
                role="dialog"
                aria-modal="true"
                aria-label={`Pembaca Blog Sephirot ${modalSephirotBlog.title}`}
                onClick={(e) => {
                  if (e.target === e.currentTarget) {
                    setModalSephirotBlog(null);
                  }
                }}
                className="fixed inset-0 z-50 bg-[#0B1942]/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
              >
                <div className="bg-[#FBF9F5] rounded-t-3xl sm:rounded-2xl border border-[#D4AF37]/40 max-w-4xl w-full max-h-[94vh] sm:max-h-[90vh] overflow-y-auto shadow-2xl overflow-hidden">
                  {(() => {
                    const modalPageContent = getSephirotBlogPdfPageContent(
                      modalSephirotBlog,
                      modalSephirotBlogPage
                    );
                    const quickPages = Array.from(
                      new Set(
                        [1, 2, 3, 10, 25, 50, 75, modalPageContent.totalPages].filter(
                          (p) => p <= modalPageContent.totalPages
                        )
                      )
                    );
                    const progressPct = Math.round(
                      (modalPageContent.currentPage /
                        Math.max(1, modalPageContent.totalPages)) *
                        100
                    );
                    return (
                      <>
                        <div className="bg-[#0B1942] text-white px-5 py-4 sm:px-8 sm:py-5 flex items-start justify-between gap-3 border-b border-[#D4AF37]/35">
                          <div className="min-w-0">
                            <p className="text-xs font-serif font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                              Baca Blog · {modalSephirotBlog.blogNumberLabel} ·{' '}
                              {modalSephirotBlog.sephirotScope}
                            </p>
                            <h3 className="font-serif text-lg sm:text-2xl font-bold text-white mt-1">
                              {modalSephirotBlog.title}
                            </h3>
                            <p className="text-xs text-slate-200 mt-1 font-mono">
                              Oleh {modalSephirotBlog.author} ·{' '}
                              {modalSephirotBlog.date} · Kode:{' '}
                              {modalSephirotBlog.code} · Halaman PDF: Halaman{' '}
                              {modalPageContent.currentPage} dari{' '}
                              {modalPageContent.totalPages}
                            </p>
                          </div>
                          <button
                            type="button"
                            aria-label="Tutup pembaca blog Sephirot"
                            onClick={() => setModalSephirotBlog(null)}
                            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>

                        <div className="p-4 sm:p-8 space-y-6">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white border border-slate-200/80 rounded-xl px-3.5 sm:px-4 py-3">
                            <span className="text-xs font-serif font-bold text-[#0B1942]">
                              Halaman PDF: Halaman {modalPageContent.currentPage} dari{' '}
                              {modalPageContent.totalPages}
                            </span>
                            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
                              {quickPages.map((p) => (
                                <button
                                  key={p}
                                  type="button"
                                  onClick={() => setModalSephirotBlogPage(p)}
                                  className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer tabular-nums ${
                                    modalPageContent.currentPage === p
                                      ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50'
                                      : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/60'
                                  }`}
                                >
                                  Hal. {p}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-8 shadow-2xs">
                            <div className="max-w-prose mx-auto space-y-4">
                              <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                                <p className="text-xs font-serif font-bold uppercase tracking-[0.18em] text-amber-800">
                                  {modalPageContent.heading}
                                </p>
                                <span className="text-xs font-mono font-bold text-[#0B1942] tabular-nums">
                                  Halaman {modalPageContent.currentPage} dari{' '}
                                  {modalPageContent.totalPages}
                                </span>
                              </div>
                              <div className="tbi-gold-hairline w-24" />
                              <p
                                className={`tbi-reading-prose text-slate-800 whitespace-pre-line ${
                                  modalPageContent.currentPage === 1 ? 'tbi-editorial-dropcap' : ''
                                }`}
                              >
                                {modalPageContent.body}
                              </p>
                              <p className="text-xs text-slate-500 font-mono pt-3 border-t border-slate-100">
                                {modalPageContent.footnote}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-3 pt-2 border-t border-slate-200/80">
                            <div
                              role="progressbar"
                              aria-valuenow={progressPct}
                              aria-valuemin={0}
                              aria-valuemax={100}
                              className="h-1 w-full rounded-full bg-slate-200/80 overflow-hidden"
                            >
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#0B1942] via-[#141888] to-[#D4AF37] transition-all duration-300"
                                style={{ width: `${progressPct}%` }}
                              />
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div className="flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  disabled={modalPageContent.currentPage <= 1}
                                  onClick={() =>
                                    setModalSephirotBlogPage((p) => Math.max(1, p - 1))
                                  }
                                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                                    modalPageContent.currentPage <= 1
                                      ? 'bg-slate-200/70 text-slate-400 cursor-not-allowed'
                                      : 'bg-white border border-slate-200/80 text-[#0B1942] hover:border-[#D4AF37]/60 cursor-pointer'
                                  }`}
                                >
                                  <ChevronLeft className="w-4 h-4 text-[#D4AF37]" /> Halaman Sebelumnya
                                </button>
                                <button
                                  type="button"
                                  disabled={
                                    modalPageContent.currentPage >=
                                    modalPageContent.totalPages
                                  }
                                  onClick={() =>
                                    setModalSephirotBlogPage((p) =>
                                      Math.min(modalPageContent.totalPages, p + 1)
                                    )
                                  }
                                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                                    modalPageContent.currentPage >=
                                    modalPageContent.totalPages
                                      ? 'bg-slate-200/70 text-slate-400 cursor-not-allowed'
                                      : 'bg-[#0B1942] text-white border border-[#D4AF37]/40 hover:bg-[#141888] cursor-pointer'
                                  }`}
                                >
                                  Halaman Selanjutnya (Halaman{' '}
                                  {Math.min(
                                    modalPageContent.totalPages,
                                    modalPageContent.currentPage + 1
                                  )}{' '}
                                  dari {modalPageContent.totalPages}){' '}
                                  <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                                </button>
                              </div>

                              <div className="flex items-center gap-2 ml-auto">
                                <button
                                  type="button"
                                  onClick={() =>
                                    toggleSephirotBlogRead(modalSephirotBlog.id, true)
                                  }
                                  className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                                >
                                  <CheckCircle2 className="w-4 h-4" />
                                  <span>Tandai Selesai Dibaca</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setModalSephirotBlog(null)}
                                  className="px-4 py-2 rounded-xl border border-slate-200/80 bg-white text-xs font-bold text-slate-700 hover:border-[#D4AF37]/60 cursor-pointer"
                                >
                                  Tutup
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            )}
          </section>

          {/* BAGIAN C: KEBENARAN ESOTERIS */}
          <section
            id="kebenaran-esoteris"
            className="rounded-2xl bg-[#0B1942] border border-[#D4AF37]/40 text-white p-6 sm:p-10 lg:p-12 space-y-6 shadow-lg"
          >
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                Bagian 03 · Sintesis Peta Sephirot
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white leading-tight">
                {SEPHIROT_MATRIX_CONTENT.esotericTruthTitle}
              </h2>
              <p className="text-xs sm:text-sm text-amber-200 font-medium">
                {SEPHIROT_MATRIX_CONTENT.esotericTruthSubtitle}
              </p>
              <div className="tbi-gold-hairline w-28 pt-1 opacity-75" />
            </div>

            <div className="space-y-5 max-w-prose text-slate-200 text-sm sm:text-base leading-relaxed">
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-5 border-t border-white/15 items-stretch">
              {SEPHIROT_MATRIX_CONTENT.esotericTruthAxioms.map((axiom, idx) => (
                <div
                  key={idx}
                  className="h-full p-4 rounded-xl bg-white/8 border border-[#D4AF37]/25 text-xs sm:text-sm text-slate-100 leading-relaxed"
                >
                  <span className="font-serif font-bold text-[#D4AF37] mr-2">
                    0{idx + 1}.
                  </span>
                  {axiom}
                </div>
              ))}
            </div>
          </section>

          {/* BAGIAN D: HALAMAN PDF FITUR PETA SEPHIROT */}
          <section id="pdf-peta-sephirot" className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                Bagian 04 · Dokumen PDF Terstandarisasi
              </p>
              <h2 className="font-serif text-2xl font-bold text-[#0B1942]">
                Halaman PDF Peta Sephirot &amp; Kebenaran Esoteris
              </h2>
            </div>
            {renderEmbeddedPdfReader(sephirotDoc)}
          </section>
        </div>

        <BetaReadingJourneyBar
          currentView="kapsul-waktu"
          currentStepIndex={3}
          currentStepTitle="Kapsul Waktu · Peta Sephirot, Matriks & Kebenaran Esoteris"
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

        {renderFullPdfModal()}
      </main>
    );
  }

  // 3. BERANDA KAPSUL WAKTU (APA ITU KAPSUL WAKTU, CODEX 1–6, SERTA PORTAL KE GALERI SENI & PETA SEPHIROT)
  const introDoc =
    kapsulFeatures.find((f) => f.id === 'apa-itu-kapsul-waktu') ||
    kapsulFeatures[0];
  const codexDocs = kapsulFeatures.filter(
    (f) =>
      f.id !== 'galeri-seni' &&
      f.id !== 'peta-sephirot' &&
      (!introDoc || f.id !== introDoc.id)
  );

  return (
    <main id="kapsulWaktuView" className="flex-1 pb-24">
      {renderTopSubmenuRail()}

      {/* Hero Beranda Kapsul Waktu */}
      <section className="pt-12 pb-14 bg-gradient-to-b from-[#FBF9F5] to-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-end gap-3">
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

          {/* Kartu Akses Cepat ke Halaman Web Terpisah: Galeri Seni & Peta Sephirot */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 items-stretch">
            <div className="h-full rounded-2xl bg-white border border-slate-200/80 hover:border-[#D4AF37]/60 hover:shadow-xl transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between gap-4 shadow-sm">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-serif font-bold uppercase tracking-[0.16em] text-[#0B1942]">
                  <span>Halaman Web Terpisah · STD-KW-GS</span>
                  <span className="text-amber-800">10 Gambar Konsep Gulir</span>
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1942]">
                  Galeri Seni (Gambar, Judul &amp; Deskripsi)
                </h2>
                <div className="tbi-gold-hairline w-20" />
                <p className="text-slate-600 text-sm leading-relaxed">
                  Halaman web terpisah yang berisi 10 gambar kuratorial yang
                  mengisi web dengan konsep gulir, lengkap dengan judul,
                  deskripsi, dan halaman PDF katalog.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    onSelectSubmenu('galeri-seni');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-white text-xs font-bold flex items-center gap-2 transition cursor-pointer"
                >
                  <ImageIcon className="w-4 h-4 text-[#D4AF37]" />
                  <span>Buka Halaman Galeri Seni (10 Gambar Gulir)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </button>
              </div>
            </div>

            <div className="h-full rounded-2xl bg-white border border-slate-200/80 hover:border-[#D4AF37]/60 hover:shadow-xl transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between gap-4 shadow-sm">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-serif font-bold uppercase tracking-[0.16em] text-[#0B1942]">
                  <span>Halaman Fitur Khusus · STD-KW-PS</span>
                  <span className="text-amber-800">
                    Matriks &amp; 10 Sephirot
                  </span>
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1942]">
                  Peta Sephirot (Matriks &amp; Kebenaran Esoteris)
                </h2>
                <div className="tbi-gold-hairline w-20" />
                <p className="text-slate-600 text-sm leading-relaxed">
                  Memuat Apa Itu Matriks? (Gambar 1 &amp; Gambar 1), penjelasan
                  isi dari 10 gambar Sephirot, Kebenaran Esoteris, serta
                  halaman PDF untuk dibaca.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    onSelectSubmenu('peta-sephirot');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-white text-xs font-bold flex items-center gap-2 transition cursor-pointer"
                >
                  <Network className="w-4 h-4 text-[#D4AF37]" />
                  <span>Buka Halaman Peta Sephirot</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* BAGIAN 1: APA ITU KAPSUL WAKTU */}
        {introDoc && (() => {
          const introPages = getKapsulFeaturePagesList(introDoc);
          const activeIntroCardPage = Math.min(
            featureCardPageMap[introDoc.id] || 1,
            Math.max(1, introPages.length)
          );
          const activeIntroText = introPages[activeIntroCardPage - 1] ?? introDoc.description;
          const introTotalPdf = Math.max(1, introDoc.pdfTotalPages || 100);
          return (
        <section
          id="section-apa-itu-kapsul-waktu"
          className="scroll-mt-36 group rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 p-6 sm:p-10 space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden min-h-[260px] bg-slate-100">
              <ResilientImage
                src={introDoc.image}
                alt={introDoc.title}
                fallbackLabel="Apa Itu Kapsul Waktu TBI"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/85 via-transparent to-transparent" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-[#0B1942]/92 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-serif font-bold">
                  Baca Kapsul Waktu · {introDoc.label}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white/95 text-[#0B1942] text-[11px] font-bold">
                  Halaman {getCurrentPdfPage(introDoc.id)} dari {introTotalPdf}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-xs text-white flex items-center justify-between">
                <span className="font-serif font-bold text-[#D4AF37] uppercase tracking-wider">
                  {introDoc.standardKey}
                </span>
                <span className="font-mono text-[11px]">
                  {introDoc.pdfDocumentCode}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
              <p className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                01 · {introDoc.standardKey} · Baca Kapsul Waktu
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1942] leading-snug">
                {introDoc.title}
              </h2>
              <div className="tbi-gold-hairline w-24" />
              <p
                className={`tbi-reading-prose text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line ${
                  activeIntroCardPage === 1 ? 'tbi-editorial-dropcap' : ''
                }`}
              >
                {activeIntroText}
              </p>
              <SanctumPaginationBar
                compact
                currentPage={activeIntroCardPage}
                totalPages={introPages.length}
                onPageChange={(nextPage) =>
                  setFeatureCardPageMap((prev) => ({
                    ...prev,
                    [introDoc.id]: nextPage,
                  }))
                }
              />
              <ul className="space-y-2 pt-2">
                {introDoc.keyPoints.map((pt, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                  >
                    <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {/* Fitur Baca Kapsul Waktu */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    id="btn-baca-kapsul-waktu"
                    type="button"
                    onClick={() => {
                      setFeaturePdfPage(introDoc.id, 1, introTotalPdf);
                      openFullPdfModal(introDoc, 1);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs transition cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                    <span>Baca Kapsul Waktu</span>
                    <span className="text-[11px] font-normal text-amber-200">
                      (Halaman PDF · Halaman 1 dari {introTotalPdf})
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleFeatureRead(introDoc.id)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                      readFeatures[introDoc.id]
                        ? 'bg-emerald-700 text-white'
                        : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/60'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>
                      {readFeatures[introDoc.id] ? 'Telah Dibaca' : 'Wajib Dibaca'}
                    </span>
                  </button>
                </div>

                <span className="text-xs font-mono font-semibold text-slate-500">
                  Baca Kapsul Waktu · Halaman {getCurrentPdfPage(introDoc.id)} dari{' '}
                  {introTotalPdf}
                </span>
              </div>
            </div>
          </div>
        </section>
          );
        })()}

        {/* BAGIAN 2: CODEX 1 HINGGA CODEX 6 KONSEPTUAL BLOG DALAM KAPSUL WAKTU */}
        <section id="kapsulCodexConceptualBlogs" className="space-y-10">
          <div className="space-y-10">
            {codexDocs.map((doc) => {
              const activePage = getCurrentPdfPage(doc.id);
              const isRead = !!readFeatures[doc.id];
              const docPages = getKapsulFeaturePagesList(doc);
              const activeDocCardPage = Math.min(
                featureCardPageMap[doc.id] || 1,
                Math.max(1, docPages.length)
              );
              const activeDocText = docPages[activeDocCardPage - 1] ?? doc.description;
              const docTotalPdf = Math.max(1, doc.pdfTotalPages || 100);

              return (
                <article
                  key={doc.id}
                  id={`section-${doc.id}`}
                  className={`scroll-mt-36 group rounded-2xl bg-white border p-6 sm:p-8 space-y-6 shadow-sm hover:shadow-xl transition-all duration-300 ${
                    activeSubmenu === doc.id
                      ? 'border-[#0B1942] ring-2 ring-[#D4AF37]/30'
                      : 'border-slate-200/80 hover:border-[#D4AF37]/60'
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    <div className="lg:col-span-4 relative rounded-2xl overflow-hidden min-h-[240px] bg-slate-100">
                      <ResilientImage
                        src={doc.image}
                        alt={doc.title}
                        fallbackLabel={doc.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/90 via-[#0B1942]/25 to-transparent" />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-lg bg-[#0B1942]/92 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-serif font-bold">
                          {doc.blogCategoryLabel || `Konseptual Blog · ${doc.label}`}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-white/95 text-[#0B1942] text-[11px] font-bold">
                          Halaman {activePage} dari {docTotalPdf}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                        <span className="font-serif font-bold text-[#D4AF37]">
                          {doc.label}
                        </span>
                        <span className="font-mono text-[11px]">
                          {doc.pdfDocumentCode}
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-8 flex flex-col justify-center space-y-3.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-serif font-bold uppercase tracking-[0.16em] text-amber-800">
                          {doc.blogCategoryLabel || `Konseptual Blog · ${doc.label}`}
                        </span>
                        {doc.blogAuthor && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#0B1942]">
                              {doc.blogAuthor}
                            </span>
                          </>
                        )}
                        {doc.blogDate && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{doc.blogDate}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className="font-bold text-[#0B1942]">
                          Halaman PDF: Halaman {activePage} dari {docTotalPdf}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1942]">
                        {doc.title}
                      </h3>

                      <div className="tbi-gold-hairline w-20" />

                      <p
                        className={`tbi-reading-prose text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line ${
                          activeDocCardPage === 1 ? 'tbi-editorial-dropcap' : ''
                        }`}
                      >
                        {activeDocText}
                      </p>

                      <SanctumPaginationBar
                        compact
                        currentPage={activeDocCardPage}
                        totalPages={docPages.length}
                        onPageChange={(nextPage) =>
                          setFeatureCardPageMap((prev) => ({
                            ...prev,
                            [doc.id]: nextPage,
                          }))
                        }
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 items-stretch">
                        {doc.keyPoints.map((kp, idx) => (
                          <div
                            key={idx}
                            className="h-full p-3.5 rounded-xl bg-[#FBF9F5] border border-slate-200/80 text-xs text-slate-700 leading-relaxed"
                          >
                            {kp}
                          </div>
                        ))}
                      </div>

                      {/* Baris Tombol Utama: Baca Blog -> Buka Blog Halaman PDF Halaman 1 */}
                      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              setFeaturePdfPage(doc.id, 1, docTotalPdf);
                              openFullPdfModal(doc, 1);
                            }}
                            className="px-4 py-2.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs transition cursor-pointer"
                          >
                            <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                            <span>Baca Blog</span>
                            <span className="text-[11px] font-normal text-amber-200">
                              (Halaman PDF · Halaman 1 dari {docTotalPdf})
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleFeatureRead(doc.id)}
                            className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                              isRead
                                ? 'bg-emerald-700 text-white'
                                : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/60'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>
                              {isRead ? 'Telah Dibaca' : 'Wajib Dibaca'}
                            </span>
                          </button>
                        </div>

                        <span className="text-xs font-mono font-semibold text-slate-500">
                          Halaman PDF · Halaman {activePage} dari {docTotalPdf}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      <BetaReadingJourneyBar
        currentView="kapsul-waktu"
        currentStepIndex={3}
        currentStepTitle="Kapsul Waktu · Apa Itu Kapsul Waktu, Codex 1–6, Galeri Seni & Peta Sephirot"
        fontScale={fontScale}
        onChangeFontScale={onChangeFontScale}
        relatedItems={[
          {
            label: 'Apa Itu Kapsul Waktu',
            active: activeSubmenu === 'apa-itu-kapsul-waktu',
            onClick: () => onSelectSubmenu('apa-itu-kapsul-waktu'),
          },
          {
            label: 'Galeri Seni (10 Karya)',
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

      {renderFullPdfModal()}
    </main>
  );
};
