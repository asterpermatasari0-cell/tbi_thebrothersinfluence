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
  getCodexVolumeReaderState,
  getCodexBlogPagesList,
  getCodexBlogExcerpt,
  getCodexBlogReaderState,
} from '../utils/sanctumLogic';
import { BetaReadingJourneyBar } from './BetaReadingJourneyBar';
import { SanctumPaginationBar } from './SanctumPaginationBar';
import { ResilientImage } from './ResilientImage';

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
  resetSignal?: number;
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
  resetSignal,
}) => {
  const [selectedCodexFilter, setSelectedCodexFilter] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [readingEntry, setReadingEntry] = useState<CodexBlogEntry | null>(null);
  const [readingEntryPage, setReadingEntryPage] = useState<number>(1);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  // 1-based page index inside each Volume Codex (connected to pages[] / chapters[])
  const [currentVolumePage, setCurrentVolumePage] = useState<number>(1);

  // Member reading comfort controls
  const [readerFontSize, setReaderFontSize] = useState<'normal' | 'large' | 'xlarge'>('large');
  const [readerPaperTone, setReaderPaperTone] = useState<'pure' | 'warm'>('pure');
  const [readerLineSpacing, setReaderLineSpacing] = useState<'relaxed' | 'spacious'>('relaxed');

  const [newCodexCode, setNewCodexCode] = useState<string>('Codex 01');
  const [newTitle, setNewTitle] = useState<string>('');
  const [newAuthor, setNewAuthor] = useState<string>('Dewan Kurator Codex TBI');
  const [newImage, setNewImage] = useState<string>(ASSET_IMAGES.blogManuscript);
  const [newContent, setNewContent] = useState<string>('');

  // Reset sub-page & active article reader when switching Codex views or clicking Orbit Codex reset
  useEffect(() => {
    setCurrentVolumePage(1);
    setReadingEntry(null);
  }, [activeCodexPage, resetSignal]);

  useEffect(() => {
    setReadingEntryPage(1);
  }, [readingEntry?.id]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToReaderColumn = () => {
    setTimeout(() => {
      const el = document.getElementById('codexManuscriptReader');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 40);
  };

  const handleOpenBlogReader = (entry: CodexBlogEntry) => {
    setReadingEntry(entry);
    setReadingEntryPage(1);
    scrollToTop();
  };

  const handleOpenVolumeReader = (volumeId: CodexVolumeId) => {
    setReadingEntry(null);
    setCurrentVolumePage(1);
    onNavigateCodexSection(volumeId);
    scrollToTop();
  };

  const handleBackToOrbitCodexCatalog = () => {
    setReadingEntry(null);
    onNavigateCodexSection('rak-blog-codex');
    scrollToTop();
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

  const proseSizeClass =
    readerFontSize === 'normal'
      ? 'text-base'
      : readerFontSize === 'large'
      ? 'text-lg'
      : 'text-xl';

  const proseLeadingClass =
    readerLineSpacing === 'spacious' ? 'leading-[1.9]' : 'leading-relaxed';

  const paperBgClass =
    readerPaperTone === 'warm'
      ? 'bg-[#FBF9F5] border-[#D4AF37]/40'
      : 'bg-white border-slate-200/80';

  // Shared luxury editorial card renderer for BOTH CodexVolume & CodexBlogEntry
  const renderVolumeEditorialCard = (vol: CodexVolume) => {
    const volState = getCodexVolumeReaderState(vol, 1);

    return (
      <article
        key={vol.id}
        id={`codex-volume-card-${vol.id}`}
        className="relative h-full bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/70 transition-all duration-300 overflow-hidden flex flex-col group"
      >
        {/* Cover Image (aspect-[16/10], rounded-t-2xl, hover zoom) */}
        <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden rounded-t-2xl border-b border-slate-100">
          <ResilientImage
            src={vol.image}
            alt={vol.title}
            fallbackLabel={vol.code}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/45 via-transparent to-transparent" />
        </div>

        {/* Card Content Body */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            {/* Archive Code & Orbit Domain Badge (uppercase tracking-widest gold/navy) */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block px-2.5 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-serif font-bold uppercase tracking-widest">
                  {vol.accession}
                </span>
                <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-amber-800">
                  {vol.orbitDomain}
                </span>
              </div>
              <span className="text-[11px] font-serif text-slate-500 tabular-nums shrink-0">
                {volState.totalPages} Hal
              </span>
            </div>

            {/* Serif Title & Subtitle (entire card clickable via stretched button) */}
            <div className="space-y-1.5">
              <h3 className="font-serif font-bold text-lg lg:text-xl text-[#0B1942] group-hover:text-[#141888] transition-colors leading-snug line-clamp-2">
                <button
                  type="button"
                  onClick={() => handleOpenVolumeReader(vol.id)}
                  className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0 after:z-0 cursor-pointer"
                >
                  {vol.title}
                </button>
              </h3>
              <p className="font-serif text-xs font-semibold text-[#141888] line-clamp-1">
                {vol.subtitle}
              </p>
            </div>

            {/* Short Excerpt from Summary */}
            <p className="tbi-reading-prose text-slate-600 text-sm leading-relaxed line-clamp-2">
              {vol.summary}
            </p>
          </div>

          {/* Code & Buka Naskah Codex -> CTA */}
          <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
            <span className="text-xs font-serif font-bold text-slate-700 truncate">
              {vol.code}
            </span>
            <span className="text-xs font-serif font-bold text-[#0B1942] group-hover:text-[#D4AF37] inline-flex items-center gap-1 shrink-0 transition-colors">
              <span>Buka Naskah Codex</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </article>
    );
  };

  const renderBlogEditorialCard = (entry: CodexBlogEntry) => {
    const blogMeta = getCodexBlogReaderState(entry, codexVolumes, 1);
    const excerpt = getCodexBlogExcerpt(entry);

    return (
      <article
        key={entry.id}
        id={`codex-blog-card-${entry.id}`}
        className="relative h-full bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/70 transition-all duration-300 overflow-hidden flex flex-col group"
      >
        {/* Cover Image (aspect-[16/10], rounded-t-2xl, hover zoom) */}
        <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden rounded-t-2xl border-b border-slate-100">
          <ResilientImage
            src={entry.image}
            alt={entry.title}
            fallbackLabel={entry.codexCode}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/45 via-transparent to-transparent" />
        </div>

        {/* Card Content Body */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            {/* Archive Code & Orbit Domain Badge (uppercase tracking-widest gold/navy) */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block px-2.5 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-serif font-bold uppercase tracking-widest">
                  {entry.codexCode}
                </span>
                <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-amber-800">
                  {blogMeta.orbitDomain}
                </span>
              </div>
              <span className="text-[11px] font-serif text-slate-500 tabular-nums shrink-0">
                {blogMeta.totalPages} Hal
              </span>
            </div>

            {/* Serif Title & Subtitle/Author (entire card clickable via stretched button) */}
            <div className="space-y-1.5">
              <h3 className="font-serif font-bold text-lg lg:text-xl text-[#0B1942] group-hover:text-[#141888] transition-colors leading-snug line-clamp-2">
                <button
                  type="button"
                  onClick={() => handleOpenBlogReader(entry)}
                  className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0 after:z-0 cursor-pointer"
                >
                  {entry.title}
                </button>
              </h3>
              <p className="font-serif text-xs font-semibold text-[#141888] line-clamp-1">
                {entry.author} · {entry.date}
              </p>
            </div>

            {/* Short Excerpt from Content */}
            <p className="tbi-reading-prose text-slate-600 text-sm leading-relaxed line-clamp-2">
              {excerpt}
            </p>
          </div>

          {/* Code & Buka Naskah Codex -> CTA */}
          <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
            <span className="text-xs font-mono text-slate-500 truncate">
              {blogMeta.accession}
            </span>
            <span className="text-xs font-serif font-bold text-[#0B1942] group-hover:text-[#D4AF37] inline-flex items-center gap-1 shrink-0 transition-colors">
              <span>Buka Naskah Codex</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </article>
    );
  };

  // =========================================================================
  // FASE 2A: RUANG BACA NASKAH ARTIKEL CODEX PENUH (CodexBlogEntry)
  // =========================================================================
  if (readingEntry) {
    const blogState = getCodexBlogReaderState(
      readingEntry,
      codexVolumes,
      readingEntryPage
    );
    const useDropCap = blogState.currentPage === 1;

    return (
      <main id="codexArticleReader" className="flex-1 esoteric-white-bg">
        <article className="py-10 lg:py-16 max-w-5xl mx-auto px-4 lg:px-8 space-y-10">
          {/* Top Navigation Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
            <button
              type="button"
              onClick={handleBackToOrbitCodexCatalog}
              className="inline-flex items-center gap-2 self-start px-4 py-2.5 rounded-xl bg-white hover:bg-[#0B1942] text-[#0B1942] hover:text-white border border-slate-200 hover:border-[#0B1942] text-xs lg:text-sm font-bold transition shadow-2xs cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
              <span>Kembali ke Orbit Codex</span>
            </button>

            <div className="flex flex-wrap items-center gap-3">
              {blogState.parentVolumeId && (
                <button
                  type="button"
                  onClick={() => handleOpenVolumeReader(blogState.parentVolumeId!)}
                  className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FBF9F5] border border-[#D4AF37]/50 hover:bg-[#0B1942] text-[#0B1942] hover:text-white text-xs font-bold transition cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                  <span>Buka Volume {readingEntry.codexCode}</span>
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

          {/* Header Naskah: Badge Kode Aksesi, Domain Orbit, Judul Serif Besar, Penulis, Gambar Sampul */}
          <header className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-serif font-bold uppercase tracking-widest">
                {blogState.accession}
              </span>
              <span className="text-xs font-serif font-bold uppercase tracking-widest text-amber-800">
                {blogState.orbitDomain}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-xs font-serif font-bold text-[#0B1942] tabular-nums">
                Halaman {blogState.currentPage} dari {blogState.totalPages}
              </span>
            </div>

            <h1
              className="font-serif text-3xl lg:text-5xl font-bold text-[#0B1942] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              {readingEntry.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span>
                Oleh{' '}
                <strong className="font-semibold text-[#0B1942]">
                  {readingEntry.author}
                </strong>
              </span>
              <span aria-hidden="true" className="text-[#D4AF37]">
                ·
              </span>
              <span>{readingEntry.codexCode}</span>
              <span aria-hidden="true" className="text-[#D4AF37]">
                ·
              </span>
              <span>{readingEntry.date}</span>
            </div>

            <div className="tbi-gold-hairline w-32" />

            <figure className="pt-2">
              <div className="relative aspect-[16/9] max-h-[480px] w-full rounded-2xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-100">
                <ResilientImage
                  src={readingEntry.image}
                  alt={readingEntry.title}
                  fallbackLabel={readingEntry.codexCode}
                  className="w-full h-full object-cover"
                />
              </div>
            </figure>
          </header>

          {/* Editorial Reading Column */}
          <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 lg:p-12 space-y-8">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200/70">
              <span className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                Halaman {String(blogState.currentPage).padStart(2, '0')} ·{' '}
                {readingEntry.codexCode}
              </span>
              <span className="text-xs text-slate-500 font-serif tabular-nums">
                {blogState.currentPage} / {blogState.totalPages}
              </span>
            </div>

            <div
              className={`font-serif text-slate-800 ${proseSizeClass} ${proseLeadingClass} space-y-6 whitespace-pre-line`}
            >
              {blogState.paragraphs.map((paragraph, pIdx) => (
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

            {/* Multi-Page Navigation connected directly to pages[] */}
            <SanctumPaginationBar
              currentPage={blogState.currentPage}
              totalPages={blogState.totalPages}
              onPageChange={(nextPage) => {
                setReadingEntryPage(nextPage);
                scrollToTop();
              }}
            />

            <div className="pt-6 border-t border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleBackToOrbitCodexCatalog}
                className="inline-flex items-center gap-2 text-xs lg:text-sm font-bold text-[#0B1942] hover:text-[#141888] transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Orbit Codex</span>
              </button>

              {blogState.parentVolumeId && (
                <button
                  type="button"
                  onClick={() => handleOpenVolumeReader(blogState.parentVolumeId!)}
                  className="text-xs font-serif font-bold text-amber-800 hover:text-[#0B1942] underline-offset-2 hover:underline transition cursor-pointer"
                >
                  Baca Naskah Induk {readingEntry.codexCode} →
                </button>
              )}
            </div>
          </div>
        </article>

        <BetaReadingJourneyBar
          currentView="codex"
          currentStepIndex={2}
          currentStepTitle={`${readingEntry.codexCode} · ${readingEntry.title}`}
          fontScale={fontScale}
          onChangeFontScale={onChangeFontScale}
          relatedItems={[
            {
              label: '← Kembali ke Orbit Codex',
              onClick: handleBackToOrbitCodexCatalog,
            },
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
  }

  // =========================================================================
  // FASE 2B: RUANG BACA NASKAH VOLUME CODEX PENUH (CodexVolume)
  // =========================================================================
  const activeVolumeIndex = codexVolumes.findIndex(
    (v) => v.id === activeCodexPage
  );
  const activeVolume =
    activeVolumeIndex >= 0 ? codexVolumes[activeVolumeIndex] : null;

  if (activeVolume) {
    const volReaderState = getCodexVolumeReaderState(
      activeVolume,
      currentVolumePage
    );
    const activeChapter = volReaderState.activeChapter;
    const volumeBlogs = codexBlogs.filter(
      (b) => b.codexCode === activeVolume.code
    );

    return (
      <main
        id={`codexPage-${activeVolume.id}`}
        className="flex-1 esoteric-white-bg"
      >
        <article className="py-10 lg:py-16 max-w-5xl mx-auto px-4 lg:px-8 space-y-12">
          {/* Top Bar Navigation & Volume Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
            <button
              type="button"
              onClick={handleBackToOrbitCodexCatalog}
              className="inline-flex items-center gap-2 self-start px-4 py-2.5 rounded-xl bg-white hover:bg-[#0B1942] text-[#0B1942] hover:text-white border border-slate-200 hover:border-[#0B1942] text-xs lg:text-sm font-bold transition shadow-2xs cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
              <span>Kembali ke Orbit Codex</span>
            </button>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full pb-0.5">
              {codexVolumes.map((vol) => {
                const isCurrent = vol.id === activeVolume.id;
                return (
                  <button
                    key={vol.id}
                    type="button"
                    onClick={() => handleOpenVolumeReader(vol.id)}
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

          {/* 1. HEADER NASKAH: Nomor Aksesi, Domain Orbit, Judul Serif Besar, Subjudul, Gambar Sampul Penuh */}
          <header className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-serif font-bold uppercase tracking-widest">
                {activeVolume.accession}
              </span>
              <span className="text-xs font-serif font-bold uppercase tracking-widest text-amber-800">
                {activeVolume.orbitDomain}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-xs font-serif font-bold text-[#0B1942] tabular-nums">
                {activeVolume.code} · Halaman {volReaderState.currentPage} dari{' '}
                {volReaderState.totalPages}
              </span>
            </div>

            <h1
              className="font-serif text-3xl lg:text-5xl font-bold text-[#0B1942] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              {activeVolume.title}
            </h1>

            <p className="font-serif text-base lg:text-xl font-semibold text-[#141888] leading-relaxed">
              {activeVolume.subtitle}
            </p>

            <div className="tbi-gold-hairline w-32" />

            <figure className="pt-2">
              <div className="relative aspect-[16/9] max-h-[480px] w-full rounded-2xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-100">
                <ResilientImage
                  src={activeVolume.image}
                  alt={activeVolume.title}
                  fallbackLabel={activeVolume.code}
                  className="w-full h-full object-cover"
                />
              </div>
            </figure>
          </header>

          {/* Sequential Editorial Structure Inside max-w-3xl Reading Column */}
          <div className="max-w-3xl mx-auto space-y-10">
            {/* Struktur 1: Pengantar / Ringkasan Utama (summary) dengan drop-cap pembuka */}
            <section
              aria-labelledby="codexSummaryHeading"
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 lg:p-10 space-y-4"
            >
              <p
                id="codexSummaryHeading"
                className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800"
              >
                Pengantar &amp; Ringkasan Utama
              </p>
              <div className="tbi-gold-hairline w-24" />
              <p className="font-serif tbi-editorial-dropcap text-slate-800 text-base lg:text-[18px] leading-relaxed whitespace-pre-line">
                {activeVolume.summary}
              </p>
            </section>

            {/* Struktur 2: Kotak Sorotan Aksioma Utama (axioms) berbingkai garis tipis emas */}
            <section
              aria-labelledby="codexAxiomsHeading"
              className="rounded-2xl bg-[#0B1942] border border-[#D4AF37] text-white p-6 lg:p-9 space-y-5 shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <h2 id="codexAxiomsHeading">
                    Aksioma Utama · {activeVolume.code}
                  </h2>
                </div>
                <span className="text-[11px] font-mono text-amber-200/80">
                  {activeVolume.accession}
                </span>
              </div>
              <div className="tbi-gold-hairline opacity-70" />
              <ul className="space-y-3.5">
                {activeVolume.axioms.map((ax, aIdx) => (
                  <li
                    key={aIdx}
                    className="flex items-start gap-3 text-sm lg:text-base text-slate-100 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                    <span className="font-serif">{ax}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Member Reading Comfort Bar */}
            <div className="rounded-2xl bg-white border border-slate-200/80 p-4 lg:px-6 flex flex-wrap items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.18em] text-[#0B1942]">
                <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
                <span>Kenyamanan Baca</span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500 font-medium">Ukuran:</span>
                  {(['normal', 'large', 'xlarge'] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setReaderFontSize(sz)}
                      className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                        readerFontSize === sz
                          ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/40'
                          : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/50'
                      }`}
                    >
                      {sz === 'normal'
                        ? 'Standar'
                        : sz === 'large'
                        ? 'Nyaman'
                        : 'Besar'}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500 font-medium">Spasi:</span>
                  {(['relaxed', 'spacious'] as const).map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setReaderLineSpacing(sp)}
                      className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                        readerLineSpacing === sp
                          ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/40'
                          : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/50'
                      }`}
                    >
                      {sp === 'relaxed' ? 'Normal' : 'Lega'}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500 font-medium">Kertas:</span>
                  {(['pure', 'warm'] as const).map((tone) => (
                    <button
                      key={tone}
                      type="button"
                      onClick={() => setReaderPaperTone(tone)}
                      className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                        readerPaperTone === tone
                          ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/40'
                          : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:border-[#D4AF37]/50'
                      }`}
                    >
                      {tone === 'pure' ? 'Putih Jernih' : 'Gading'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Struktur 3: Uraian Bab-Bab Kajian (chapters & multi-page pages[]) + SanctumPaginationBar */}
            <section
              id="codexManuscriptReader"
              aria-labelledby="codexChapterTitle"
              className={`rounded-2xl border p-6 lg:p-12 shadow-sm transition-colors scroll-mt-24 space-y-8 ${paperBgClass}`}
            >
              {/* Chapter Quick Selector */}
              <div className="pb-6 border-b border-slate-200/80 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-serif font-bold uppercase tracking-[0.18em] text-[#0B1942]">
                    Bab Kajian Naskah {activeVolume.code} (Halaman{' '}
                    {volReaderState.currentPage} dari {volReaderState.totalPages})
                  </p>
                  <span className="text-xs font-bold tabular-nums text-amber-800">
                    {volReaderState.progressPercent}%
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-stretch">
                  {volReaderState.pages.map((ch, idx) => {
                    const pageNum = idx + 1;
                    const isCurrentPage = pageNum === volReaderState.currentPage;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setCurrentVolumePage(pageNum);
                          scrollToReaderColumn();
                        }}
                        className={`h-full min-h-[52px] p-4 rounded-xl border transition text-left flex flex-col justify-between cursor-pointer ${
                          isCurrentPage
                            ? 'bg-[#0B1942] border-[#D4AF37]/60 text-white shadow-sm'
                            : 'bg-white border-slate-200/80 hover:border-[#D4AF37]/60 text-slate-900'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-serif font-bold mb-1">
                          <span
                            className={
                              isCurrentPage ? 'text-[#D4AF37]' : 'text-amber-800'
                            }
                          >
                            {ch.number}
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
                          className={`text-sm font-serif font-bold leading-snug line-clamp-2 ${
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

              {/* Active Chapter Heading & Serif Prose */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.18em] text-amber-800">
                    <span>{activeVolume.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeChapter.number}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-500 font-sans font-medium normal-case tracking-normal">
                      {activeChapter.readingTime}
                    </span>
                  </div>
                  <h2
                    id="codexChapterTitle"
                    className="font-serif text-2xl lg:text-3xl font-bold text-[#0B1942] leading-tight"
                  >
                    {activeChapter.title}
                  </h2>
                  <div className="tbi-gold-hairline w-24 pt-0.5" />
                </div>

                <div
                  className={`font-serif text-slate-800 ${proseSizeClass} ${proseLeadingClass} space-y-6 whitespace-pre-line`}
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
              </div>

              {/* Multi-page Pagination Bar directly connected to pages[] */}
              <SanctumPaginationBar
                currentPage={volReaderState.currentPage}
                totalPages={volReaderState.totalPages}
                onPageChange={(nextPage) => {
                  setCurrentVolumePage(nextPage);
                  scrollToReaderColumn();
                }}
              />
            </section>

            {/* Struktur 4: Kotak Panduan Kontemplasi Anggota (memberGuide) di penutup */}
            <section
              aria-labelledby="codexMemberGuideHeading"
              className="rounded-2xl bg-[#FBF9F5] border border-[#D4AF37]/60 p-6 lg:p-8 flex items-start gap-4 shadow-xs"
            >
              <div className="p-2.5 rounded-xl bg-[#0B1942] border border-[#D4AF37]/40 shrink-0">
                <BookMarked className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div className="space-y-2">
                <h2
                  id="codexMemberGuideHeading"
                  className="font-serif text-sm font-bold uppercase tracking-[0.18em] text-[#0B1942]"
                >
                  Panduan Kontemplasi Anggota
                </h2>
                <p className="font-serif text-slate-700 text-sm lg:text-base leading-relaxed">
                  {activeVolume.memberGuide}
                </p>
              </div>
            </section>

            {/* Bottom Back Strip */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={handleBackToOrbitCodexCatalog}
                className="inline-flex items-center gap-2 text-xs lg:text-sm font-bold text-[#0B1942] hover:text-[#141888] transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Orbit Codex</span>
              </button>
              {activeVolumeIndex < codexVolumes.length - 1 && (
                <button
                  type="button"
                  onClick={() =>
                    handleOpenVolumeReader(codexVolumes[activeVolumeIndex + 1].id)
                  }
                  className="inline-flex items-center gap-2 text-xs lg:text-sm font-serif font-bold text-amber-800 hover:text-[#0B1942] transition cursor-pointer"
                >
                  <span>
                    Lanjut ke {codexVolumes[activeVolumeIndex + 1].code}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                </button>
              )}
            </div>
          </div>

          {/* Related Rak Blog Codex Editorial Cards (1-Col Mobile / 3-Col PC Desktop) */}
          {volumeBlogs.length > 0 && (
            <section className="pt-8 border-t border-slate-200/80 space-y-6">
              <div className="space-y-1">
                <p className="text-[11px] font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                  Anotasi Pendukung
                </p>
                <h2 className="font-serif text-2xl font-bold text-[#0B1942]">
                  Artikel &amp; Catatan Terkait {activeVolume.code}
                </h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
                {volumeBlogs.map((entry) => renderBlogEditorialCard(entry))}
              </div>
            </section>
          )}
        </article>

        <BetaReadingJourneyBar
          currentView="codex"
          currentStepIndex={2}
          currentStepTitle={`Orbit Codex · ${activeVolume.code}: ${activeVolume.title}`}
          fontScale={fontScale}
          onChangeFontScale={onChangeFontScale}
          relatedItems={codexVolumes.map((vol) => ({
            label: vol.code,
            active: vol.id === activeVolume.id,
            onClick: () => handleOpenVolumeReader(vol.id),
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

  // =========================================================================
  // FASE 1: KATALOG KARTU ORBIT CODEX (BLOG GAMBAR-KLIK-ARTIKEL)
  // Mobile: 1 Kolom penuh (grid-cols-1) | Desktop PC: 3 Kolom simetris (lg:grid-cols-3)
  // =========================================================================
  return (
    <main id="codexView" className="flex-1 pb-24">
      {/* Hero Header Orbit Codex */}
      <section className="relative pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-slate-200/80 bg-gradient-to-b from-[#FBF9F5] to-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
              <Orbit className="w-4 h-4 text-[#D4AF37]" />
              <span>THE BROTHERS INFLUENCE Orbit Codex</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-[#0B1942]">
                RAK BLOG CODEX &amp; ENAM MANUSKRIP KESADARAN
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
            <h1
              className="font-serif text-3xl lg:text-5xl font-bold text-[#0B1942] tracking-tight leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Orbit Codex:{' '}
              <span className="text-luxury-gradient">
                Pusat Kajian, Pengantar &amp; Enam Manuskrip Kesadaran
              </span>
            </h1>
            <div className="tbi-gold-hairline w-32" />
            <p className="text-slate-600 text-base lg:text-lg leading-relaxed max-w-prose">
              Jelajahi koleksi naskah editorial{' '}
              <strong className="text-[#0B1942] font-semibold">
                Codex 01 hingga Codex 06
              </strong>{' '}
              serta{' '}
              <strong className="text-[#0B1942] font-semibold">
                Rak Blog Codex
              </strong>
              . Klik setiap kartu naskah untuk membuka ruang baca penuh yang
              tenang, bersih, dan sakral.
            </p>
          </div>

          {/* 4 Bagian Halaman Depan (Mobile 1-col / Desktop 4-col) */}
          <div className="mt-9 pt-7 border-t border-slate-200/80">
            <p className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800 mb-3">
              Navigasi Bagian Orbit Codex
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 items-stretch">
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
                    <span className="font-serif text-sm font-bold text-[#0B1942] group-hover:text-[#141888] transition-colors">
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
        </div>
      </section>

      {/* GALERI VOLUME CODEX (Codex 01 - Codex 06): Mobile 1-Col / Desktop 3-Col */}
      <section
        id="katalog-volume-codex"
        className="py-16 lg:py-20 bg-white border-b border-slate-200/80 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="mb-10 space-y-2">
            <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
              <Layers className="w-4 h-4 text-[#D4AF37]" />
              <span>Enam Volume Manuskrip</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0B1942]">Codex 01 – Codex 06</span>
            </div>
            <h2 className="font-serif text-2xl lg:text-3xl font-bold text-[#0B1942] leading-tight">
              Katalog Volume Orbit Codex
            </h2>
            <p className="text-slate-600 text-sm lg:text-base max-w-prose">
              Pilih kartu volume Codex untuk membuka ruang baca naskah lengkap
              beserta pengantar, aksioma inti, bab kajian, dan panduan
              kontemplasi.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {codexVolumes.map((vol) => renderVolumeEditorialCard(vol))}
          </div>
        </div>
      </section>

      {/* BAGIAN 1 HALAMAN DEPAN: RAK BLOG CODEX (Mobile 1-Col / Desktop 3-Col) */}
      <section
        id="rak-blog-codex"
        className="py-16 lg:py-20 bg-[#FBF9F5] border-b border-slate-200/80 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                <ScrollText className="w-4 h-4 text-[#D4AF37]" />
                <span>Bagian 01</span>
                <span aria-hidden="true">·</span>
                <span>Rak Blog Codex</span>
              </div>
              <h2 className="font-serif text-2xl lg:text-3xl font-bold text-[#0B1942] leading-tight">
                Rak Blog Codex — Artikel &amp; Catatan Manuskrip
              </h2>
              <p className="text-slate-600 text-sm lg:text-base max-w-prose">
                Ruang publikasi esai, tafsir simbolis, dan catatan telaah atas
                keenam naskah Codex TBI.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kajian di Rak Blog Codex..."
                  aria-label="Cari kajian di Rak Blog Codex"
                  className="pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200/80 text-sm text-slate-800 focus:outline-none focus:border-[#0B1942] w-full"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] border border-[#D4AF37]/40 text-white text-xs lg:text-sm font-semibold transition cursor-pointer shadow-sm"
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
              className="mb-10 p-6 lg:p-8 rounded-2xl bg-white border border-[#141888]/25 shadow-lg space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-serif text-lg font-bold text-[#0B0F4C]">
                  Terbitkan Kajian Baru ke Rak Blog Codex
                </h3>
                <button
                  type="button"
                  aria-label="Tutup formulir anotasi"
                  onClick={() => setShowAddForm(false)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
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

          {/* Grid of Rak Blog Codex Editorial Cards (Mobile 1-Col / Desktop 3-Col) */}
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
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
              {filteredBlogs.map((entry) => renderBlogEditorialCard(entry))}
            </div>
          )}
        </div>
      </section>

      {/* BAGIAN 2 HALAMAN DEPAN: APA ITU CODEX */}
      <section
        id="apa-itu-codex"
        className="py-16 lg:py-20 bg-white border-b border-slate-200/80 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 p-6 lg:p-12 group">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                  <Compass className="w-4 h-4 text-[#D4AF37]" />
                  <span>Bagian 02</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0B1942]">Apa Itu Codex</span>
                </div>

                <h2 className="font-serif text-2xl lg:text-4xl font-bold text-[#0B1942] leading-tight text-balance">
                  {DEFAULT_APA_ITU_CODEX.title}
                </h2>

                <p className="text-sm lg:text-base font-semibold text-[#141888]">
                  {DEFAULT_APA_ITU_CODEX.subtitle}
                </p>

                <div className="tbi-gold-hairline w-28" />

                <p className="tbi-reading-prose tbi-editorial-dropcap text-slate-700 text-sm lg:text-base leading-relaxed">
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
                <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-md aspect-[4/3] bg-slate-100">
                  <ResilientImage
                    src={DEFAULT_APA_ITU_CODEX.image}
                    alt={DEFAULT_APA_ITU_CODEX.title}
                    fallbackLabel="Apa Itu Codex"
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
        className="py-16 lg:py-20 bg-[#FBF9F5] border-b border-slate-200/80 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 p-6 lg:p-12 group">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-md aspect-[4/3] bg-slate-100">
                  <ResilientImage
                    src={DEFAULT_PENGANTAR_CODEX.image}
                    alt={DEFAULT_PENGANTAR_CODEX.title}
                    fallbackLabel="Pengantar Codex"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/85 via-transparent to-transparent flex items-end p-6">
                    <div className="text-white">
                      <p className="text-xs font-serif uppercase tracking-[0.2em] text-[#D4AF37] mb-1">
                        Orientasi Kurikulum
                      </p>
                      <p className="font-serif text-base font-bold">
                        Gerbang Awal Menuju Enam Naskah Codex
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span>Bagian 03</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0B1942]">Pengantar Codex</span>
                </div>

                <h2 className="font-serif text-2xl lg:text-4xl font-bold text-[#0B1942] leading-tight text-balance">
                  {DEFAULT_PENGANTAR_CODEX.title}
                </h2>

                <p className="text-sm lg:text-base font-semibold text-[#141888]">
                  {DEFAULT_PENGANTAR_CODEX.subtitle}
                </p>

                <div className="tbi-gold-hairline w-28" />

                <p className="tbi-reading-prose tbi-editorial-dropcap text-slate-700 text-sm lg:text-base leading-relaxed">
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
        className="py-16 lg:py-20 bg-white border-b border-slate-200/80 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm p-6 lg:p-12 space-y-8 group">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                  <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                  <span>Bagian 04</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0B1942]">Memahami Codex</span>
                </div>

                <h2 className="font-serif text-2xl lg:text-4xl font-bold text-[#0B1942] leading-tight text-balance">
                  {DEFAULT_MEMAHAMI_CODEX.title}
                </h2>

                <p className="text-sm lg:text-base font-semibold text-[#141888]">
                  {DEFAULT_MEMAHAMI_CODEX.subtitle}
                </p>

                <div className="tbi-gold-hairline w-28" />

                <p className="tbi-reading-prose tbi-editorial-dropcap text-slate-700 text-sm lg:text-base leading-relaxed">
                  {DEFAULT_MEMAHAMI_CODEX.description}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-slate-200/80 aspect-[16/10] bg-slate-100 shadow-sm">
                  <ResilientImage
                    src={DEFAULT_MEMAHAMI_CODEX.image}
                    alt={DEFAULT_MEMAHAMI_CODEX.title}
                    fallbackLabel="Memahami Codex"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 pt-6 border-t border-slate-200/80 items-stretch">
              {DEFAULT_MEMAHAMI_CODEX.steps.map((s, idx) => (
                <div
                  key={idx}
                  className="h-full p-5 rounded-2xl bg-[#FBF9F5] border border-slate-200/80 hover:border-[#D4AF37]/60 transition flex flex-col justify-between space-y-2"
                >
                  <p className="font-serif text-xs font-bold uppercase tracking-[0.16em] text-[#0B1942]">
                    {s.step}
                  </p>
                  <p className="text-xs lg:text-sm text-slate-600 leading-relaxed flex-1">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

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
            onClick: () => handleOpenVolumeReader(vol.id),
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
