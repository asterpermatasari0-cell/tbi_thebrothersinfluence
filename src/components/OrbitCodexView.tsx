import React, { useState, useEffect } from 'react';
import {
  Orbit,
  BookOpen,
  Sparkles,
  ScrollText,
  Search,
  PlusCircle,
  ArrowRight,
  Compass,
  CheckCircle2,
  X,
  ArrowLeft,
  Layers,
  BookMarked,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Crown,
} from 'lucide-react';
import {
  OrbitCodexSectionId,
  OrbitCodexPageMode,
  MainViewMode,
  CodexVolumeId,
  CodexVolume,
  CodexBlogEntry,
  DEFAULT_APA_ITU_CODEX,
  DEFAULT_PENGANTAR_CODEX,
  DEFAULT_MEMAHAMI_CODEX,
  DEFAULT_CODEX_VOLUMES,
  ASSET_IMAGES,
  filterCodexBlogs,
  getCodexPaginationState,
  getCodexBlogPagesList,
} from '../utils/sanctumLogic';
import { BetaReadingJourneyBar } from './BetaReadingJourneyBar';
import { SanctumPaginationBar } from './SanctumPaginationBar';

interface OrbitCodexViewProps {
  activeCodexPage: OrbitCodexPageMode;
  codexVolumes?: CodexVolume[];
  codexBlogs: CodexBlogEntry[];
  onAddCodexBlog: (payload: {
    codexCode: string;
    title: string;
    author: string;
    image: string;
    content: string;
  }) => void;
  onNavigateCodexSection: (sectionId: OrbitCodexSectionId) => void;
  onOpenFounderDashboard?: () => void;
  onBackToBeranda: () => void;
  onNavigatePublicTarget?: (view: MainViewMode, subTarget?: string) => void;
  fontScale?: number;
  onChangeFontScale?: (scale: number) => void;
}

export const OrbitCodexView: React.FC<OrbitCodexViewProps> = ({
  activeCodexPage,
  codexVolumes = DEFAULT_CODEX_VOLUMES,
  codexBlogs,
  onAddCodexBlog,
  onNavigateCodexSection,
  onOpenFounderDashboard,
  onBackToBeranda,
  onNavigatePublicTarget,
  fontScale = 1,
  onChangeFontScale,
}) => {
  const [selectedCodexFilter, setSelectedCodexFilter] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [readingEntry, setReadingEntry] = useState<CodexBlogEntry | null>(null);
  const [readingEntryPage, setReadingEntryPage] = useState<number>(1);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  // Internal page index (0 = Halaman 01, 1 = Halaman 02, ...) inside each Codex 01-06
  const [currentCodexSubPage, setCurrentCodexSubPage] = useState<number>(0);

  // Member reading comfort states for dedicated Codex 01-06 pages
  const [readerFontSize, setReaderFontSize] = useState<'normal' | 'large' | 'xlarge'>('large');
  const [readerPaperTone, setReaderPaperTone] = useState<'pure' | 'warm'>('warm');
  const [readerLineSpacing, setReaderLineSpacing] = useState<'relaxed' | 'spacious'>('spacious');

  const [newCodexCode, setNewCodexCode] = useState<string>('Codex 01');
  const [newTitle, setNewTitle] = useState<string>('');
  const [newAuthor, setNewAuthor] = useState<string>('Dewan Kurator Codex TBI');
  const [newImage, setNewImage] = useState<string>(ASSET_IMAGES.blogManuscript);
  const [newContent, setNewContent] = useState<string>('');

  // Reset internal page back to Halaman 01 whenever switching Codex volume
  useEffect(() => {
    setCurrentCodexSubPage(0);
  }, [activeCodexPage]);

  useEffect(() => {
    setReadingEntryPage(1);
  }, [readingEntry?.id]);

  const scrollToReaderTop = () => {
    setTimeout(() => {
      const el = document.getElementById('codexManuscriptReader');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 40);
  };

  const filteredBlogs = filterCodexBlogs(
    codexBlogs,
    selectedCodexFilter,
    searchQuery
  );

  const codexFilterTabs = [
    'Semua',
    'Codex 01',
    'Codex 02',
    'Codex 03',
    'Codex 04',
    'Codex 05',
    'Codex 06',
  ];

  const frontPageSubmenuItems: {
    id: OrbitCodexSectionId;
    label: string;
    subtitle: string;
  }[] = [
    {
      id: 'rak-blog-codex',
      label: 'Rak Blog Codex',
      subtitle: 'Kumpulan Kajian, Anotasi & Esai Manuskrip',
    },
    {
      id: 'apa-itu-codex',
      label: 'Apa Itu Codex',
      subtitle: 'Definisi, Hakikat & Fondasi Sistem Manuskrip',
    },
    {
      id: 'pengantar-codex',
      label: 'Pengantar Codex',
      subtitle: 'Latar Belakang Kurikulum & Tata Urutan',
    },
    {
      id: 'memahami-codex',
      label: 'Memahami Codex',
      subtitle: 'Metodologi Pembacaan Nyaman & Kontemplasi',
    },
  ];

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddCodexBlog({
      codexCode: newCodexCode,
      title: newTitle,
      author: newAuthor,
      image: newImage,
      content: newContent,
    });
    if (newTitle.trim() && newAuthor.trim() && newContent.trim()) {
      setNewTitle('');
      setNewContent('');
      setShowAddForm(false);
    }
  };

  // Dedicated Page View for Codex 01 through Codex 06
  const activeVolumeIndex = codexVolumes.findIndex(
    (v) => v.id === activeCodexPage
  );
  const activeVolume =
    activeVolumeIndex >= 0 ? codexVolumes[activeVolumeIndex] : null;

  if (activeVolume) {
    const pagination = getCodexPaginationState(
      activeVolume,
      currentCodexSubPage
    );
    const activeChapter = activeVolume.chapters[pagination.safeIndex];

    const volumeBlogs = codexBlogs.filter(
      (b) => b.codexCode === activeVolume.code
    );

    const proseSizeClass =
      readerFontSize === 'normal'
        ? 'text-base'
        : readerFontSize === 'large'
        ? 'text-lg'
        : 'text-xl';

    const proseLeadingClass =
      readerLineSpacing === 'spacious' ? 'leading-[1.95]' : 'leading-relaxed';

    const paperBgClass =
      readerPaperTone === 'warm'
        ? 'bg-[#FBF9F5] border-[#D4AF37]/35'
        : 'bg-white border-slate-200/80';

    return (
      <main
        id={`codexPage-${activeVolume.id}`}
        className="flex-1 pb-24 esoteric-white-bg"
      >
        {/* Top Bar Dedicated Codex Page */}
        <section className="bg-[#FDFCF7]/95 border-b border-slate-200/80 py-3 sm:py-4">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 sm:gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigateCodexSection('rak-blog-codex')}
                className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200/80 hover:border-[#D4AF37]/60 text-xs font-bold text-[#0B1942] transition cursor-pointer shadow-2xs"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Halaman Depan Orbit Codex</span>
              </button>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                ·
              </span>
              <span className="font-serif text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-amber-800">
                {activeVolume.code} · Hal. {pagination.currentPageCode}/{pagination.totalPagesCode}
              </span>
            </div>

            {/* Quick Switcher Codex 01 - Codex 06 */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full pb-0.5">
              {codexVolumes.map((vol) => {
                const isCurrent = vol.id === activeVolume.id;
                return (
                  <button
                    key={vol.id}
                    type="button"
                    onClick={() => onNavigateCodexSection(vol.id)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-serif font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      isCurrent
                        ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50 shadow-xs'
                        : 'bg-white border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/60 hover:text-[#0B1942]'
                    }`}
                  >
                    {vol.code}
                  </button>
                );
              })}
              {onOpenFounderDashboard && (
                <button
                  type="button"
                  onClick={onOpenFounderDashboard}
                  className="ml-1 min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] text-amber-200 border border-[#D4AF37]/40 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer"
                >
                  <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Kelola di Dasbor Pendiri</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Codex Volume Hero & Member Comfort Controls */}
        <section className="pt-10 pb-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 p-6 sm:p-10 mb-8 group">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                    <span className="font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                      {activeVolume.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#0B1942] font-bold">
                      {activeVolume.orbitDomain}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-slate-500">
                      No. Aksesi: {activeVolume.accession}
                    </span>
                  </div>

                  <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1942] leading-[1.15] text-balance">
                    {activeVolume.title}
                  </h1>

                  <p className="text-sm sm:text-base font-semibold text-[#141888]">
                    {activeVolume.subtitle}
                  </p>

                  <div className="tbi-gold-hairline w-28" />

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-prose">
                    {activeVolume.summary}
                  </p>

                  <div className="p-4 rounded-xl bg-[#FBF9F5] border border-slate-200/80 text-xs sm:text-sm text-slate-700 flex items-start gap-3">
                    <BookMarked className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-serif font-bold text-[#0B1942] block mb-0.5">
                        Panduan Kenyamanan Baca Member:
                      </span>
                      <span>{activeVolume.memberGuide}</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden border border-slate-200/80 aspect-4/3 bg-slate-100 shadow-md relative">
                    <img
                      src={activeVolume.image}
                      alt={activeVolume.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-3 left-3 right-3 bg-[#0B1942]/92 backdrop-blur-xs border border-[#D4AF37]/40 text-white px-4 py-2.5 rounded-xl flex items-center justify-between text-xs">
                      <span className="font-serif font-bold text-[#D4AF37]">
                        {activeVolume.code}
                      </span>
                      <span className="tabular-nums text-slate-100">
                        Halaman {pagination.currentPageCode} /{' '}
                        {pagination.totalPagesCode}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Member Reading Comfort Toolbar */}
            <div className="rounded-2xl bg-white border border-slate-200/80 p-4 sm:px-6 mb-8 flex flex-wrap items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.18em] text-[#0B1942]">
                <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
                <span>Mode Baca Nyaman Member</span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs">
                {/* Ukuran Huruf Baca */}
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500 font-medium">Ukuran Teks:</span>
                  <button
                    type="button"
                    onClick={() => setReaderFontSize('normal')}
                    className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                      readerFontSize === 'normal'
                        ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/40'
                        : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    Standar
                  </button>
                  <button
                    type="button"
                    onClick={() => setReaderFontSize('large')}
                    className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                      readerFontSize === 'large'
                        ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/40'
                        : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    Nyaman
                  </button>
                  <button
                    type="button"
                    onClick={() => setReaderFontSize('xlarge')}
                    className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                      readerFontSize === 'xlarge'
                        ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/40'
                        : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    Besar
                  </button>
                </div>

                {/* Spasi Baris */}
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500 font-medium">Spasi Baris:</span>
                  <button
                    type="button"
                    onClick={() => setReaderLineSpacing('relaxed')}
                    className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                      readerLineSpacing === 'relaxed'
                        ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/40'
                        : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    Normal
                  </button>
                  <button
                    type="button"
                    onClick={() => setReaderLineSpacing('spacious')}
                    className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                      readerLineSpacing === 'spacious'
                        ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/40'
                        : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    Lega
                  </button>
                </div>

                {/* Latar Ruang Baca */}
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500 font-medium">Kertas Baca:</span>
                  <button
                    type="button"
                    onClick={() => setReaderPaperTone('warm')}
                    className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                      readerPaperTone === 'warm'
                        ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50'
                        : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    Kertas Gading
                  </button>
                  <button
                    type="button"
                    onClick={() => setReaderPaperTone('pure')}
                    className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                      readerPaperTone === 'pure'
                        ? 'bg-[#0B1942] text-white border border-[#D4AF37]/40'
                        : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    Putih Jernih
                  </button>
                </div>
              </div>
            </div>

            {/* Paginated Manuscript Reader Inside Current Codex */}
            <div
              id="codexManuscriptReader"
              className={`rounded-2xl border p-5 sm:p-10 lg:p-14 shadow-sm transition-colors scroll-mt-24 ${paperBgClass}`}
            >
              {/* Page Selector Tabs (Halaman 01, Halaman 02, Halaman 03 Akhir Materi) */}
              <div className="pb-6 sm:pb-8 mb-8 sm:mb-10 border-b border-slate-200/80">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <p className="text-xs font-serif font-bold uppercase tracking-[0.18em] text-[#0B1942]">
                    Daftar Halaman Materi {activeVolume.code} (Halaman{' '}
                    {pagination.currentPageCode} dari {pagination.totalPagesCode})
                  </p>
                  <span className="text-xs font-bold tabular-nums text-amber-800">
                    Progres Materi: {pagination.progressPercent}%
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
                  {activeVolume.chapters.map((ch, idx) => {
                    const isCurrentPage = idx === pagination.safeIndex;
                    const isLastPage = idx === activeVolume.chapters.length - 1;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setCurrentCodexSubPage(idx);
                          scrollToReaderTop();
                        }}
                        className={`h-full min-h-[52px] p-4 rounded-xl border transition text-left flex flex-col justify-between cursor-pointer ${
                          isCurrentPage
                            ? 'bg-[#0B1942] border-[#D4AF37]/60 text-white shadow-md'
                            : 'bg-white border-slate-200/80 hover:border-[#D4AF37]/60 text-slate-900'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-serif font-bold mb-1.5">
                          <span
                            className={
                              isCurrentPage ? 'text-[#D4AF37]' : 'text-amber-800'
                            }
                          >
                            {ch.number}
                            {isLastPage ? ' · Akhir Materi' : ''}
                          </span>
                          <span
                            className={`font-sans font-normal ${
                              isCurrentPage ? 'text-slate-200' : 'text-slate-500'
                            }`}
                          >
                            {ch.readingTime}
                          </span>
                        </div>
                        <p
                          className={`text-sm font-bold leading-snug ${
                            isCurrentPage ? 'text-white' : 'text-[#0B1942]'
                          }`}
                        >
                          {ch.title}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Page Body */}
              <div className="max-w-prose mx-auto space-y-10">
                <article className="space-y-6">
                  <div className="space-y-3 pb-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.18em] text-amber-800">
                      <span>{activeVolume.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeChapter.number}</span>
                      {pagination.isFinalPage && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#0B1942]">Akhir Materi</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-500 font-sans font-medium normal-case tracking-normal">
                        {activeChapter.readingTime}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1942] leading-tight">
                      {activeChapter.title}
                    </h2>
                    <div className="tbi-gold-hairline w-24 pt-0.5" />
                  </div>

                  <div
                    className={`tbi-reading-prose space-y-6 text-slate-800 ${proseSizeClass} ${proseLeadingClass}`}
                  >
                    {activeChapter.paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className={pIdx === 0 ? 'tbi-editorial-dropcap' : ''}
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </article>

                {/* Core Axioms Box shown on Every Page / Highlighted on Final Page */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[#0B1942] border border-[#D4AF37]/40 text-white space-y-4 shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                      <Sparkles className="w-4 h-4" />
                      <span>Aksioma Inti {activeVolume.code}</span>
                    </div>
                    <span className="text-xs text-slate-300 font-medium tabular-nums">
                      Halaman {pagination.currentPageCode} /{' '}
                      {pagination.totalPagesCode}
                    </span>
                  </div>
                  <div className="tbi-gold-hairline opacity-60" />
                  <ul className="space-y-3">
                    {activeVolume.axioms.map((ax, aIdx) => (
                      <li
                        key={aIdx}
                        className="flex items-start gap-3 text-sm sm:text-base text-slate-100 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                        <span>{ax}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Final Page Completion Banner */}
                {pagination.isFinalPage && (
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#FBF9F5] border border-[#D4AF37]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <p className="font-serif text-xs font-bold uppercase tracking-[0.18em] text-[#0B1942]">
                        Akhir Materi {activeVolume.code} Tercapai
                      </p>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        Anda telah menyelesaikan seluruh halaman bacaan pada{' '}
                        <strong className="text-[#0B1942]">{activeVolume.code}</strong> (Halaman 01 hingga
                        Halaman {pagination.totalPagesCode}).
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentCodexSubPage(0);
                        scrollToReaderTop();
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200/80 hover:border-[#D4AF37]/60 text-xs font-bold text-[#0B1942] transition cursor-pointer shrink-0 shadow-2xs"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Ulangi dari Halaman 01</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Page Progression Footer Inside Current Codex */}
              <div className="mt-14 pt-6 border-t border-slate-200/80 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-serif font-bold uppercase tracking-[0.16em] text-slate-500">
                    <span>Progres Naskah {activeVolume.code}</span>
                    <span className="text-[#0B1942] tabular-nums">
                      Halaman {pagination.currentPageCode} dari {pagination.totalPagesCode} ({pagination.progressPercent}%)
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={pagination.progressPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-1 w-full rounded-full bg-slate-200/80 overflow-hidden"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0B1942] via-[#141888] to-[#D4AF37] transition-all duration-300"
                      style={{ width: `${pagination.progressPercent}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  {pagination.hasPrevPage ? (
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentCodexSubPage((prev) => Math.max(0, prev - 1));
                        scrollToReaderTop();
                      }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-slate-200/80 hover:border-[#D4AF37]/60 text-xs sm:text-sm font-bold text-[#0B1942] transition cursor-pointer shadow-2xs"
                    >
                      <ChevronLeft className="w-4 h-4 text-[#D4AF37]" />
                      <span>{pagination.prevButtonLabel}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigateCodexSection('rak-blog-codex')}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-slate-200/80 hover:border-[#D4AF37]/60 text-xs sm:text-sm font-bold text-[#0B1942] transition cursor-pointer shadow-2xs"
                    >
                      <ChevronLeft className="w-4 h-4 text-[#D4AF37]" />
                      <span>{pagination.prevButtonLabel}</span>
                    </button>
                  )}

                  {pagination.hasNextPage ? (
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentCodexSubPage((prev) =>
                          Math.min(activeVolume.chapters.length - 1, prev + 1)
                        );
                        scrollToReaderTop();
                      }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-xs sm:text-sm font-bold text-white transition cursor-pointer shadow-sm"
                    >
                      <span>{pagination.nextButtonLabel}</span>
                      <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigateCodexSection('rak-blog-codex')}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-xs sm:text-sm font-bold text-white transition cursor-pointer shadow-sm"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                      <span>
                        {pagination.nextButtonLabel} · Kembali ke Orbit Codex
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Related Rak Blog Codex for this Volume */}
            {volumeBlogs.length > 0 && (
              <div className="mt-12">
                <div className="mb-5">
                  <p className="text-[11px] font-serif font-bold uppercase tracking-[0.2em] text-amber-800 mb-1">
                    Anotasi Pendukung
                  </p>
                  <h3 className="font-serif text-xl font-bold text-[#0B1942]">
                    Anotasi Rak Blog Terkait {activeVolume.code}
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                  {volumeBlogs.map((entry) => (
                    <div
                      key={entry.id}
                      className="h-full p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <p className="text-xs font-serif font-bold uppercase tracking-[0.14em] text-amber-800">
                          {entry.codexCode} <span className="text-slate-300">·</span>{' '}
                          <span className="font-sans normal-case tracking-normal text-slate-500 font-medium">
                            {entry.date}
                          </span>
                        </p>
                        <h4 className="font-serif text-lg font-bold text-[#0B1942] leading-snug">
                          {entry.title}
                        </h4>
                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                          {entry.content}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setReadingEntry(entry)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1942] hover:text-[#141888] cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>Baca Anotasi Lengkap</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Reader Modal for Rak Blog Codex Entry */}
        {readingEntry && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="codexReaderModalTitle"
            onClick={(e) => {
              if (e.target === e.currentTarget) setReadingEntry(null);
            }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#0B1942]/75 backdrop-blur-xs"
          >
            <div className="bg-[#FBF9F5] rounded-t-3xl sm:rounded-2xl max-w-4xl w-full max-h-[94vh] sm:max-h-[90vh] overflow-y-auto border border-[#D4AF37]/40 shadow-2xl">
              <div className="relative aspect-16/9 sm:aspect-21/9 bg-[#0B1942] overflow-hidden">
                <img
                  src={readingEntry.image}
                  alt={readingEntry.title}
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942] via-[#0B1942]/45 to-transparent" />
                <button
                  type="button"
                  aria-label="Tutup bacaan Codex"
                  onClick={() => setReadingEntry(null)}
                  className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-[#0B1942]/85 hover:bg-[#0B1942] text-white border border-[#D4AF37]/40 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-5 right-5 sm:bottom-6 sm:left-8 sm:right-8 text-white">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.18em] text-[#D4AF37] mb-1.5">
                    <span>{readingEntry.codexCode}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-amber-100">{readingEntry.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-200 font-sans normal-case tracking-normal font-medium">
                      {readingEntry.author}
                    </span>
                  </div>
                  <h3
                    id="codexReaderModalTitle"
                    className="font-serif text-lg sm:text-2xl lg:text-3xl font-bold text-white leading-tight"
                  >
                    {readingEntry.title}
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-10 space-y-6">
                {(() => {
                  const entryPages = getCodexBlogPagesList(readingEntry);
                  const safeEntryPage = Math.min(
                    Math.max(1, readingEntryPage),
                    entryPages.length
                  );
                  return (
                    <div className="max-w-prose mx-auto space-y-6">
                      <div
                        className={`tbi-reading-prose text-slate-800 whitespace-pre-line ${
                          safeEntryPage === 1 ? 'tbi-editorial-dropcap' : ''
                        }`}
                      >
                        {entryPages[safeEntryPage - 1]}
                      </div>
                      <SanctumPaginationBar
                        currentPage={safeEntryPage}
                        totalPages={entryPages.length}
                        onPageChange={setReadingEntryPage}
                      />
                    </div>
                  );
                })()}

                <div className="sticky bottom-0 bg-[#FBF9F5]/95 backdrop-blur-xs pt-3 pb-1 border-t border-slate-200/80 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setReadingEntry(null)}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-white text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    Selesai Membaca
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <BetaReadingJourneyBar
          currentView="codex"
          currentStepIndex={2}
          currentStepTitle={`Orbit Codex · ${activeVolume.code}: ${activeVolume.title}`}
          fontScale={fontScale}
          onChangeFontScale={onChangeFontScale}
          relatedItems={codexVolumes.map((vol) => ({
            label: vol.code,
            active: vol.id === activeVolume.id,
            onClick: () => onNavigateCodexSection(vol.id),
          }))}
          prevTarget={{
            label: 'Kembali: Beranda & Jurnal',
            onClick: () =>
              onNavigatePublicTarget
                ? onNavigatePublicTarget('public')
                : onBackToBeranda(),
          }}
          nextTarget={
            onNavigatePublicTarget
              ? {
                  label: 'Lanjut: Kapsul Waktu (Tahap 3)',
                  onClick: () =>
                    onNavigatePublicTarget('kapsul-waktu', 'apa-itu-kapsul-waktu'),
                }
              : undefined
          }
        />
      </main>
    );
  }

  // HALAMAN DEPAN KHUSUS ORBIT CODEX (4 Bagian: Rak Blog Codex, Apa Itu Codex, Pengantar Codex, Memahami Codex)
  return (
    <main id="codexView" className="flex-1 pb-24">
      {/* Hero Header Halaman Depan Khusus Orbit Codex */}
      <section className="relative pt-12 pb-16 md:pt-16 md:pb-20 border-b border-slate-200/80 bg-gradient-to-b from-[#FBF9F5] to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
              <Orbit className="w-4 h-4 text-[#D4AF37]" />
              <span>THE BROTHERS INFLUENCE Orbit Codex</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-[#0B1942]">
                RAK BLOG CODEX, APA ITU CODEX, PENGANTAR CODEX, MEMAHAMI CODEX
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {onOpenFounderDashboard && (
                <button
                  type="button"
                  onClick={onOpenFounderDashboard}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0B1942] hover:bg-[#141888] text-amber-200 border border-[#D4AF37]/40 text-xs font-bold transition cursor-pointer shadow-xs"
                >
                  <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Kelola di Dasbor Pendiri</span>
                </button>
              )}
              <button
                type="button"
                onClick={onBackToBeranda}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200/80 bg-white hover:border-[#D4AF37]/60 text-xs font-bold text-[#0B1942] transition cursor-pointer shadow-2xs"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Kembali ke Beranda</span>
              </button>
            </div>
          </div>

          <div className="max-w-4xl space-y-4">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1942] tracking-tight leading-[1.15] text-balance">
              Orbit Codex:{' '}
              <span className="text-luxury-gradient">
                Pusat Kajian, Pengantar &amp; Enam Manuskrip Kesadaran
              </span>
            </h1>
            <div className="tbi-gold-hairline w-32" />
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-prose">
              THE BROTHERS INFLUENCE Orbit Codex memuat empat fondasi utama—
              <strong className="text-[#0B1942] font-semibold">
                Rak Blog Codex
              </strong>
              ,{' '}
              <strong className="text-[#0B1942] font-semibold">
                Apa Itu Codex
              </strong>
              ,{' '}
              <strong className="text-[#0B1942] font-semibold">
                Pengantar Codex
              </strong>
              , dan{' '}
              <strong className="text-[#0B1942] font-semibold">
                Memahami Codex
              </strong>
              —serta akses langsung menuju halaman baca mandiri{' '}
              <strong className="text-[#0B1942] font-semibold">
                Codex 01 hingga Codex 06
              </strong>{' '}
              yang dirancang nyaman bagi member.
            </p>
          </div>

          {/* 4 Bagian Halaman Depan + 6 Halaman Mandiri Codex Quick Bar */}
          <div className="mt-9 pt-7 border-t border-slate-200/80 space-y-5">
            <div>
              <p className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800 mb-3">
                4 Bagian THE BROTHERS INFLUENCE Orbit Codex
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
                {frontPageSubmenuItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateCodexSection(item.id);
                    }}
                    className="h-full group p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-[#D4AF37]/60 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-serif text-xs sm:text-sm font-bold text-[#0B1942] group-hover:text-[#141888] transition-colors">
                        {item.label}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37] group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </div>
                    <span className="text-xs text-slate-500 line-clamp-1">
                      {item.subtitle}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-[#0B1942] mb-3">
                Buka Halaman Baca Mandiri Member (Codex 01 – Codex 06)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 items-stretch">
                {codexVolumes.map((vol) => (
                  <button
                    key={vol.id}
                    type="button"
                    onClick={() => onNavigateCodexSection(vol.id)}
                    className="h-full group p-3.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/35 text-white transition-all text-left flex flex-col justify-between cursor-pointer shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="font-serif text-xs font-bold text-[#D4AF37]">
                        {vol.code}
                      </span>
                      <BookOpen className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    </div>
                    <span className="text-[11px] text-slate-200 line-clamp-1">
                      {vol.orbitDomain}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAGIAN 1 HALAMAN DEPAN: RAK BLOG CODEX */}
      <section
        id="rak-blog-codex"
        className="py-16 md:py-20 bg-[#FBF9F5] border-b border-slate-200/80 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                <ScrollText className="w-4 h-4 text-[#D4AF37]" />
                <span>Bagian 01 Halaman Depan</span>
                <span aria-hidden="true">·</span>
                <span>Rak Blog Codex</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1942] leading-tight">
                Rak Blog Codex — Anotasi &amp; Kajian Manuskrip
              </h2>
              <p className="text-slate-600 text-sm sm:text-base max-w-prose">
                Ruang publikasi esai, tafsir simbolis, dan catatan telaah atas
                keenam naskah Codex TBI.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kajian di Rak Blog Codex..."
                  aria-label="Cari kajian di Rak Blog Codex"
                  className="pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200/80 text-sm text-slate-800 focus:outline-none focus:border-[#0B1942] w-64 sm:w-72"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-white text-xs sm:text-sm font-semibold transition cursor-pointer shadow-sm"
              >
                <PlusCircle className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {showAddForm ? 'Tutup Formulir' : 'Tulis Anotasi Codex'}
                </span>
              </button>
            </div>
          </div>

          {/* Filter Tabs by Codex Volume */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {codexFilterTabs.map((tab) => {
              const active = selectedCodexFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedCodexFilter(tab)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50 shadow-xs'
                      : 'bg-white text-slate-700 border border-slate-200/80 hover:border-[#D4AF37]/60 hover:text-[#0B1942]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Inline Form to Publish New Codex Blog Entry */}
          {showAddForm && (
            <form
              onSubmit={handleCreateSubmit}
              className="mb-10 p-6 sm:p-8 rounded-2xl bg-white border border-[#141888]/25 shadow-lg space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-serif text-lg font-bold text-[#0B0F4C]">
                  Terbitkan Kajian Baru ke Rak Blog Codex
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="codexSelectCode"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Pilih Lingkar Codex
                  </label>
                  <select
                    id="codexSelectCode"
                    value={newCodexCode}
                    onChange={(e) => setNewCodexCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-[#141888]"
                  >
                    <option value="Codex 01">Codex 01</option>
                    <option value="Codex 02">Codex 02</option>
                    <option value="Codex 03">Codex 03</option>
                    <option value="Codex 04">Codex 04</option>
                    <option value="Codex 05">Codex 05</option>
                    <option value="Codex 06">Codex 06</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="codexBlogAuthor"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Penulis / Kurator
                  </label>
                  <input
                    id="codexBlogAuthor"
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#141888]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="codexBlogImage"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Ilustrasi Naskah
                  </label>
                  <select
                    id="codexBlogImage"
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-[#141888]"
                  >
                    <option value={ASSET_IMAGES.blogManuscript}>
                      Manuskrip Klasik Emas
                    </option>
                    <option value={ASSET_IMAGES.blogCosmos}>
                      Kosmos Safir &amp; Orbit
                    </option>
                    <option value={ASSET_IMAGES.blogReadingHall}>
                      Ruang Baca Sanctum
                    </option>
                    <option value={ASSET_IMAGES.profil}>
                      Arsitektur Perpustakaan Utama
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="codexBlogTitle"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Judul Kajian Codex
                </label>
                <input
                  id="codexBlogTitle"
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Contoh: Anotasi Epistemologi pada Halaman Pertama Codex 01"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#141888]"
                />
              </div>

              <div>
                <label
                  htmlFor="codexBlogContent"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Isi Anotasi &amp; Uraian Manuskrip
                </label>
                <textarea
                  id="codexBlogContent"
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Tuliskan kajian mendalam mengenai naskah Codex yang dipilih..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#141888]"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#141888] hover:bg-[#0B0F4C] text-white text-xs font-bold transition cursor-pointer"
                >
                  Simpan ke Rak Blog Codex
                </button>
              </div>
            </form>
          )}

          {/* Grid of Rak Blog Codex Cards */}
          {filteredBlogs.length === 0 ? (
            <div className="p-10 rounded-2xl bg-white border border-slate-200/80 text-center">
              <p className="font-serif text-base font-bold text-[#0B1942] mb-1">
                Belum ada kajian Codex yang sesuai dengan pencarian
              </p>
              <p className="text-xs text-slate-500">
                Silakan pilih tab lingkar Codex lainnya atau tambahkan anotasi
                baru.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
              {filteredBlogs.map((entry) => {
                const targetVolumeId = entry.codexCode
                  .toLowerCase()
                  .replace(' ', '-') as CodexVolumeId;
                return (
                  <article
                    key={entry.id}
                    className="h-full group rounded-2xl overflow-hidden flex flex-col justify-between bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300"
                  >
                    <div>
                      <div className="aspect-16/10 bg-slate-100 overflow-hidden relative">
                        <img
                          src={entry.image}
                          alt={entry.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                          <span className="font-serif font-bold uppercase tracking-[0.14em] text-amber-800">
                            {entry.codexCode}
                          </span>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span className="text-slate-500 font-normal">{entry.date}</span>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span className="text-[#0B1942] font-semibold">
                            {getCodexBlogPagesList(entry).length} Hal
                          </span>
                        </div>

                        <h3 className="font-serif text-lg font-bold text-[#0B1942] leading-snug line-clamp-2">
                          {entry.title}
                        </h3>

                        <p className="text-xs font-medium text-slate-500">
                          Oleh {entry.author}
                        </p>

                        <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                          {entry.content}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setReadingEntry(entry)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1942] hover:text-[#141888] transition cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Baca Anotasi Codex</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onNavigateCodexSection(targetVolumeId)}
                        className="text-xs font-semibold text-slate-500 hover:text-[#0B1942] cursor-pointer"
                      >
                        Halaman {entry.codexCode} →
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* BAGIAN 2 HALAMAN DEPAN: APA ITU CODEX */}
      <section
        id="apa-itu-codex"
        className="py-16 md:py-20 bg-white border-b border-slate-200/80 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 p-6 sm:p-10 lg:p-12 group">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                  <Compass className="w-4 h-4 text-[#D4AF37]" />
                  <span>Bagian 02 Halaman Depan</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0B1942]">Apa Itu Codex</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1942] leading-tight text-balance">
                  {DEFAULT_APA_ITU_CODEX.title}
                </h2>

                <p className="text-sm sm:text-base font-semibold text-[#141888]">
                  {DEFAULT_APA_ITU_CODEX.subtitle}
                </p>

                <div className="tbi-gold-hairline w-28" />

                <p className="tbi-reading-prose tbi-editorial-dropcap text-slate-700 text-sm sm:text-base leading-relaxed">
                  {DEFAULT_APA_ITU_CODEX.description}
                </p>

                <div className="pt-2 space-y-3">
                  <p className="text-xs font-serif font-bold uppercase tracking-[0.18em] text-[#0B1942]">
                    Tiga Pilar Metodologi Orbit Codex:
                  </p>
                  <ul className="space-y-2.5">
                    {DEFAULT_APA_ITU_CODEX.principles.map((p, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-md aspect-4/3 bg-slate-100">
                  <img
                    src={DEFAULT_APA_ITU_CODEX.image}
                    alt={DEFAULT_APA_ITU_CODEX.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/85 via-transparent to-transparent flex items-end p-6">
                    <div className="text-white">
                      <p className="text-xs font-serif uppercase tracking-[0.2em] text-[#D4AF37] mb-1">
                        Kanon Sanctum TBI
                      </p>
                      <p className="font-serif text-base font-bold">
                        Enam Lingkar Orbit Kesadaran (Codex 01 – Codex 06)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAGIAN 3 HALAMAN DEPAN: PENGANTAR CODEX */}
      <section
        id="pengantar-codex"
        className="py-16 md:py-20 bg-[#FBF9F5] border-b border-slate-200/80 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 p-6 sm:p-10 lg:p-12 group">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-md aspect-4/3 bg-slate-100">
                  <img
                    src={DEFAULT_PENGANTAR_CODEX.image}
                    alt={DEFAULT_PENGANTAR_CODEX.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/85 via-transparent to-transparent flex items-end p-6">
                    <div className="text-white">
                      <p className="text-xs font-serif uppercase tracking-[0.2em] text-[#D4AF37] mb-1">
                        Orientasi Kurikulum
                      </p>
                      <p className="font-serif text-base font-bold">
                        Gerbang Awal Menuju Enam Halaman Codex
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span>Bagian 03 Halaman Depan</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0B1942]">Pengantar Codex</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1942] leading-tight text-balance">
                  {DEFAULT_PENGANTAR_CODEX.title}
                </h2>

                <p className="text-sm sm:text-base font-semibold text-[#141888]">
                  {DEFAULT_PENGANTAR_CODEX.subtitle}
                </p>

                <div className="tbi-gold-hairline w-28" />

                <p className="tbi-reading-prose tbi-editorial-dropcap text-slate-700 text-sm sm:text-base leading-relaxed">
                  {DEFAULT_PENGANTAR_CODEX.description}
                </p>

                <ul className="space-y-2.5 pt-2">
                  {DEFAULT_PENGANTAR_CODEX.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0B1942] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAGIAN 4 HALAMAN DEPAN: MEMAHAMI CODEX */}
      <section
        id="memahami-codex"
        className="py-16 md:py-20 bg-white border-b border-slate-200/80 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm p-6 sm:p-10 lg:p-12 space-y-8 group">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                  <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                  <span>Bagian 04 Halaman Depan</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0B1942]">Memahami Codex</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1942] leading-tight text-balance">
                  {DEFAULT_MEMAHAMI_CODEX.title}
                </h2>

                <p className="text-sm sm:text-base font-semibold text-[#141888]">
                  {DEFAULT_MEMAHAMI_CODEX.subtitle}
                </p>

                <div className="tbi-gold-hairline w-28" />

                <p className="tbi-reading-prose tbi-editorial-dropcap text-slate-700 text-sm sm:text-base leading-relaxed">
                  {DEFAULT_MEMAHAMI_CODEX.description}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-slate-200/80 aspect-16/10 bg-slate-100 shadow-sm">
                  <img
                    src={DEFAULT_MEMAHAMI_CODEX.image}
                    alt={DEFAULT_MEMAHAMI_CODEX.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-6 border-t border-slate-200/80 items-stretch">
              {DEFAULT_MEMAHAMI_CODEX.steps.map((s, idx) => (
                <div
                  key={idx}
                  className="h-full p-5 rounded-2xl bg-[#FBF9F5] border border-slate-200/80 hover:border-[#D4AF37]/60 transition flex flex-col justify-between space-y-2"
                >
                  <p className="font-serif text-xs font-bold uppercase tracking-[0.16em] text-[#0B1942]">
                    {s.step}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PORTAL MENUJU HALAMAN MANDIRI CODEX 01 - CODEX 06 */}
      <section className="py-16 md:py-20 bg-[#FBF9F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 space-y-2">
            <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
              <Layers className="w-4 h-4 text-[#D4AF37]" />
              <span>Halaman Baca Mandiri Member</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0B1942]">Codex 01 – Codex 06</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1942] leading-tight">
              Pilih Halaman Codex untuk Dibaca dengan Nyaman
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-prose">
              Setiap Codex 01 hingga Codex 06 memiliki halaman khusus tersendiri
              dengan alur baca bertahap dari Halaman 01, Lanjutkan Halaman 02,
              hingga akhir materi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {codexVolumes.map((vol) => (
              <article
                key={vol.id}
                className="h-full group rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-16/10 bg-slate-100 relative overflow-hidden">
                    <img
                      src={vol.image}
                      alt={vol.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#0B1942]/92 border border-[#D4AF37]/40 text-[#D4AF37] px-3 py-1 rounded-lg text-xs font-serif font-bold">
                      {vol.code}
                    </div>
                  </div>
                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <span className="text-amber-800">{vol.orbitDomain}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="text-slate-500 font-normal">
                        Halaman 01 – {String(vol.chapters.length).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#0B1942] leading-snug">
                      {vol.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                      {vol.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onNavigateCodexSection(vol.id)}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/35 text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                    <span>Buka Halaman {vol.code}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Reader Modal for Rak Blog Codex Entry */}
      {readingEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="codexReaderModalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setReadingEntry(null);
          }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#0B1942]/75 backdrop-blur-xs"
        >
          <div className="bg-[#FBF9F5] rounded-t-3xl sm:rounded-2xl max-w-4xl w-full max-h-[94vh] sm:max-h-[90vh] overflow-y-auto border border-[#D4AF37]/40 shadow-2xl">
            <div className="relative aspect-16/9 sm:aspect-21/9 bg-[#0B1942] overflow-hidden">
              <img
                src={readingEntry.image}
                alt={readingEntry.title}
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942] via-[#0B1942]/45 to-transparent" />
              <button
                type="button"
                aria-label="Tutup bacaan Codex"
                onClick={() => setReadingEntry(null)}
                className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-[#0B1942]/85 hover:bg-[#0B1942] text-white border border-[#D4AF37]/40 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 sm:bottom-6 sm:left-8 sm:right-8 text-white">
                <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.18em] text-[#D4AF37] mb-1.5">
                  <span>{readingEntry.codexCode}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-100">{readingEntry.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-200 font-sans normal-case tracking-normal font-medium">
                    {readingEntry.author}
                  </span>
                </div>
                <h3
                  id="codexReaderModalTitle"
                  className="font-serif text-lg sm:text-2xl lg:text-3xl font-bold text-white leading-tight"
                >
                  {readingEntry.title}
                </h3>
              </div>
            </div>

            <div className="p-5 sm:p-10 space-y-6">
              {(() => {
                const entryPages = getCodexBlogPagesList(readingEntry);
                const safeEntryPage = Math.min(
                  Math.max(1, readingEntryPage),
                  entryPages.length
                );
                return (
                  <div className="max-w-prose mx-auto space-y-6">
                    <div
                      className={`tbi-reading-prose text-slate-800 whitespace-pre-line ${
                        safeEntryPage === 1 ? 'tbi-editorial-dropcap' : ''
                      }`}
                    >
                      {entryPages[safeEntryPage - 1]}
                    </div>
                    <SanctumPaginationBar
                      currentPage={safeEntryPage}
                      totalPages={entryPages.length}
                      onPageChange={setReadingEntryPage}
                    />
                  </div>
                );
              })()}

              <div className="sticky bottom-0 bg-[#FBF9F5]/95 backdrop-blur-xs pt-3 pb-1 border-t border-slate-200/80 flex justify-end">
                <button
                  type="button"
                  onClick={() => setReadingEntry(null)}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-white text-xs sm:text-sm font-bold cursor-pointer"
                >
                  Selesai Membaca
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <BetaReadingJourneyBar
        currentView="codex"
        currentStepIndex={2}
        currentStepTitle="Orbit Codex: Rak Blog Codex, Pengantar & Manuskrip 01–06"
        fontScale={fontScale}
        onChangeFontScale={onChangeFontScale}
        relatedItems={[
          {
            label: 'Rak Blog Codex',
            onClick: () => onNavigateCodexSection('rak-blog-codex'),
          },
          {
            label: 'Apa Itu Codex',
            onClick: () => onNavigateCodexSection('apa-itu-codex'),
          },
          {
            label: 'Pengantar Codex',
            onClick: () => onNavigateCodexSection('pengantar-codex'),
          },
          {
            label: 'Memahami Codex',
            onClick: () => onNavigateCodexSection('memahami-codex'),
          },
          ...codexVolumes.slice(0, 3).map((vol) => ({
            label: vol.code,
            onClick: () => onNavigateCodexSection(vol.id),
          })),
        ]}
        prevTarget={{
          label: 'Kembali: Beranda & Jurnal',
          onClick: () =>
            onNavigatePublicTarget
              ? onNavigatePublicTarget('public')
              : onBackToBeranda(),
        }}
        nextTarget={
          onNavigatePublicTarget
            ? {
                label: 'Lanjut: Kapsul Waktu (Tahap 3)',
                onClick: () =>
                  onNavigatePublicTarget('kapsul-waktu', 'apa-itu-kapsul-waktu'),
              }
            : undefined
        }
      />
    </main>
  );
};
