import React, { useState, useEffect } from 'react';
import {
  Library,
  BookPlus,
  Sliders,
  ShieldCheck,
  Search,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import {
  PillarKey,
  SectionDataMap,
  OnlineBlog,
  LibraryBook,
  ActionModalKey,
  MainViewMode,
  filterBlogsByProgram,
  paginateProgramBlogs,
  getOnlineBlogExcerpt,
  getOnlineBlogArticleContent,
  filterLibraryBooks,
  getFormattingInlineStyle,
  getSectionPagesList,
} from '../utils/sanctumLogic';
import { ResilientImage } from './ResilientImage';
import { BetaReadingJourneyBar } from './BetaReadingJourneyBar';
import { SanctumPaginationBar } from './SanctumPaginationBar';

interface PublicSanctumViewProps {
  sectionData: SectionDataMap;
  onlineBlogs: OnlineBlog[];
  libraryBooks: LibraryBook[];
  activeReadingBlogId: number | null;
  onQuickEditSection: (key: PillarKey) => void;
  onOpenBlogPublisher: () => void;
  onReadBlog: (blogId: number) => void;
  onCloseReadingBlog: () => void;
  onToggleReadBlog: (blogId: number, forceRead?: boolean) => void;
  onMarkAllBlogsRead: () => void;
  onAppendNextPage: (blogId: number) => void;
  onRemoveNextPage: (blogId: number) => void;
  onEditBlog: (blogId: number) => void;
  onDeleteBlog: (blogId: number) => void;
  onOpenActionModal: (action: ActionModalKey) => void;
  onSwitchToAdmin: () => void;
  onNavigatePublicTarget?: (view: MainViewMode, subTarget?: string) => void;
  fontScale?: number;
  onChangeFontScale?: (scale: number) => void;
}

export const PublicSanctumView: React.FC<PublicSanctumViewProps> = ({
  sectionData,
  onlineBlogs,
  libraryBooks,
  activeReadingBlogId,
  onReadBlog,
  onCloseReadingBlog,
  onToggleReadBlog,
  onMarkAllBlogsRead,
  onOpenActionModal,
  onSwitchToAdmin,
  onNavigatePublicTarget,
  fontScale,
  onChangeFontScale,
}) => {
  // Search & pagination (6 articles per blog page: 2 symmetrical 3-column rows on desktop)
  const [onlineSearch, setOnlineSearch] = useState('');
  const [onlineBlogPage, setOnlineBlogPage] = useState(0);

  const [kesadaranSearch, setKesadaranSearch] = useState('');
  const [kesadaranBlogPage, setKesadaranBlogPage] = useState(0);

  // Active page inside full article reading view
  const [articlePage, setArticlePage] = useState(1);

  // Per-pillar active page (1..N) for Beranda sections
  const [pillarPageMap, setPillarPageMap] = useState<Record<PillarKey, number>>(
    {
      profil: 1,
      online: 1,
      kesadaran: 1,
      visimisi: 1,
    }
  );

  const [bookSearch, setBookSearch] = useState('');
  const [selectedBookCategory, setSelectedBookCategory] = useState('Semua');

  useEffect(() => {
    setArticlePage(1);
  }, [activeReadingBlogId]);

  const activeArticle =
    activeReadingBlogId !== null
      ? onlineBlogs.find((b) => b.id === activeReadingBlogId) || null
      : null;

  const programOnlineBlogs = filterBlogsByProgram(
    onlineBlogs,
    'online',
    onlineSearch
  );
  const paginatedOnline = paginateProgramBlogs(
    programOnlineBlogs,
    onlineBlogPage,
    6
  );

  const programKesadaranBlogs = filterBlogsByProgram(
    onlineBlogs,
    'kesadaran',
    kesadaranSearch
  );
  const paginatedKesadaran = paginateProgramBlogs(
    programKesadaranBlogs,
    kesadaranBlogPage,
    6
  );

  const readCount = onlineBlogs.filter((b) => b.readByMember).length;
  const totalBlogsCount = onlineBlogs.length;
  const readProgressPercent =
    totalBlogsCount > 0 ? Math.round((readCount / totalBlogsCount) * 100) : 100;

  const categories = [
    'Semua',
    ...Array.from(new Set(libraryBooks.map((b) => b.category))),
  ];
  const filteredBooks = filterLibraryBooks(
    libraryBooks,
    selectedBookCategory,
    bookSearch
  );

  const handleOpenArticle = (blogId: number) => {
    setArticlePage(1);
    onReadBlog(blogId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToBeranda = () => {
    onCloseReadingBlog();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getPillarPageState = (key: PillarKey) => {
    const pages = getSectionPagesList(sectionData[key]);
    const total = Math.max(1, pages.length);
    const current = Math.min(Math.max(1, pillarPageMap[key] ?? 1), total);
    return {
      current,
      total,
      text: pages[current - 1] ?? sectionData[key].desc,
    };
  };

  const setPillarPage = (key: PillarKey, page: number) => {
    setPillarPageMap((prev) => ({
      ...prev,
      [key]: page,
    }));
  };

  // =========================================================================
  // FASE 2: RUANG BACA ARTIKEL PENUH (KLIK KARTU -> ARTIKEL EDITORIAL)
  // =========================================================================
  if (activeArticle) {
    const articleState = getOnlineBlogArticleContent(
      activeArticle,
      articlePage
    );
    const fmt = activeArticle.formatting;
    const rawFmtStyle = getFormattingInlineStyle(fmt);
    const articleBodyStyle: React.CSSProperties = {
      ...rawFmtStyle,
      fontFamily:
        !fmt || fmt.stylePreset === 'Normal'
          ? undefined
          : rawFmtStyle.fontFamily,
      lineHeight:
        fmt?.stylePreset === 'No Spacing' ? rawFmtStyle.lineHeight : undefined,
    };
    const useDropCap =
      articleState.currentPage === 1 &&
      (!fmt || fmt.align === 'left' || fmt.align === 'justify');

    return (
      <main id="publicArticleReader" className="flex-grow">
        <article className="py-10 lg:py-16 max-w-5xl mx-auto px-4 lg:px-8 space-y-10">
          {/* Top Navigation Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
            <button
              type="button"
              onClick={handleBackToBeranda}
              className="inline-flex items-center gap-2 self-start px-4 py-2.5 rounded-xl bg-white hover:bg-[#0B1942] text-[#0B1942] hover:text-white border border-slate-200 hover:border-[#0B1942] text-xs lg:text-sm font-bold transition shadow-2xs cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
              <span>Kembali ke Beranda</span>
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleReadBlog(activeArticle.id)}
                className={`min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  activeArticle.readByMember
                    ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                    : 'bg-[#FBF9F5] border border-slate-300 text-[#0B1942] hover:border-[#0B1942]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  {activeArticle.readByMember
                    ? 'Telah Dibaca'
                    : 'Tandai Telah Dibaca'}
                </span>
              </button>
            </div>
          </div>

          {/* Editorial Masthead: Badge, Large Serif Title, Author, Cover Image */}
          <header className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-serif font-bold uppercase tracking-widest">
                {articleState.programLabel}
              </span>
              <span className="text-xs font-mono text-slate-500">
                {articleState.documentCode}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-xs font-serif font-bold text-[#0B1942] tabular-nums">
                Halaman {articleState.currentPage} dari {articleState.totalPages}
              </span>
            </div>

            <h1
              className="font-serif text-3xl lg:text-5xl font-bold text-[#0B1942] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              {activeArticle.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span>
                Oleh{' '}
                <strong className="font-semibold text-[#0B1942]">
                  {activeArticle.author}
                </strong>
              </span>
              <span aria-hidden="true" className="text-[#D4AF37]">
                ·
              </span>
              <span>{activeArticle.date}</span>
            </div>

            <div className="tbi-gold-hairline w-32" />

            <figure className="pt-2">
              <div className="relative aspect-[16/9] max-h-[480px] w-full rounded-2xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-100">
                <ResilientImage
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  fallbackLabel={articleState.programLabel}
                  className="w-full h-full object-cover"
                />
              </div>
            </figure>
          </header>

          {/* Editorial Reading Column */}
          <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 lg:p-12 space-y-8">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200/70">
              <span className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                Halaman {String(articleState.currentPage).padStart(2, '0')} ·{' '}
                {articleState.programLabel}
              </span>
              <span className="text-xs text-slate-500 font-serif tabular-nums">
                {articleState.currentPage} / {articleState.totalPages}
              </span>
            </div>

            <div
              style={articleBodyStyle}
              className="font-serif text-slate-800 text-base lg:text-[18px] leading-relaxed space-y-6 whitespace-pre-line"
            >
              {articleState.paragraphs.map((paragraph, pIdx) => (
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

            {/* Multi-Page Navigation (connected directly to + Tambah Halaman Selanjutnya) */}
            <SanctumPaginationBar
              currentPage={articleState.currentPage}
              totalPages={articleState.totalPages}
              onPageChange={(nextPage) => {
                setArticlePage(nextPage);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Article Footer Actions */}
            <div className="pt-6 border-t border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleBackToBeranda}
                className="inline-flex items-center gap-2 text-xs lg:text-sm font-bold text-[#0B1942] hover:text-[#141888] transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Beranda</span>
              </button>

              <div className="flex flex-wrap items-center gap-3">
                {!activeArticle.readByMember && (
                  <button
                    type="button"
                    onClick={() => onToggleReadBlog(activeArticle.id, true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Tandai Selesai Dibaca</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onSwitchToAdmin}
                  className="text-xs font-bold text-amber-800 hover:text-[#0B1942] underline-offset-2 hover:underline transition cursor-pointer"
                >
                  Kelola di Dasbor Pendiri →
                </button>
              </div>
            </div>
          </div>
        </article>

        <BetaReadingJourneyBar
          currentView="public"
          currentStepIndex={1}
          currentStepTitle={activeArticle.title}
          fontScale={fontScale}
          onChangeFontScale={onChangeFontScale}
          relatedItems={[
            {
              label: '← Kembali ke Beranda',
              onClick: handleBackToBeranda,
            },
          ]}
          nextTarget={
            onNavigatePublicTarget
              ? {
                  label: 'Lanjut: Orbit Codex (Tahap 2)',
                  onClick: () =>
                    onNavigatePublicTarget('codex', 'apa-itu-codex'),
                }
              : undefined
          }
        />
      </main>
    );
  }

  // =========================================================================
  // FASE 1: KATALOG KARTU BERANDA (BLOG GAMBAR-KLIK-ARTIKEL)
  // =========================================================================
  const renderEditorialArticleCard = (
    item: OnlineBlog,
    programLabel: string
  ) => {
    const articleMeta = getOnlineBlogArticleContent(item, 1);
    const excerpt = getOnlineBlogExcerpt(item);

    return (
      <article
        key={item.id}
        id={`blog-bacaan-card-${item.id}`}
        className="relative h-full bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/70 transition-all duration-300 overflow-hidden flex flex-col group scroll-mt-28"
      >
        {/* Cover Image (aspect-[16/10], rounded-t-2xl, hover zoom) */}
        <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden rounded-t-2xl border-b border-slate-100">
          <ResilientImage
            src={item.image}
            alt={item.title}
            fallbackLabel={programLabel}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/45 via-transparent to-transparent" />
        </div>

        {/* Card Content Body */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            {/* Program Category Badge (gold/navy, uppercase tracking-widest) */}
            <div className="flex items-center justify-between gap-2">
              <span className="inline-block px-2.5 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-serif font-bold uppercase tracking-widest">
                {programLabel}
              </span>
              <span className="text-[11px] font-serif text-slate-500 tabular-nums flex items-center gap-1">
                {item.readByMember && (
                  <CheckCircle2
                    aria-label="Telah dibaca"
                    className="w-3.5 h-3.5 text-emerald-700 shrink-0"
                  />
                )}
                <span>{articleMeta.totalPages} Hal</span>
              </span>
            </div>

            {/* Article Title (classic serif, line-clamp-2, stretched click target covering whole card) */}
            <h3 className="font-serif font-bold text-lg lg:text-xl text-[#0B1942] group-hover:text-[#141888] transition-colors leading-snug line-clamp-2">
              <button
                type="button"
                onClick={() => handleOpenArticle(item.id)}
                className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0 after:z-0 cursor-pointer"
              >
                {item.title}
              </button>
            </h3>

            {/* Short 2-line Excerpt from opening paragraph */}
            <p className="tbi-reading-prose text-slate-600 text-sm leading-relaxed line-clamp-2">
              {excerpt}
            </p>
          </div>

          {/* Author & Baca Artikel -> CTA */}
          <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-slate-700 truncate">
              {item.author}
            </span>
            <span className="text-xs font-serif font-bold text-[#0B1942] group-hover:text-[#D4AF37] inline-flex items-center gap-1 shrink-0 transition-colors">
              <span>Baca Artikel</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </article>
    );
  };

  return (
    <main id="publicView" className="flex-grow">
      {/* HERO SECTION: BERANDA UTAMA */}
      <section
        id="beranda-utama"
        className="relative pt-14 pb-20 lg:py-24 overflow-hidden border-b border-slate-200/80 scroll-mt-24"
      >
        {/* Esoteric Sacred Geometry SVG Watermark */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.06]"
        >
          <svg
            className="w-[700px] h-[700px] sacred-spin text-[#141888]"
            viewBox="0 0 200 200"
            fill="none"
          >
            <circle
              cx="100"
              cy="100"
              r="92"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeDasharray="3 3"
            />
            <circle cx="100" cy="100" r="72" stroke="#5B21B6" strokeWidth="0.6" />
            <polygon
              points="100,10 178,145 22,145"
              stroke="currentColor"
              strokeWidth="0.6"
            />
            <polygon
              points="100,190 178,55 22,55"
              stroke="#C59B27"
              strokeWidth="0.6"
            />
            <rect
              x="50"
              y="50"
              width="100"
              height="100"
              stroke="currentColor"
              strokeWidth="0.5"
              transform="rotate(45 100 100)"
            />
            <circle cx="100" cy="100" r="28" stroke="#5B21B6" strokeWidth="0.9" />
          </svg>
        </div>

        <div className="max-w-5xl mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <p className="text-[11px] font-serif font-bold uppercase tracking-[0.24em] text-amber-800">
              Sanctum Literasi &amp; Kesadaran · The Brothers Influence (TBI)
            </p>

            <h1
              className="font-serif text-3xl lg:text-6xl font-bold tracking-tight leading-[1.12] text-[#0B1942]"
              style={{ textWrap: 'balance' }}
            >
              Kemewahan Literasi &amp;{' '}
              <span className="text-luxury-gradient">Kedalaman Esoteris</span>
            </h1>

            <div className="w-28 mx-auto tbi-gold-hairline-center" />

            <p className="tbi-reading-prose text-slate-600 text-base lg:text-lg leading-relaxed max-w-prose mx-auto font-normal">
              Halaman{' '}
              <strong className="text-[#0B1942] font-semibold">Beranda</strong>{' '}
              menyajikan 4 pilar utama dalam tata letak editorial modern:{' '}
              <strong className="text-[#0B1942] font-semibold">
                Profil Perpustakaan
              </strong>
              ,{' '}
              <strong className="text-[#0B1942] font-semibold">
                Program Online
              </strong>
              ,{' '}
              <strong className="text-[#5B21B6] font-semibold">
                Program Kesadaran
              </strong>
              , serta{' '}
              <strong className="text-amber-800 font-semibold">
                Visi dan Misi
              </strong>
              . Klik setiap kartu artikel untuk membacanya dalam ruang baca penuh
              yang tenang dan berwibawa.
            </p>
          </div>
        </div>
      </section>

      {/* CORE SECTIONS OF BERANDA (Mobile 1-Col / PC Desktop Multi-Col) */}
      <div className="py-14 lg:py-24 max-w-6xl mx-auto px-4 lg:px-8 space-y-20 lg:space-y-24">
        {/* 1. PROFIL PERPUSTAKAAN = GAMBAR, JUDUL, DESKRIPSI */}
        <section id="profil-perpustakaan" className="scroll-mt-28">
          <div className="luxury-card rounded-2xl overflow-hidden p-6 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 relative group flex">
                <div className="relative rounded-xl overflow-hidden border border-slate-200/80 aspect-[16/10] lg:aspect-auto min-h-[240px] lg:min-h-[340px] lg:h-full w-full bg-slate-100">
                  <ResilientImage
                    src={sectionData.profil.image}
                    alt="Profil Perpustakaan The Brothers Influence"
                    fallbackLabel="Profil Perpustakaan TBI"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/85 via-[#0B1942]/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="font-serif tracking-[0.18em] uppercase text-amber-200 font-semibold">
                      01 · Profil Perpustakaan
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
                <p className="text-[11px] font-serif font-bold uppercase tracking-[0.22em] text-amber-800">
                  01 / Profil Perpustakaan
                </p>
                <h2
                  id="title-profil"
                  className="font-serif text-2xl lg:text-4xl font-bold text-[#0B1942] leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  {sectionData.profil.title}
                </h2>
                <div className="tbi-gold-hairline w-32" />
                {(() => {
                  const pState = getPillarPageState('profil');
                  const fmt = sectionData.profil.formatting;
                  const useDropCap =
                    pState.current === 1 &&
                    (!fmt || fmt.align === 'left' || fmt.align === 'justify');
                  return (
                    <div className="space-y-4">
                      <p
                        id="desc-profil"
                        style={getFormattingInlineStyle(fmt)}
                        className={`tbi-reading-prose text-slate-600 text-base lg:text-[17px] leading-relaxed max-w-prose whitespace-pre-line ${
                          useDropCap ? 'tbi-editorial-dropcap' : ''
                        }`}
                      >
                        {pState.text}
                      </p>
                      <SanctumPaginationBar
                        currentPage={pState.current}
                        totalPages={pState.total}
                        onPageChange={(page) => setPillarPage('profil', page)}
                        compact
                      />
                    </div>
                  );
                })()}

                <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600">
                  <span className="text-[#0B1942] font-semibold">
                    Kurasi Literatur Lintas Zaman
                  </span>
                  <span aria-hidden="true" className="text-[#D4AF37]">
                    ·
                  </span>
                  <span className="text-[#5B21B6] font-semibold">
                    Ruang Hening &amp; Dialektika
                  </span>
                  <span aria-hidden="true" className="text-[#D4AF37]">
                    ·
                  </span>
                  <span>Arsip Klasik &amp; Kontemporer</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PANEL PROGRES BACAAN ANGGOTA (UNTUK PROGRAM ONLINE & PROGRAM KESADARAN) */}
        <div className="p-6 lg:p-8 rounded-2xl bg-[#0B1942] border border-[#D4AF37]/40 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 shadow-md">
          <div className="space-y-2 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-serif font-bold uppercase tracking-[0.2em] text-amber-200">
              <BookOpen className="w-4 h-4 text-[#D4AF37]" />
              <span>
                Status Bacaan Artikel Anggota (Program Online &amp; Program
                Kesadaran)
              </span>
              <span aria-hidden="true" className="text-[#D4AF37]">
                ·
              </span>
              <span className="tabular-nums">
                {readCount} dari {totalBlogsCount} Artikel ({readProgressPercent}
                %)
              </span>
            </div>
            <p className="text-xs lg:text-sm text-slate-200 leading-relaxed max-w-3xl">
              Pilih kartu artikel kajian di bawah untuk membuka ruang baca penuh
              beserta navigasi multi-halaman. Seluruh materi dikelola secara
              pribadi di dalam{' '}
              <strong className="text-amber-200">Dasbor Pendiri</strong>.
            </p>
          </div>

          <button
            type="button"
            onClick={onMarkAllBlogsRead}
            className="px-4 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-amber-300 text-[#0B1942] font-bold text-xs transition shrink-0 cursor-pointer shadow-xs"
          >
            Tandai Seluruh Artikel Telah Dibaca
          </button>
        </div>

        {/* 2. PROGRAM ONLINE = PILAR + GALERI KARTU ARTIKEL EDITORIAL */}
        <section id="program-online" className="scroll-mt-28">
          <div className="rounded-2xl bg-[#FBF9F5] border border-slate-200/80 p-6 lg:p-12 space-y-10">
            {/* Header Pilar Program Online */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-5 relative group flex">
                  <div className="relative rounded-xl overflow-hidden border border-slate-200/80 aspect-[16/10] lg:aspect-auto min-h-[230px] w-full bg-slate-100">
                    <ResilientImage
                      src={sectionData.online.image}
                      alt={sectionData.online.title}
                      fallbackLabel="Program Online TBI"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/85 via-[#0B1942]/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                      <span className="font-serif uppercase tracking-[0.18em] text-amber-200 font-semibold">
                        02 · Program Online
                      </span>
                      <span className="font-mono text-[11px] text-slate-200 tabular-nums">
                        {programOnlineBlogs.length} Artikel
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
                  <p className="text-[11px] font-serif font-bold uppercase tracking-[0.22em] text-amber-800">
                    02 / Program Online
                  </p>
                  <h2
                    id="title-online"
                    className="font-serif text-2xl lg:text-4xl font-bold text-[#0B1942] leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    {sectionData.online.title}
                  </h2>
                  <div className="tbi-gold-hairline w-28" />
                  {(() => {
                    const pState = getPillarPageState('online');
                    const fmt = sectionData.online.formatting;
                    const useDropCap =
                      pState.current === 1 &&
                      (!fmt || fmt.align === 'left' || fmt.align === 'justify');
                    return (
                      <div className="space-y-4">
                        <p
                          id="desc-online"
                          style={getFormattingInlineStyle(fmt)}
                          className={`tbi-reading-prose text-slate-600 text-sm lg:text-base leading-relaxed max-w-prose whitespace-pre-line ${
                            useDropCap ? 'tbi-editorial-dropcap' : ''
                          }`}
                        >
                          {pState.text}
                        </p>
                        <SanctumPaginationBar
                          currentPage={pState.current}
                          totalPages={pState.total}
                          onPageChange={(page) => setPillarPage('online', page)}
                          compact
                        />
                      </div>
                    );
                  })()}
                  <div className="pt-3 border-t border-slate-200/70 flex items-center justify-end">
                    <div className="relative w-full lg:w-64">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="search"
                        aria-label="Cari artikel Program Online"
                        value={onlineSearch}
                        onChange={(e) => {
                          setOnlineSearch(e.target.value);
                          setOnlineBlogPage(0);
                        }}
                        placeholder="Cari artikel Program Online..."
                        className="pl-9 pr-4 py-2 rounded-xl bg-[#FBF9F5] border border-slate-200 text-xs lg:text-sm text-slate-800 focus:outline-none focus:border-[#0B1942] w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid Kartu Artikel Editorial: 1 Kolom Mobile, 3 Kolom Simetris PC/Desktop */}
            <div
              id="programOnlineBlogsGrid"
              className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch"
            >
              {paginatedOnline.items.map((item) =>
                renderEditorialArticleCard(item, 'Program Online')
              )}
            </div>

            {/* Paginasi Daftar Artikel Program Online (bila > 1 halaman) */}
            {paginatedOnline.totalPages > 1 && (
              <div className="pt-5 border-t border-slate-200/80 space-y-3">
                <div className="w-full h-1 rounded-full bg-slate-200/80 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0B1942] via-[#141888] to-[#D4AF37] transition-all duration-300"
                    style={{
                      width: `${Math.round(
                        ((paginatedOnline.currentPage + 1) /
                          Math.max(1, paginatedOnline.totalPages)) *
                          100
                      )}%`,
                    }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-serif font-bold text-[#0B1942] tabular-nums">
                    Halaman {paginatedOnline.currentPage + 1} dari{' '}
                    {Math.max(1, paginatedOnline.totalPages)}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={paginatedOnline.currentPage <= 0}
                      onClick={() =>
                        setOnlineBlogPage((p) => Math.max(0, p - 1))
                      }
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1 border transition ${
                        paginatedOnline.currentPage <= 0
                          ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-white border-slate-200 text-[#0B1942] hover:border-[#0B1942] cursor-pointer'
                      }`}
                    >
                      <ChevronLeft className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Halaman Sebelumnya</span>
                    </button>
                    <button
                      type="button"
                      disabled={
                        paginatedOnline.currentPage >=
                        paginatedOnline.totalPages - 1
                      }
                      onClick={() =>
                        setOnlineBlogPage((p) =>
                          Math.min(paginatedOnline.totalPages - 1, p + 1)
                        )
                      }
                      className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 transition ${
                        paginatedOnline.currentPage >=
                        paginatedOnline.totalPages - 1
                          ? 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-[#0B1942] text-white border border-[#D4AF37]/40 hover:bg-[#141888] cursor-pointer'
                      }`}
                    >
                      <span>Halaman Berikutnya</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 3. PROGRAM KESADARAN = PILAR + GALERI KARTU ARTIKEL EDITORIAL */}
        <section id="program-kesadaran" className="scroll-mt-28">
          <div className="rounded-2xl bg-[#FBF9F5] border border-slate-200/80 p-6 lg:p-12 space-y-10">
            {/* Header Pilar Program Kesadaran */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-5 relative group flex">
                  <div className="relative rounded-xl overflow-hidden border border-slate-200/80 aspect-[16/10] lg:aspect-auto min-h-[230px] w-full bg-slate-100">
                    <ResilientImage
                      src={sectionData.kesadaran.image}
                      alt={sectionData.kesadaran.title}
                      fallbackLabel="Program Kesadaran TBI"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/85 via-[#0B1942]/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                      <span className="font-serif uppercase tracking-[0.18em] text-amber-200 font-semibold">
                        03 · Program Kesadaran
                      </span>
                      <span className="font-mono text-[11px] text-slate-200 tabular-nums">
                        {programKesadaranBlogs.length} Artikel
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
                  <p className="text-[11px] font-serif font-bold uppercase tracking-[0.22em] text-amber-800">
                    03 / Program Kesadaran
                  </p>
                  <h2
                    id="title-kesadaran"
                    className="font-serif text-2xl lg:text-4xl font-bold text-[#0B1942] leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    {sectionData.kesadaran.title}
                  </h2>
                  <div className="tbi-gold-hairline w-28" />
                  {(() => {
                    const pState = getPillarPageState('kesadaran');
                    const fmt = sectionData.kesadaran.formatting;
                    const useDropCap =
                      pState.current === 1 &&
                      (!fmt || fmt.align === 'left' || fmt.align === 'justify');
                    return (
                      <div className="space-y-4">
                        <p
                          id="desc-kesadaran"
                          style={getFormattingInlineStyle(fmt)}
                          className={`tbi-reading-prose text-slate-600 text-sm lg:text-base leading-relaxed max-w-prose whitespace-pre-line ${
                            useDropCap ? 'tbi-editorial-dropcap' : ''
                          }`}
                        >
                          {pState.text}
                        </p>
                        <SanctumPaginationBar
                          currentPage={pState.current}
                          totalPages={pState.total}
                          onPageChange={(page) =>
                            setPillarPage('kesadaran', page)
                          }
                          compact
                        />
                      </div>
                    );
                  })()}
                  <div className="pt-3 border-t border-slate-200/70 flex items-center justify-end">
                    <div className="relative w-full lg:w-64">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="search"
                        aria-label="Cari artikel Program Kesadaran"
                        value={kesadaranSearch}
                        onChange={(e) => {
                          setKesadaranSearch(e.target.value);
                          setKesadaranBlogPage(0);
                        }}
                        placeholder="Cari artikel Program Kesadaran..."
                        className="pl-9 pr-4 py-2 rounded-xl bg-[#FBF9F5] border border-slate-200 text-xs lg:text-sm text-slate-800 focus:outline-none focus:border-[#0B1942] w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid Kartu Artikel Editorial: 1 Kolom Mobile, 3 Kolom Simetris PC/Desktop */}
            <div
              id="programKesadaranBlogsGrid"
              className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch"
            >
              {paginatedKesadaran.items.map((item) =>
                renderEditorialArticleCard(item, 'Program Kesadaran')
              )}
            </div>

            {/* Paginasi Daftar Artikel Program Kesadaran (bila > 1 halaman) */}
            {paginatedKesadaran.totalPages > 1 && (
              <div className="pt-5 border-t border-slate-200/80 space-y-3">
                <div className="w-full h-1 rounded-full bg-slate-200/80 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0B1942] via-[#141888] to-[#D4AF37] transition-all duration-300"
                    style={{
                      width: `${Math.round(
                        ((paginatedKesadaran.currentPage + 1) /
                          Math.max(1, paginatedKesadaran.totalPages)) *
                          100
                      )}%`,
                    }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-serif font-bold text-[#0B1942] tabular-nums">
                    Halaman {paginatedKesadaran.currentPage + 1} dari{' '}
                    {Math.max(1, paginatedKesadaran.totalPages)}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={paginatedKesadaran.currentPage <= 0}
                      onClick={() =>
                        setKesadaranBlogPage((p) => Math.max(0, p - 1))
                      }
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1 border transition ${
                        paginatedKesadaran.currentPage <= 0
                          ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-white border-slate-200 text-[#0B1942] hover:border-[#0B1942] cursor-pointer'
                      }`}
                    >
                      <ChevronLeft className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Halaman Sebelumnya</span>
                    </button>
                    <button
                      type="button"
                      disabled={
                        paginatedKesadaran.currentPage >=
                        paginatedKesadaran.totalPages - 1
                      }
                      onClick={() =>
                        setKesadaranBlogPage((p) =>
                          Math.min(paginatedKesadaran.totalPages - 1, p + 1)
                        )
                      }
                      className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 transition ${
                        paginatedKesadaran.currentPage >=
                        paginatedKesadaran.totalPages - 1
                          ? 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-[#0B1942] text-white border border-[#D4AF37]/40 hover:bg-[#141888] cursor-pointer'
                      }`}
                    >
                      <span>Halaman Berikutnya</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 4. VISI DAN MISI = GAMBAR, JUDUL, DESKRIPSI */}
        <section id="visi-misi" className="scroll-mt-28">
          <div className="luxury-card rounded-2xl overflow-hidden p-6 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center space-y-5 order-2 lg:order-1">
                <p className="text-[11px] font-serif font-bold uppercase tracking-[0.22em] text-amber-800">
                  04 / Visi dan Misi
                </p>
                <h2
                  id="title-visimisi"
                  className="font-serif text-2xl lg:text-4xl font-bold text-[#0B1942] leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  {sectionData.visimisi.title}
                </h2>
                <div className="tbi-gold-hairline w-32" />
                {(() => {
                  const pState = getPillarPageState('visimisi');
                  const fmt = sectionData.visimisi.formatting;
                  const useDropCap =
                    pState.current === 1 &&
                    (!fmt || fmt.align === 'left' || fmt.align === 'justify');
                  return (
                    <div className="space-y-4">
                      <p
                        id="desc-visimisi"
                        style={getFormattingInlineStyle(fmt)}
                        className={`tbi-reading-prose text-slate-600 text-base lg:text-[17px] leading-relaxed max-w-prose whitespace-pre-line ${
                          useDropCap ? 'tbi-editorial-dropcap' : ''
                        }`}
                      >
                        {pState.text}
                      </p>
                      <SanctumPaginationBar
                        currentPage={pState.current}
                        totalPages={pState.total}
                        onPageChange={(page) => setPillarPage('visimisi', page)}
                        compact
                      />
                    </div>
                  );
                })()}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-slate-200/80">
                  <div>
                    <p className="text-xs font-serif font-bold text-[#0B1942] uppercase tracking-wider">
                      Visi Mulia TBI
                    </p>
                    <p className="text-xs lg:text-sm text-slate-600 mt-1 leading-relaxed">
                      Menyatukan ketajaman intelektual dan kedalaman kesadaran
                      batin.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-serif font-bold text-amber-800 uppercase tracking-wider">
                      Misi Berkelanjutan
                    </p>
                    <p className="text-xs lg:text-sm text-slate-600 mt-1 leading-relaxed">
                      Kurasi literatur lintas zaman &amp; akses publikasi yang
                      terbuka.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 relative group order-1 lg:order-2 flex">
                <div className="relative rounded-xl overflow-hidden border border-slate-200/80 aspect-[16/10] lg:aspect-auto lg:h-full w-full bg-slate-100">
                  <ResilientImage
                    src={sectionData.visimisi.image}
                    alt="Visi dan Misi The Brothers Influence"
                    fallbackLabel="Visi dan Misi TBI"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/85 via-[#0B1942]/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="font-serif tracking-[0.18em] uppercase text-amber-200 font-semibold">
                      04 · Visi dan Misi
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. KATALOG LITERATUR PILIHAN */}
        <section id="katalog-literatur" className="scroll-mt-28">
          <div className="luxury-card rounded-2xl p-6 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-slate-200/80">
              <div>
                <p className="text-[11px] font-serif font-bold uppercase tracking-[0.22em] text-amber-800 mb-2">
                  Khazanah Pustaka TBI · {libraryBooks.length} Koleksi Tercatat
                </p>
                <h2 className="font-serif text-2xl lg:text-4xl font-bold text-[#0B1942]">
                  Katalog Literatur &amp; Manuskrip Pilihan
                </h2>
                <p className="text-slate-600 text-sm lg:text-base mt-2 max-w-prose leading-relaxed">
                  Koleksi buku pilihan yang dikurasi bersama oleh dewan pendiri
                  dan kontributor pembaca.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenActionModal('tambah-buku')}
                className="px-4 py-2.5 rounded-xl bg-[#0B1942] hover:bg-[#141888] text-white border border-[#D4AF37]/40 font-bold text-xs lg:text-sm transition flex items-center gap-2 shrink-0 whitespace-nowrap cursor-pointer shadow-xs"
              >
                <BookPlus className="w-4 h-4 text-[#D4AF37]" />
                <span>Tambahkan Buku Baru</span>
              </button>
            </div>

            {/* Interactive Category Filter & Search */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
              <div
                role="tablist"
                aria-label="Filter kategori buku"
                className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FBF9F5] border border-slate-200/80 rounded-xl"
              >
                {categories.map((cat) => (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={selectedBookCategory === cat}
                    type="button"
                    onClick={() => setSelectedBookCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedBookCategory === cat
                        ? 'bg-[#0B1942] text-amber-200 shadow-xs'
                        : 'text-slate-600 hover:text-[#0B1942]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  aria-label="Cari judul atau penulis buku"
                  value={bookSearch}
                  onChange={(e) => setBookSearch(e.target.value)}
                  placeholder="Cari judul atau penulis..."
                  className="pl-9 pr-4 py-2 rounded-xl bg-[#FBF9F5] border border-slate-200 text-xs lg:text-sm text-slate-800 focus:outline-none focus:border-[#0B1942] w-full"
                />
              </div>
            </div>

            <div
              id="booksCatalogGrid"
              className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch"
            >
              {filteredBooks.map((book) => (
                <article
                  key={book.id}
                  className="h-full p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <span className="px-2.5 py-1 rounded bg-[#FBF9F5] border border-[#D4AF37]/40 text-amber-800 text-[10px] font-serif font-bold uppercase tracking-wider truncate max-w-[60%]">
                        {book.category}
                      </span>
                      <span className="px-2.5 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-mono font-semibold whitespace-nowrap shrink-0 tabular-nums">
                        {book.accession}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif font-bold text-lg text-[#0B1942] leading-snug line-clamp-2">
                        {book.title}
                      </h3>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                        <span className="truncate">
                          Penulis:{' '}
                          <strong className="text-slate-900">{book.author}</strong>
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 shrink-0 tabular-nums">
                          {book.year}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs">
                    <span className="text-emerald-700 font-semibold flex items-center gap-1.5">
                      <Library className="w-3.5 h-3.5" /> Tersedia di Sanctum
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenActionModal('sarankan-edit')}
                      className="text-[#0B1942] hover:text-amber-800 hover:underline font-bold cursor-pointer transition"
                    >
                      Sarankan Edit
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* CALL TO ACTION FOR PRIVATE FOUNDER DASHBOARD MANAGEMENT */}
      <section className="pb-16 max-w-5xl mx-auto px-4 lg:px-8 text-center">
        <div className="rounded-2xl p-8 lg:p-12 bg-[#0B1942] border border-[#D4AF37]/40 text-white shadow-xl">
          <div className="max-w-2xl mx-auto space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-[#D4AF37]/40 text-[#D4AF37] flex items-center justify-center mx-auto">
              <Sliders className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl lg:text-3xl font-bold text-white leading-snug">
              Semua Operasi Situs Web Dikelola Secara Pribadi di Dasbor Pendiri
            </h3>
            <div className="w-24 mx-auto tbi-gold-hairline-center" />
            <p className="text-slate-200 text-sm lg:text-base leading-relaxed">
              Kelola Gambar, Judul, dan Deskripsi untuk{' '}
              <strong className="text-white">Profil Perpustakaan</strong>,{' '}
              <strong className="text-white">Program Online</strong>,{' '}
              <strong className="text-white">Program Kesadaran</strong>, dan{' '}
              <strong className="text-white">Visi dan Misi</strong>, serta
              tambahkan atau hapus artikel blog anggota (multi-halaman) secara
              pribadi di dalam{' '}
              <strong className="text-amber-200">
                Dasbor Pendiri (Kontrol Admin)
              </strong>
              .
            </p>
            <button
              type="button"
              onClick={onSwitchToAdmin}
              className="min-h-[44px] px-6 py-3 rounded-xl bg-[#D4AF37] hover:bg-amber-300 text-[#0B1942] font-bold text-sm transition inline-flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              Buka Dasbor Pendiri (Kontrol Admin)
            </button>
          </div>
        </div>
      </section>

      <BetaReadingJourneyBar
        currentView="public"
        currentStepIndex={1}
        currentStepTitle="Beranda Utama, Program Online, Program Kesadaran & Katalog"
        fontScale={fontScale}
        onChangeFontScale={onChangeFontScale}
        relatedItems={[
          {
            label: 'Profil Perpustakaan',
            onClick: () =>
              document
                .getElementById('profil-perpustakaan')
                ?.scrollIntoView({ behavior: 'smooth' }),
          },
          {
            label: 'Program Online',
            onClick: () =>
              document
                .getElementById('program-online')
                ?.scrollIntoView({ behavior: 'smooth' }),
          },
          {
            label: 'Program Kesadaran',
            onClick: () =>
              document
                .getElementById('program-kesadaran')
                ?.scrollIntoView({ behavior: 'smooth' }),
          },
          {
            label: 'Visi & Misi',
            onClick: () =>
              document
                .getElementById('visi-misi')
                ?.scrollIntoView({ behavior: 'smooth' }),
          },
          {
            label: 'Katalog Literatur',
            onClick: () =>
              document
                .getElementById('katalog-literatur')
                ?.scrollIntoView({ behavior: 'smooth' }),
          },
        ]}
        nextTarget={
          onNavigatePublicTarget
            ? {
                label: 'Lanjut: Orbit Codex (Tahap 2)',
                onClick: () => onNavigatePublicTarget('codex', 'apa-itu-codex'),
              }
            : undefined
        }
      />
    </main>
  );
};
