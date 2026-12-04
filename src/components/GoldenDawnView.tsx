import React, { useState, useEffect } from 'react';
import {
  Sun,
  BookOpen,
  Play,
  Pause,
  Video,
  Sparkles,
  Compass,
  Shield,
  Award,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  Image as ImageIcon,
  Crown,
  SlidersHorizontal,
} from 'lucide-react';
import {
  GOLDEN_DAWN_SUBMENU,
  GOLDEN_DAWN_ITEMS,
  GOLDEN_DAWN_ENERGI_EMAS,
  DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY,
  GoldenDawnSubmenuId,
  MainViewMode,
  GoldenDawnConceptBlogItem,
  GoldenDawnVideoRegistry,
  GoldenDawnEnergiEmasPillar,
  getResolvedGoldenDawnVideoItem,
  getVisibleGoldenDawnVideoEpisodes,
  getGoldenDawnVideoPagesList,
  getGoldenDawnItemReaderState,
  getEnergiEmasPillarReaderState,
  TextFormattingConfig,
} from '../utils/sanctumLogic';
import { ResilientImage } from './ResilientImage';
import { BetaReadingJourneyBar } from './BetaReadingJourneyBar';
import { SanctumPaginationBar } from './SanctumPaginationBar';

interface GoldenDawnViewProps {
  activeSubmenu: GoldenDawnSubmenuId;
  goldenDawnItems?: GoldenDawnConceptBlogItem[];
  videoRegistry?: GoldenDawnVideoRegistry;
  energiEmasPillars?: GoldenDawnEnergiEmasPillar[];
  onSelectSubmenu: (submenu: GoldenDawnSubmenuId) => void;
  onOpenFounderDashboard?: () => void;
  onBackToBeranda: () => void;
  textFormat?: TextFormattingConfig;
  getFormattedTextStyle?: (format: TextFormattingConfig) => React.CSSProperties;
  onNavigatePublicTarget?: (view: MainViewMode, subTarget?: string) => void;
  fontScale?: number;
  onChangeFontScale?: (scale: number) => void;
  resetSignal?: number;
}

const DEFAULT_GD_FORMAT: TextFormattingConfig = {
  fontSize: 16,
  stylePreset: 'Normal',
  align: 'left',
  bold: false,
  italic: false,
  underline: false,
};

export const GoldenDawnView: React.FC<GoldenDawnViewProps> = ({
  activeSubmenu,
  goldenDawnItems = GOLDEN_DAWN_ITEMS,
  videoRegistry = DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY,
  energiEmasPillars = GOLDEN_DAWN_ENERGI_EMAS,
  onSelectSubmenu,
  onOpenFounderDashboard,
  onBackToBeranda,
  textFormat = DEFAULT_GD_FORMAT,
  getFormattedTextStyle = () => ({}),
  onNavigatePublicTarget,
  fontScale = 1,
  onChangeFontScale,
  resetSignal,
}) => {
  // Full-page editorial reading states (Fase Klik -> Artikel)
  const [readingConceptItem, setReadingConceptItem] =
    useState<GoldenDawnConceptBlogItem | null>(null);
  const [readingConceptPage, setReadingConceptPage] = useState<number>(1);
  const [readBlogIds, setReadBlogIds] = useState<number[]>([]);

  const [readingEnergiPillar, setReadingEnergiPillar] =
    useState<GoldenDawnEnergiEmasPillar | null>(null);
  const [readingEnergiPage, setReadingEnergiPage] = useState<number>(1);
  const [readEnergiIds, setReadEnergiIds] = useState<string[]>([]);

  // Comfort controls inside full-page readers
  const [readerFontSize, setReaderFontSize] = useState<
    'normal' | 'large' | 'xlarge'
  >('large');
  const [readerPaperTone, setReaderPaperTone] = useState<'pure' | 'warm'>(
    'pure'
  );

  // Media Video 1-100+ state
  const [activeVideoEpisode, setActiveVideoEpisode] = useState<number>(1);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);
  const [videoProgress, setVideoProgress] = useState<number>(28);
  const [videoRangePage, setVideoRangePage] = useState<number>(0);
  const [watchedVideoEpisodes, setWatchedVideoEpisodes] = useState<number[]>([]);
  const [videoDescPage, setVideoDescPage] = useState<number>(1);

  // Energi Emas catalog filter state
  const [selectedEnergiPillarId, setSelectedEnergiPillarId] = useState<
    'all' | string
  >('all');

  // Close open full-article reader when switching submenu or triggering header reset
  useEffect(() => {
    setReadingConceptItem(null);
    setReadingConceptPage(1);
    setReadingEnergiPillar(null);
    setReadingEnergiPage(1);
  }, [activeSubmenu, resetSignal]);

  useEffect(() => {
    if (!isPlayingVideo) return;
    const timer = window.setInterval(() => {
      setVideoProgress((prev) => {
        if (prev >= 100) {
          setIsPlayingVideo(false);
          setWatchedVideoEpisodes((list) =>
            list.includes(activeVideoEpisode)
              ? list
              : [...list, activeVideoEpisode]
          );
          return 100;
        }
        const next = Math.min(100, prev + 2);
        if (next === 100) {
          setIsPlayingVideo(false);
          setWatchedVideoEpisodes((list) =>
            list.includes(activeVideoEpisode)
              ? list
              : [...list, activeVideoEpisode]
          );
        }
        return next;
      });
    }, 450);
    return () => window.clearInterval(timer);
  }, [isPlayingVideo, activeVideoEpisode]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openConceptReader = (
    item: GoldenDawnConceptBlogItem,
    initialPage = 1
  ) => {
    setReadingEnergiPillar(null);
    setReadingConceptItem(item);
    setReadingConceptPage(Math.max(1, initialPage));
    scrollToTop();
  };

  const openEnergiEmasReader = (
    pillar: GoldenDawnEnergiEmasPillar,
    initialPage = 1
  ) => {
    setReadingConceptItem(null);
    setReadingEnergiPillar(pillar);
    setReadingEnergiPage(Math.max(1, initialPage));
    scrollToTop();
  };

  const toggleReadBlog = (id: number) => {
    setReadBlogIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleReadEnergi = (id: string) => {
    setReadEnergiIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleWatchedVideo = (ep: number) => {
    setWatchedVideoEpisodes((prev) =>
      prev.includes(ep) ? prev.filter((item) => item !== ep) : [...prev, ep]
    );
  };

  const togglePlayPauseVideo = () => {
    setIsPlayingVideo((prev) => {
      if (!prev && videoProgress >= 100) {
        setVideoProgress(0);
      }
      return !prev;
    });
  };

  const visibleVideoItems = getVisibleGoldenDawnVideoEpisodes(videoRegistry);
  const visibleVideoEpisodes = visibleVideoItems.map((v) => v.episodeNumber);
  const totalVideoEpisodes = visibleVideoEpisodes.length;
  const effectiveActiveEpisode = visibleVideoEpisodes.includes(
    activeVideoEpisode
  )
    ? activeVideoEpisode
    : visibleVideoEpisodes[0] || 1;
  const currentVideo = getResolvedGoldenDawnVideoItem(
    effectiveActiveEpisode,
    videoRegistry
  );
  const totalVideoPages = Math.max(1, Math.ceil(totalVideoEpisodes / 10));
  const safeVideoRangePage = Math.min(videoRangePage, totalVideoPages - 1);
  const currentPageEpisodes = visibleVideoEpisodes.slice(
    safeVideoRangePage * 10,
    (safeVideoRangePage + 1) * 10
  );
  const currentEpisodeIndex = visibleVideoEpisodes.indexOf(
    effectiveActiveEpisode
  );
  const prevEpisodeNum =
    currentEpisodeIndex > 0
      ? visibleVideoEpisodes[currentEpisodeIndex - 1]
      : null;
  const nextEpisodeNum =
    currentEpisodeIndex >= 0 && currentEpisodeIndex < totalVideoEpisodes - 1
      ? visibleVideoEpisodes[currentEpisodeIndex + 1]
      : null;

  const selectVideoEpisode = (ep: number) => {
    const idx = visibleVideoEpisodes.indexOf(ep);
    const targetEp = idx >= 0 ? ep : visibleVideoEpisodes[0] || 1;
    const targetIdx = Math.max(0, visibleVideoEpisodes.indexOf(targetEp));
    setActiveVideoEpisode(targetEp);
    setVideoDescPage(1);
    setIsPlayingVideo(true);
    setVideoProgress(15);
    setVideoRangePage(Math.floor(targetIdx / 10));
  };

  const primaryGoldenDawnBlog = goldenDawnItems[0] || GOLDEN_DAWN_ITEMS[0];
  const secondaryGoldenDawnBlog =
    goldenDawnItems[1] || goldenDawnItems[0] || GOLDEN_DAWN_ITEMS[1];
  const tertiaryGoldenDawnBlog =
    goldenDawnItems[2] || goldenDawnItems[0] || GOLDEN_DAWN_ITEMS[2];

  const activeSubmenuMeta =
    GOLDEN_DAWN_SUBMENU.find((item) => item.id === activeSubmenu) ||
    GOLDEN_DAWN_SUBMENU[0];

  const filteredEnergiPillars =
    selectedEnergiPillarId === 'all'
      ? energiEmasPillars
      : energiEmasPillars.filter((p) => p.id === selectedEnergiPillarId);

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
              <Sun className="w-4 h-4 text-[#D4AF37]" />
              <span>Golden Dawn · {activeSubmenuMeta.code}</span>
            </div>
          </div>

          <div
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full min-w-0 pb-0.5 lg:pb-0 lg:flex-wrap"
            role="tablist"
            aria-label="Submenu Halaman Web Golden Dawn"
          >
            {GOLDEN_DAWN_SUBMENU.map((item) => {
              const isActive = activeSubmenu === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setReadingConceptItem(null);
                    setReadingEnergiPillar(null);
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
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  // =========================================================================
  // KARTU KATALOG A: KONSEP & KAJIAN GOLDEN DAWN (GoldenDawnConceptBlogItem)
  // =========================================================================
  const renderConceptBlogCard = (
    item: GoldenDawnConceptBlogItem,
    idx: number
  ) => {
    const readerState = getGoldenDawnItemReaderState(item, 1);
    const isRead = readBlogIds.includes(item.id);

    return (
      <article
        key={item.id}
        className="relative h-full bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/70 transition-all duration-300 overflow-hidden flex flex-col group"
      >
        {/* Cover Image (aspect-[16/10], rounded-t-2xl, hover zoom) */}
        <div className="relative aspect-[16/10] bg-[#0B1942] overflow-hidden rounded-t-2xl border-b border-slate-100">
          <ResilientImage
            src={item.image}
            alt={item.title}
            fallbackLabel={item.code}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/45 via-transparent to-transparent" />
          {isRead && (
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-emerald-900/90 border border-emerald-400/40 text-emerald-200 text-[10px] font-mono flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Selesai Dibaca</span>
            </div>
          )}
        </div>

        {/* Card Content */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="inline-block px-2.5 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-serif font-bold uppercase tracking-widest truncate max-w-[180px]">
                  {item.code}
                </span>
                <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-amber-800 truncate max-w-[160px]">
                  {item.category}
                </span>
              </div>
              <span className="text-[11px] font-serif text-slate-500 tabular-nums shrink-0">
                Kajian {String(idx + 1).padStart(2, '0')} · {readerState.totalPages}{' '}
                Hal
              </span>
            </div>

            <h2 className="font-serif font-bold text-lg lg:text-xl text-[#0B1942] group-hover:text-[#141888] transition-colors leading-snug line-clamp-2">
              <button
                type="button"
                id={`btn-open-gd-blog-${item.id}`}
                onClick={() => openConceptReader(item, 1)}
                className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0 after:z-0 cursor-pointer"
              >
                {item.title}
              </button>
            </h2>

            <p className="tbi-reading-prose text-slate-600 text-sm leading-relaxed line-clamp-2">
              {readerState.excerpt}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-slate-500 truncate">
              {item.author}
            </span>
            <span className="text-xs font-serif font-bold text-[#0B1942] group-hover:text-[#D4AF37] inline-flex items-center gap-1 shrink-0 transition-colors">
              <span>Baca Kajian</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </article>
    );
  };

  // =========================================================================
  // KARTU KATALOG B: PILAR ENERGI EMAS (GoldenDawnEnergiEmasPillar)
  // =========================================================================
  const renderEnergiEmasCard = (
    pillar: GoldenDawnEnergiEmasPillar,
    idx: number
  ) => {
    const readerState = getEnergiEmasPillarReaderState(pillar, 1);
    const isRead = readEnergiIds.includes(pillar.id);

    return (
      <article
        key={pillar.id}
        className="relative h-full bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/70 transition-all duration-300 overflow-hidden flex flex-col group"
      >
        {/* Pillar Illustration Cover (aspect-[16/10], rounded-t-2xl, hover zoom) */}
        <div className="relative aspect-[16/10] bg-[#0B1942] overflow-hidden rounded-t-2xl border-b border-slate-100">
          <ResilientImage
            src={pillar.image}
            alt={pillar.title}
            fallbackLabel={pillar.code}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/45 via-transparent to-transparent" />
          {isRead && (
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-emerald-900/90 border border-emerald-400/40 text-emerald-200 text-[10px] font-mono flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Selesai Dipelajari</span>
            </div>
          )}
        </div>

        {/* Card Content */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="inline-block px-2.5 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-serif font-bold uppercase tracking-widest truncate max-w-[175px]">
                  {pillar.code}
                </span>
                <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-amber-800 inline-flex items-center gap-1">
                  {idx % 3 === 0 ? (
                    <Compass className="w-3 h-3 text-[#D4AF37]" />
                  ) : idx % 3 === 1 ? (
                    <Award className="w-3 h-3 text-[#D4AF37]" />
                  ) : (
                    <Shield className="w-3 h-3 text-[#D4AF37]" />
                  )}
                  <span>{pillar.orderLabel}</span>
                </span>
              </div>
              <span className="text-[11px] font-serif text-slate-500 tabular-nums shrink-0">
                {readerState.totalPages} Hal Esai
              </span>
            </div>

            <div className="space-y-1">
              <h2 className="font-serif font-bold text-lg lg:text-xl text-[#0B1942] group-hover:text-[#141888] transition-colors leading-snug line-clamp-2">
                <button
                  type="button"
                  id={`btn-open-energi-${pillar.id}`}
                  onClick={() => openEnergiEmasReader(pillar, 1)}
                  className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0 after:z-0 cursor-pointer"
                >
                  {pillar.title}
                </button>
              </h2>
              <p className="font-serif text-xs font-semibold text-[#141888] line-clamp-1">
                {pillar.subtitle}
              </p>
            </div>

            <p className="tbi-reading-prose text-slate-600 text-sm leading-relaxed line-clamp-2">
              {readerState.excerpt}
            </p>

            <div className="rounded-xl bg-[#FBF9F5] border border-slate-200/80 px-3.5 py-2.5 space-y-0.5">
              <span className="block text-[10px] font-mono uppercase tracking-wider text-amber-800 font-semibold">
                Esai Terkait
              </span>
              <p className="font-serif text-xs font-bold text-[#0B1942] line-clamp-1">
                {pillar.blogItem.title}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-slate-500 truncate">
              {pillar.corePrinciples.length} Prinsip Inti
            </span>
            <span className="text-xs font-serif font-bold text-[#0B1942] group-hover:text-[#D4AF37] inline-flex items-center gap-1 shrink-0 transition-colors">
              <span>Selami Pilar Energi Emas</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </article>
    );
  };

  // =========================================================================
  // FASE 2A: RUANG BACA PENUH — KONSEP & KAJIAN GOLDEN DAWN
  // =========================================================================
  if (readingConceptItem) {
    const readerState = getGoldenDawnItemReaderState(
      readingConceptItem,
      readingConceptPage
    );
    const isRead = readBlogIds.includes(readingConceptItem.id);
    const useDropCap = readerState.currentPage === 1 && allowDropCap;

    return (
      <main id="goldenDawnArticleReader" className="flex-1 esoteric-white-bg pb-24">
        {renderTopSubmenuRail()}

        <article className="py-10 lg:py-16 max-w-5xl mx-auto px-4 lg:px-8 space-y-10">
          {/* Top Navigation Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setReadingConceptItem(null);
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#0B1942] text-[#0B1942] hover:text-white border border-slate-200 hover:border-[#0B1942] text-xs lg:text-sm font-bold transition shadow-2xs cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Golden Dawn</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setReadingConceptItem(null);
                  onSelectSubmenu('apa-itu-golden-dawn');
                  scrollToTop();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FBF9F5] border border-slate-200 hover:border-[#D4AF37]/60 text-xs font-semibold text-slate-700 hover:text-[#0B1942] transition cursor-pointer"
              >
                <span>Apa Itu Golden Dawn?</span>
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
                {readingConceptItem.code}
              </span>
              <span className="text-xs font-serif font-bold uppercase tracking-widest text-amber-800">
                {readingConceptItem.category}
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
              {readingConceptItem.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-xs lg:text-sm text-slate-600 font-medium">
              <span>Ditulis oleh {readingConceptItem.author}</span>
              <span aria-hidden="true" className="text-[#D4AF37]">
                ·
              </span>
              <span>{readingConceptItem.date}</span>
            </div>

            <div className="tbi-gold-hairline w-32" />

            <figure className="pt-2">
              <div className="relative aspect-[16/9] max-h-[480px] w-full rounded-2xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-100">
                <ResilientImage
                  src={readingConceptItem.image}
                  alt={readingConceptItem.title}
                  fallbackLabel={readingConceptItem.code}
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
                Kajian Golden Dawn · Halaman{' '}
                {String(readerState.currentPage).padStart(2, '0')}
              </span>
              <span className="text-xs text-slate-500 font-serif tabular-nums">
                {readerState.currentPage} / {readerState.totalPages}
              </span>
            </div>

            {renderReaderComfortStrip()}

            {/* Primary Narrative Lead on Page 1 when distinct from pages[0] */}
            {readerState.currentPage === 1 && readerState.hasDistinctLead && (
              <p
                className={`tbi-reading-prose font-serif text-slate-800 ${proseSizeClass} leading-relaxed whitespace-pre-line ${
                  useDropCap ? 'tbi-editorial-dropcap' : ''
                }`}
                style={getFormattedTextStyle(textFormat)}
              >
                {readingConceptItem.description}
              </p>
            )}

            {/* Active Page Content from pages[] */}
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

            <SanctumPaginationBar
              currentPage={readerState.currentPage}
              totalPages={readerState.totalPages}
              onPageChange={(nextPage) => {
                setReadingConceptPage(nextPage);
                scrollToTop();
              }}
            />

            <div className="pt-6 border-t border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setReadingConceptItem(null);
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 text-xs lg:text-sm font-bold text-[#0B1942] hover:text-[#141888] transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Golden Dawn</span>
              </button>

              <button
                type="button"
                onClick={() => toggleReadBlog(readingConceptItem.id)}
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
          currentView="golden-dawn"
          currentStepIndex={4}
          currentStepTitle={`Golden Dawn · ${readingConceptItem.code}`}
          fontScale={fontScale}
          onChangeFontScale={onChangeFontScale}
          relatedItems={[
            {
              label: '← Kembali ke Golden Dawn',
              onClick: () => {
                setReadingConceptItem(null);
                scrollToTop();
              },
            },
            ...GOLDEN_DAWN_SUBMENU.map((item) => ({
              label: item.label,
              active: activeSubmenu === item.id,
              onClick: () => {
                setReadingConceptItem(null);
                onSelectSubmenu(item.id);
              },
            })),
          ]}
          prevTarget={{
            label: 'Kembali: Kapsul Waktu',
            onClick: () =>
              onNavigatePublicTarget
                ? onNavigatePublicTarget('kapsul-waktu', 'apa-itu-kapsul-waktu')
                : onBackToBeranda(),
          }}
          nextTarget={
            onNavigatePublicTarget
              ? {
                  label: 'Lanjut: Donatur Abadi (Tahap 5)',
                  onClick: () =>
                    onNavigatePublicTarget('donatur-abadi', 'profil-donatur'),
                }
              : undefined
          }
        />
      </main>
    );
  }

  // =========================================================================
  // FASE 2B: RUANG BACA PENUH — PILAR ENERGI EMAS (GoldenDawnEnergiEmasPillar)
  // =========================================================================
  if (readingEnergiPillar) {
    const readerState = getEnergiEmasPillarReaderState(
      readingEnergiPillar,
      readingEnergiPage
    );
    const isRead = readEnergiIds.includes(readingEnergiPillar.id);
    const useEssayDropCap = readerState.currentPage === 1 && allowDropCap;

    return (
      <main id="energiEmasArticleReader" className="flex-1 esoteric-white-bg pb-24">
        {renderTopSubmenuRail()}

        <article className="py-10 lg:py-16 max-w-5xl mx-auto px-4 lg:px-8 space-y-10">
          {/* Top Navigation Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setReadingEnergiPillar(null);
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#0B1942] text-[#0B1942] hover:text-white border border-slate-200 hover:border-[#0B1942] text-xs lg:text-sm font-bold transition shadow-2xs cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Energi Emas</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setReadingEnergiPillar(null);
                  onSelectSubmenu('golden-dawn');
                  scrollToTop();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FBF9F5] border border-slate-200 hover:border-[#D4AF37]/60 text-xs font-semibold text-slate-700 hover:text-[#0B1942] transition cursor-pointer"
              >
                <span>Kajian Golden Dawn</span>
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
                {readingEnergiPillar.code}
              </span>
              <span className="text-xs font-serif font-bold uppercase tracking-widest text-amber-800">
                {readingEnergiPillar.orderLabel}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-xs font-serif font-bold text-[#0B1942] tabular-nums">
                Esai Halaman {readerState.currentPage} dari{' '}
                {readerState.totalPages}
              </span>
            </div>

            <h1
              className="font-serif text-3xl lg:text-5xl font-bold text-[#0B1942] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              {readingEnergiPillar.title}
            </h1>

            <p className="font-serif text-base lg:text-xl font-semibold text-[#141888] leading-snug">
              {readingEnergiPillar.subtitle}
            </p>

            <div className="tbi-gold-hairline w-32" />

            <figure className="pt-2">
              <div className="relative aspect-[16/9] max-h-[480px] w-full rounded-2xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-100">
                <ResilientImage
                  src={readingEnergiPillar.image}
                  alt={readingEnergiPillar.title}
                  fallbackLabel={readingEnergiPillar.code}
                  className="w-full h-full object-cover"
                />
              </div>
            </figure>
          </header>

          {/* Centered Comfortable Serif Reading Column */}
          <div
            className={`max-w-3xl mx-auto rounded-2xl border shadow-sm p-6 lg:p-12 space-y-10 transition-colors ${paperBgClass}`}
          >
            {renderReaderComfortStrip()}

            {/* 1. Deskripsi Pilar Energi Emas */}
            <section className="space-y-5">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200/70">
                <span className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                  Uraian Pilar · {readingEnergiPillar.title}
                </span>
                <span className="text-xs font-mono text-slate-500">
                  {readingEnergiPillar.code}
                </span>
              </div>

              {readerState.hasDistinctPillarLead && (
                <p
                  className={`tbi-reading-prose font-serif text-slate-800 ${proseSizeClass} leading-relaxed whitespace-pre-line ${
                    allowDropCap ? 'tbi-editorial-dropcap' : ''
                  }`}
                  style={getFormattedTextStyle(textFormat)}
                >
                  {readingEnergiPillar.description}
                </p>
              )}

              <div
                className={`tbi-reading-prose font-serif text-slate-800 ${proseSizeClass} leading-relaxed space-y-5 whitespace-pre-line`}
                style={getFormattedTextStyle(textFormat)}
              >
                {readerState.pillarParagraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0 &&
                      allowDropCap &&
                      !readerState.hasDistinctPillarLead
                        ? 'tbi-editorial-dropcap'
                        : ''
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>
            </section>

            {/* 2. Kotak Highlight Prinsip Inti */}
            {readingEnergiPillar.corePrinciples.length > 0 && (
              <aside
                aria-label={`Prinsip Inti ${readingEnergiPillar.title}`}
                className="rounded-2xl bg-[#FBF9F5] border border-[#D4AF37]/50 p-6 lg:p-7 space-y-4"
              >
                <p className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-[#0B1942] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#D4AF37]" />
                  <span>Prinsip Inti {readingEnergiPillar.title}</span>
                </p>
                <ul className="space-y-3">
                  {readingEnergiPillar.corePrinciples.map((principle, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm lg:text-base text-slate-700 leading-relaxed"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#0B1942] text-[#D4AF37] font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
                        {i + 1}
                      </span>
                      <span>{principle}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            {/* 3. Esai Konsep Terkait Lengkap (Multi-Halaman) */}
            <section className="pt-6 border-t border-[#D4AF37]/30 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-amber-800">
                    Esai Pendalaman Pilar · Halaman {readerState.currentPage}{' '}
                    dari {readerState.totalPages}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    {readingEnergiPillar.blogItem.code}
                  </span>
                </div>

                <h2 className="font-serif text-2xl lg:text-3xl font-bold text-[#0B1942] leading-snug">
                  {readingEnergiPillar.blogItem.title}
                </h2>

                <div className="flex flex-wrap items-center gap-2.5 text-xs lg:text-sm text-slate-600 font-medium">
                  <span>Ditulis oleh {readingEnergiPillar.blogItem.author}</span>
                  <span aria-hidden="true" className="text-[#D4AF37]">
                    ·
                  </span>
                  <span>{readingEnergiPillar.blogItem.date}</span>
                </div>
              </div>

              {readerState.currentPage === 1 &&
                readerState.hasDistinctEssayLead && (
                  <p
                    className={`tbi-reading-prose font-serif text-slate-800 ${proseSizeClass} leading-relaxed whitespace-pre-line ${
                      useEssayDropCap ? 'tbi-editorial-dropcap' : ''
                    }`}
                    style={getFormattedTextStyle(textFormat)}
                  >
                    {readingEnergiPillar.blogItem.description}
                  </p>
                )}

              <div
                className={`tbi-reading-prose font-serif text-slate-800 ${proseSizeClass} leading-relaxed space-y-6 whitespace-pre-line`}
                style={getFormattedTextStyle(textFormat)}
              >
                {readerState.essayParagraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className={
                      pIdx === 0 &&
                      useEssayDropCap &&
                      !readerState.hasDistinctEssayLead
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
                  setReadingEnergiPage(nextPage);
                  scrollToTop();
                }}
              />
            </section>

            <div className="pt-6 border-t border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setReadingEnergiPillar(null);
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 text-xs lg:text-sm font-bold text-[#0B1942] hover:text-[#141888] transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
                <span>Kembali ke Energi Emas</span>
              </button>

              <button
                type="button"
                onClick={() => toggleReadEnergi(readingEnergiPillar.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer self-start lg:self-auto ${
                  isRead
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#0B1942] text-white border border-[#D4AF37]/40 hover:bg-[#141888]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {isRead
                    ? 'Pilar Telah Ditandai Selesai'
                    : 'Tandai Pilar Selesai Dipelajari'}
                </span>
              </button>
            </div>
          </div>
        </article>

        <BetaReadingJourneyBar
          currentView="golden-dawn"
          currentStepIndex={4}
          currentStepTitle={`Energi Emas · ${readingEnergiPillar.title}`}
          fontScale={fontScale}
          onChangeFontScale={onChangeFontScale}
          relatedItems={[
            {
              label: '← Kembali ke Energi Emas',
              onClick: () => {
                setReadingEnergiPillar(null);
                scrollToTop();
              },
            },
            ...GOLDEN_DAWN_SUBMENU.map((item) => ({
              label: item.label,
              active: activeSubmenu === item.id,
              onClick: () => {
                setReadingEnergiPillar(null);
                onSelectSubmenu(item.id);
              },
            })),
          ]}
          prevTarget={{
            label: 'Kembali: Kapsul Waktu',
            onClick: () =>
              onNavigatePublicTarget
                ? onNavigatePublicTarget('kapsul-waktu', 'apa-itu-kapsul-waktu')
                : onBackToBeranda(),
          }}
          nextTarget={
            onNavigatePublicTarget
              ? {
                  label: 'Lanjut: Donatur Abadi (Tahap 5)',
                  onClick: () =>
                    onNavigatePublicTarget('donatur-abadi', 'profil-donatur'),
                }
              : undefined
          }
        />
      </main>
    );
  }

  // =========================================================================
  // FASE 1: KATALOG KARTU EDITORIAL (BLOG GAMBAR-KLIK-ARTIKEL)
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F172A] pb-24 esoteric-white-bg">
      {renderTopSubmenuRail()}

      {/* =====================================================================
          HALAMAN WEB 1: APA ITU GOLDEN DAWN?
         ===================================================================== */}
      {activeSubmenu === 'apa-itu-golden-dawn' && (
        <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-10 lg:pt-12 space-y-14">
          {/* Hero Card: Apa Itu Golden Dawn? */}
          <section className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-gradient-to-br from-[#0B1942] via-[#102052] to-[#081231] text-white shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 lg:p-12 flex flex-col justify-between space-y-7">
                <div className="space-y-5">
                  <div className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] font-mono uppercase tracking-[0.2em]">
                    <Sun className="w-3.5 h-3.5" />
                    <span>Golden Dawn · Kurikulum Pencerahan</span>
                  </div>
                  <h1 className="font-serif text-3xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12] [text-wrap:balance]">
                    Apa Itu Golden Dawn?
                  </h1>
                  <div className="tbi-gold-hairline w-28" />
                  <p
                    className={`tbi-reading-prose text-slate-200 text-base leading-relaxed ${
                      allowDropCap ? 'tbi-editorial-dropcap-dark' : ''
                    }`}
                    style={getFormattedTextStyle(textFormat)}
                  >
                    <strong>Golden Dawn</strong> (Fajar Keemasan) di dalam
                    Sanctum <em>The Brothers Influence</em> adalah ruang
                    kurikulum pencerahan intelektual, visual, dan strategis yang
                    memadukan <strong>Kajian Konsep Blog</strong>, arsip
                    simbolik{' '}
                    <strong>Golden Dawn (Gambar, Judul, Deskripsi)</strong>,
                    koleksi <strong>Media Video (1–100)</strong>, serta
                    penguasaan <strong>Energi Emas</strong> melalui tiga pilar
                    utama: <em>2 Persimpangan</em>, <em>Kemuliaan Independen</em>
                    , dan <em>Matriks Pertempuran</em>.
                  </p>
                </div>

                {/* Ringkasan Struktur 3 Pilar (Mobile 1 col / Desktop 3 col) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 pt-2 items-stretch">
                  <div className="p-4 rounded-xl bg-white/[0.06] border border-[#D4AF37]/25 backdrop-blur-sm flex flex-col justify-between">
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-1.5">
                      01 · Golden Dawn
                    </div>
                    <div className="font-serif font-semibold text-sm text-white">
                      Gambar, Judul, Deskripsi
                    </div>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                      Kajian artikel editorial lengkap &amp; naskah multi-halaman
                      terstandarisasi.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.06] border border-[#D4AF37]/25 backdrop-blur-sm flex flex-col justify-between">
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-1.5">
                      02 · Media Video
                    </div>
                    <div className="font-serif font-semibold text-sm text-white">
                      Video, Judul, Deskripsi · 1–100
                    </div>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                      100+ Episode Media Video terstruktur beserta catatan
                      konseptual.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.06] border border-[#D4AF37]/25 backdrop-blur-sm flex flex-col justify-between">
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-1.5">
                      03 · Energi Emas
                    </div>
                    <div className="font-serif font-semibold text-sm text-white">
                      2 Persimpangan · Kemuliaan Independen · Matriks
                      Pertempuran
                    </div>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                      Tiga pilar kedaulatan kesadaran dan strategi penguasaan
                      diri.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openConceptReader(primaryGoldenDawnBlog, 1)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D4AF37] hover:bg-amber-400 text-[#0B1942] font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Baca Kajian Pembuka</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSubmenu('golden-dawn');
                      scrollToTop();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium text-xs transition-all cursor-pointer"
                  >
                    <span>Jelajahi Kajian Golden Dawn</span>
                    <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full bg-[#081231] overflow-hidden group">
                <ResilientImage
                  src={primaryGoldenDawnBlog.image}
                  alt="Apa Itu Golden Dawn"
                  fallbackLabel="Golden Dawn"
                  className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081231] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0B1942]/85 lg:to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#081231]/85 border border-[#D4AF37]/35 backdrop-blur-md">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37]">
                    Arsip Konseptual Golden Dawn
                  </div>
                  <div className="font-serif text-sm font-semibold text-white mt-0.5">
                    Kurikulum Kajian Editorial &amp; Visual Multi-Halaman
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    Klik setiap kartu untuk masuk ke ruang baca artikel lengkap
                    tanpa gangguan.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Portal 3 Submenu Utama Golden Dawn (Mobile 1-col / PC 3-col) */}
          <section className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#D4AF37]/25 pb-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-800 font-semibold">
                  Struktur Kurikulum · Tiga Kanal Utama
                </div>
                <h2 className="font-serif text-2xl lg:text-3xl font-bold text-[#0B1942] mt-1 [text-wrap:balance]">
                  3 Pilar Kanal Golden Dawn
                </h2>
              </div>
              <span className="text-xs text-slate-600 font-medium">
                Pilih kanal di bawah untuk membuka galeri kajian, video, atau
                pilar Energi Emas
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
              {/* Portal 1: Golden Dawn */}
              <article className="relative h-full bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/70 transition-all duration-300 overflow-hidden flex flex-col group">
                <div className="aspect-[16/10] overflow-hidden relative bg-[#0B1942] rounded-t-2xl border-b border-slate-100">
                  <ResilientImage
                    src={primaryGoldenDawnBlog.image}
                    alt="Golden Dawn: Gambar, Judul, Deskripsi"
                    fallbackLabel="GD-01"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/45 via-transparent to-transparent" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block px-2.5 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-serif font-bold uppercase tracking-widest">
                        GD-01
                      </span>
                      <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-amber-800 inline-flex items-center gap-1">
                        <ImageIcon className="w-3 h-3 text-[#D4AF37]" />
                        <span>Kajian Konsep</span>
                      </span>
                    </div>
                    <h3 className="font-serif text-lg lg:text-xl font-bold text-[#0B1942] group-hover:text-[#141888] transition-colors leading-snug">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectSubmenu('golden-dawn');
                          scrollToTop();
                        }}
                        className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0 after:z-0 cursor-pointer"
                      >
                        Golden Dawn: Gambar, Judul, Deskripsi
                      </button>
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      Menyajikan koleksi kajian editorial Golden Dawn lengkap
                      dengan gambar simbolis, judul terstandarisasi, serta
                      uraian multi-halaman.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-500">
                      {goldenDawnItems.length} Kajian
                    </span>
                    <span className="text-xs font-serif font-bold text-[#0B1942] group-hover:text-[#D4AF37] inline-flex items-center gap-1">
                      <span>Buka Kajian Golden Dawn</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </article>

              {/* Portal 2: Media Video 1-100 */}
              <article className="relative h-full bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/70 transition-all duration-300 overflow-hidden flex flex-col group">
                <div className="aspect-[16/10] overflow-hidden relative bg-[#0B1942] rounded-t-2xl border-b border-slate-100">
                  <ResilientImage
                    src={secondaryGoldenDawnBlog.image}
                    alt="Media Video: Video, Judul, Deskripsi 1-100"
                    fallbackLabel="GD-02"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/45 via-transparent to-transparent" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block px-2.5 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-serif font-bold uppercase tracking-widest">
                        GD-02
                      </span>
                      <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-amber-800 inline-flex items-center gap-1">
                        <Video className="w-3 h-3 text-[#D4AF37]" />
                        <span>Media Video</span>
                      </span>
                    </div>
                    <h3 className="font-serif text-lg lg:text-xl font-bold text-[#0B1942] group-hover:text-[#141888] transition-colors leading-snug">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectSubmenu('media-video');
                          scrollToTop();
                        }}
                        className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0 after:z-0 cursor-pointer"
                      >
                        Media Video: Video, Judul, Deskripsi (1–100)
                      </button>
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      Halaman khusus pemutar video interaktif dan katalog
                      episode terstruktur untuk materi visual Golden Dawn.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-500">
                      {totalVideoEpisodes} Episode
                    </span>
                    <span className="text-xs font-serif font-bold text-[#0B1942] group-hover:text-[#D4AF37] inline-flex items-center gap-1">
                      <span>Buka Media Video</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </article>

              {/* Portal 3: Energi Emas */}
              <article className="relative h-full bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/70 transition-all duration-300 overflow-hidden flex flex-col group">
                <div className="aspect-[16/10] overflow-hidden relative bg-[#0B1942] rounded-t-2xl border-b border-slate-100">
                  <ResilientImage
                    src={tertiaryGoldenDawnBlog.image}
                    alt="Energi Emas: 2 Persimpangan, Kemuliaan Independen, Matriks Pertempuran"
                    fallbackLabel="GD-03"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/45 via-transparent to-transparent" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block px-2.5 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-serif font-bold uppercase tracking-widest">
                        GD-03
                      </span>
                      <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-amber-800 inline-flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                        <span>Energi Emas</span>
                      </span>
                    </div>
                    <h3 className="font-serif text-lg lg:text-xl font-bold text-[#0B1942] group-hover:text-[#141888] transition-colors leading-snug">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectSubmenu('energi-emas');
                          scrollToTop();
                        }}
                        className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0 after:z-0 cursor-pointer"
                      >
                        Energi Emas: 2 Persimpangan, Kemuliaan Independen,
                        Matriks Pertempuran
                      </button>
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      Tiga pilar utama kesadaran dan strategi penguasaan diri
                      beserta esai pendalaman multi-halaman.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-500">
                      {energiEmasPillars.length} Pilar Utama
                    </span>
                    <span className="text-xs font-serif font-bold text-[#0B1942] group-hover:text-[#D4AF37] inline-flex items-center gap-1">
                      <span>Buka Energi Emas</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* Galeri Kajian Pilihan Golden Dawn (Mobile 1-col / PC 3-col) */}
          <section className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#D4AF37]/25 pb-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-800 font-semibold">
                  Arsip Bacaan Utama · Kajian Editorial
                </span>
                <h2 className="font-serif text-2xl lg:text-3xl font-bold text-[#0B1942] mt-1">
                  Kajian Pilihan Golden Dawn
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  onSelectSubmenu('golden-dawn');
                  scrollToTop();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-serif font-bold text-[#0B1942] hover:text-amber-800 transition-colors cursor-pointer self-start lg:self-auto"
              >
                <span>Lihat Seluruh Kajian Golden Dawn</span>
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
              {goldenDawnItems.slice(0, 3).map((item, idx) =>
                renderConceptBlogCard(item, idx)
              )}
            </div>
          </section>
        </div>
      )}

      {/* =====================================================================
          HALAMAN WEB 2: GOLDEN DAWN (KATALOG KARTU KONSEP & KAJIAN)
         ===================================================================== */}
      {activeSubmenu === 'golden-dawn' && (
        <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-10 lg:pt-12 space-y-10">
          <div className="rounded-2xl bg-gradient-to-br from-[#0B1942] via-[#102052] to-[#081231] text-white p-6 lg:p-10 border border-[#D4AF37]/40 shadow-xl">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] font-mono uppercase tracking-[0.2em]">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>GD-01 · Kajian Konsep Editorial Golden Dawn</span>
              </div>
              <h1 className="font-serif text-3xl lg:text-4xl font-bold text-white leading-tight [text-wrap:balance]">
                Golden Dawn: Gambar, Judul, Deskripsi
              </h1>
              <div className="tbi-gold-hairline w-24" />
              <p
                className={`tbi-reading-prose text-slate-200 text-sm lg:text-base leading-relaxed ${
                  allowDropCap ? 'tbi-editorial-dropcap-dark' : ''
                }`}
                style={getFormattedTextStyle(textFormat)}
              >
                Katalog kajian <strong>Golden Dawn</strong> dalam format blog
                editorial. Pilih kartu mana saja untuk membaca artikel lengkap
                beserta seluruh halaman lanjutannya dalam ruang baca yang
                nyaman.
              </p>
            </div>
          </div>

          {goldenDawnItems.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200/80 p-10 text-center space-y-2 shadow-sm">
              <p className="font-serif text-lg font-bold text-[#0B1942]">
                Belum ada materi Konsep Blog Golden Dawn
              </p>
              <p className="text-sm text-slate-600">
                Tambahkan materi Golden Dawn melalui Dasbor Pendiri.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
              {goldenDawnItems.map((item, idx) =>
                renderConceptBlogCard(item, idx)
              )}
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          HALAMAN WEB 3: MEDIA VIDEO (VIDEO, JUDUL, DESKRIPSI · 1-100+)
         ===================================================================== */}
      {activeSubmenu === 'media-video' && (
        <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-10 lg:pt-12 space-y-10">
          {/* Header Halaman Media Video */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0B1942] via-[#102052] to-[#081231] text-white p-6 lg:p-10 border border-[#D4AF37]/40 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] font-mono uppercase tracking-[0.2em]">
                  <Video className="w-3.5 h-3.5" />
                  <span>GD-02 · Registri Media Video Golden Dawn</span>
                </div>
                <h1 className="font-serif text-3xl lg:text-4xl font-bold text-white leading-tight [text-wrap:balance]">
                  Media Video: Video, Judul, Deskripsi (1–100)
                </h1>
                <div className="tbi-gold-hairline w-24" />
                <p
                  className={`tbi-reading-prose text-slate-200 text-sm lg:text-base leading-relaxed ${
                    allowDropCap ? 'tbi-editorial-dropcap-dark' : ''
                  }`}
                  style={getFormattedTextStyle(textFormat)}
                >
                  Arsip terkurasi <strong>{totalVideoEpisodes} Media Video</strong>{' '}
                  Golden Dawn. Setiap episode dilengkapi pemutar interaktif,
                  catatan kajian multi-halaman, dan pokok bahasan terstruktur.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.06] border border-[#D4AF37]/35 backdrop-blur-sm shrink-0 text-left lg:text-right">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37]">
                  Episode Media Video Aktif ({totalVideoEpisodes} Tersedia)
                </div>
                <div className="font-serif text-2xl font-bold text-white mt-1 tabular-nums">
                  Episode #{currentVideo.episodeNumber}
                </div>
                <div className="text-xs font-mono text-slate-300 mt-0.5">
                  {currentVideo.code} · {currentVideo.duration}
                </div>
              </div>
            </div>
          </div>

          {/* Main Video Player + Judul & Deskripsi Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 bg-white rounded-2xl border border-slate-200/80 p-5 lg:p-8 shadow-sm">
            {/* Kolom Video Player (7 cols) */}
            <div className="lg:col-span-7 min-w-0 space-y-4">
              <div className="relative rounded-2xl overflow-hidden bg-[#081231] border border-[#D4AF37]/30 aspect-video shadow-lg group">
                <ResilientImage
                  src={currentVideo.videoPoster}
                  alt={currentVideo.title}
                  fallbackLabel={currentVideo.code}
                  className={`w-full h-full object-cover transition-all duration-700 ${
                    isPlayingVideo ? 'scale-105 opacity-65' : 'opacity-80'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081231] via-[#081231]/35 to-[#081231]/40" />

                {/* Top Overlay Info */}
                <div className="absolute top-3 left-3 right-3 lg:top-4 lg:left-4 lg:right-4 flex items-center justify-between gap-2">
                  <span className="px-2.5 lg:px-3 py-1 rounded-md bg-[#0B1942]/90 border border-[#D4AF37]/40 text-amber-200 text-[10px] lg:text-xs font-mono uppercase tracking-wider min-w-0 truncate">
                    Episode #{currentVideo.episodeNumber} ·{' '}
                    {currentVideo.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#0B1942]/90 border border-white/15 text-white text-[10px] lg:text-xs font-mono shrink-0">
                    {currentVideo.duration}
                  </span>
                </div>

                {/* Center Play/Pause Button */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-4 py-10 text-center">
                  <button
                    type="button"
                    onClick={togglePlayPauseVideo}
                    aria-label={isPlayingVideo ? 'Jeda Video' : 'Putar Video'}
                    className="w-14 h-14 lg:w-20 lg:h-20 rounded-full bg-[#D4AF37] hover:bg-amber-400 text-[#0B1942] flex items-center justify-center shadow-2xl transition-transform hover:scale-105 cursor-pointer shrink-0"
                  >
                    {isPlayingVideo ? (
                      <Pause className="w-7 h-7 lg:w-8 lg:h-8 fill-current" />
                    ) : (
                      <Play className="w-7 h-7 lg:w-8 lg:h-8 fill-current ml-0.5" />
                    )}
                  </button>
                  <div className="mt-3 max-w-md px-4 py-2 rounded-xl bg-[#081231]/85 border border-[#D4AF37]/25 backdrop-blur-md">
                    <p className="text-[10px] lg:text-xs font-mono uppercase tracking-wider text-[#D4AF37]">
                      {isPlayingVideo
                        ? `Sedang Memutar · Episode #${currentVideo.episodeNumber}`
                        : videoProgress >= 100
                        ? `Selesai Diputar · Episode #${currentVideo.episodeNumber}`
                        : `Siap Diputar · Episode #${currentVideo.episodeNumber}`}
                    </p>
                    <p className="text-xs text-slate-200 mt-0.5 line-clamp-1">
                      {currentVideo.title}
                    </p>
                  </div>
                </div>

                {/* Bottom Video Scrubber Bar */}
                <div className="absolute bottom-0 inset-x-0 p-3 lg:p-4 bg-gradient-to-t from-[#081231] to-transparent">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={togglePlayPauseVideo}
                      className="text-white hover:text-[#D4AF37] text-xs font-mono uppercase tracking-wider cursor-pointer shrink-0"
                    >
                      {isPlayingVideo ? 'Jeda' : 'Putar'}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={videoProgress}
                      onChange={(e) => setVideoProgress(Number(e.target.value))}
                      aria-label="Timeline Video"
                      className="flex-1 min-w-0 accent-[#D4AF37] cursor-pointer h-1.5 bg-slate-700 rounded-lg"
                    />
                    <span className="text-[11px] font-mono text-amber-200 shrink-0 tabular-nums">
                      {videoProgress}% · {currentVideo.duration}
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigasi Cepat Episode */}
              <div className="p-4 rounded-xl bg-[#FBF9F5] border border-slate-200/80 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-amber-800 font-semibold">
                    Navigasi Cepat Media Video
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {[1, 2, 3, 10, 25, 50, 75, 100].map((epNum) => (
                      <button
                        key={epNum}
                        type="button"
                        onClick={() => selectVideoEpisode(epNum)}
                        className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                          effectiveActiveEpisode === epNum
                            ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50 font-bold'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-amber-50'
                        }`}
                      >
                        #{epNum}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-2.5 border-t border-slate-200/80">
                  <button
                    type="button"
                    disabled={prevEpisodeNum === null}
                    onClick={() =>
                      prevEpisodeNum !== null &&
                      selectVideoEpisode(prevEpisodeNum)
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-semibold text-[#0B1942] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Video Sebelumnya</span>
                  </button>

                  <div className="flex items-center justify-center gap-2">
                    <label
                      htmlFor="golden-dawn-video-input"
                      className="text-xs font-mono text-slate-600"
                    >
                      Pilih Video ({visibleVideoEpisodes[0] || 1}–
                      {visibleVideoEpisodes[totalVideoEpisodes - 1] || 100}):
                    </label>
                    <input
                      id="golden-dawn-video-input"
                      type="number"
                      min={1}
                      max={Math.max(
                        100,
                        visibleVideoEpisodes[totalVideoEpisodes - 1] || 100
                      )}
                      value={effectiveActiveEpisode}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        if (
                          !Number.isNaN(val) &&
                          visibleVideoEpisodes.includes(val)
                        ) {
                          selectVideoEpisode(val);
                        }
                      }}
                      className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-mono text-center font-bold text-[#0B1942] bg-white"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={nextEpisodeNum === null}
                    onClick={() =>
                      nextEpisodeNum !== null &&
                      selectVideoEpisode(nextEpisodeNum)
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B1942] hover:bg-[#141888] disabled:opacity-40 text-xs font-semibold text-amber-200 border border-[#D4AF37]/40 cursor-pointer"
                  >
                    <span>
                      Video Selanjutnya ({nextEpisodeNum ?? effectiveActiveEpisode})
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                  </button>
                </div>
              </div>
            </div>

            {/* Kolom Judul & Deskripsi Video (5 cols) */}
            <div className="lg:col-span-5 min-w-0 flex flex-col justify-between space-y-6 bg-[#FBF9F5] p-5 lg:p-6 rounded-2xl border border-slate-200/80">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-amber-200 text-xs font-mono font-semibold">
                    Episode #{currentVideo.episodeNumber}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    {currentVideo.code} · {currentVideo.duration}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-800 font-semibold">
                    Kajian Video Terpilih
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[#0B1942] leading-snug [text-wrap:balance]">
                    {currentVideo.title}
                  </h2>
                  <div className="tbi-gold-hairline w-14" />
                </div>

                <div className="pt-1">
                  {(() => {
                    const vidPages = getGoldenDawnVideoPagesList(currentVideo);
                    const safeVidPage = Math.min(
                      Math.max(1, videoDescPage),
                      vidPages.length
                    );
                    return (
                      <div className="space-y-3">
                        <p
                          className={`text-sm text-slate-700 leading-relaxed whitespace-pre-line ${
                            safeVidPage === 1 && allowDropCap
                              ? 'tbi-editorial-dropcap'
                              : ''
                          }`}
                          style={getFormattedTextStyle(textFormat)}
                        >
                          {vidPages[safeVidPage - 1] ?? currentVideo.description}
                        </p>
                        <SanctumPaginationBar
                          currentPage={safeVidPage}
                          totalPages={vidPages.length}
                          onPageChange={setVideoDescPage}
                          compact
                        />
                      </div>
                    );
                  })()}
                </div>

                <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0B1942] font-semibold">
                    Pokok Bahasan Episode {currentVideo.episodeNumber}
                  </div>
                  <ul className="space-y-2">
                    {currentVideo.keyTakeaways.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#0B1942] text-[#D4AF37] font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                          {i + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/80 flex flex-col lg:flex-row lg:items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const matchedBlog =
                      goldenDawnItems[
                        (currentVideo.episodeNumber - 1) %
                          Math.max(1, goldenDawnItems.length)
                      ] || GOLDEN_DAWN_ITEMS[0];
                    openConceptReader(matchedBlog, 1);
                  }}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#0B1942] hover:bg-[#141888] text-amber-200 border border-[#D4AF37]/40 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 shrink-0 text-[#D4AF37]" />
                  <span>Baca Kajian Konsep Terkait</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleWatchedVideo(currentVideo.episodeNumber)}
                  className={`py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors cursor-pointer shrink-0 ${
                    watchedVideoEpisodes.includes(currentVideo.episodeNumber)
                      ? 'bg-emerald-700 border-emerald-700 text-white'
                      : 'bg-white border-slate-200 text-[#0B1942] hover:bg-amber-50'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {watchedVideoEpisodes.includes(currentVideo.episodeNumber)
                      ? 'Sudah Ditonton'
                      : 'Tandai Ditonton'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Katalog Daftar Media Video Simetris (Mobile 1-col / PC 3-col) */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 lg:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-800 font-semibold">
                  Indeks Kurikulum Visual · {totalVideoEpisodes} Episode Aktif ·{' '}
                  {watchedVideoEpisodes.length}/{totalVideoEpisodes} Selesai
                  Ditonton
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#0B1942] mt-1">
                  Katalog Episode Media Video
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {Array.from({ length: totalVideoPages }, (_, idx) => {
                  const slice = visibleVideoEpisodes.slice(
                    idx * 10,
                    (idx + 1) * 10
                  );
                  const start = slice[0] ?? idx * 10 + 1;
                  const end = slice[slice.length - 1] ?? (idx + 1) * 10;
                  const isActiveRange = safeVideoRangePage === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setVideoRangePage(idx)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                        isActiveRange
                          ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50 font-bold'
                          : 'bg-[#FBF9F5] border border-slate-200 hover:bg-amber-50 text-slate-700'
                      }`}
                    >
                      {start}–{end}
                    </button>
                  );
                })}
              </div>
            </div>

            {currentPageEpisodes.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200/80 p-10 text-center">
                <p className="text-sm text-slate-600">
                  Belum ada episode Media Video yang aktif. Tambahkan episode
                  melalui Dasbor Pendiri.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
                {currentPageEpisodes.map((epNumber) => {
                  const videoItem = getResolvedGoldenDawnVideoItem(
                    epNumber,
                    videoRegistry
                  );
                  const isSelected = effectiveActiveEpisode === epNumber;
                  const isWatched = watchedVideoEpisodes.includes(epNumber);
                  return (
                    <article
                      key={epNumber}
                      className={`relative h-full bg-white rounded-2xl border shadow-sm hover:shadow-xl hover:border-[#D4AF37]/70 transition-all duration-300 overflow-hidden flex flex-col group ${
                        isSelected
                          ? 'border-[#0B1942] ring-2 ring-[#D4AF37]/40'
                          : 'border-slate-200/80'
                      }`}
                    >
                      {/* Thumbnail Cover (aspect-[16/10], rounded-t-2xl) */}
                      <div className="relative aspect-[16/10] bg-[#081231] overflow-hidden rounded-t-2xl border-b border-slate-100">
                        <ResilientImage
                          src={videoItem.thumbnail}
                          alt={videoItem.title}
                          fallbackLabel={`#${epNumber}`}
                          className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#081231]/65 via-transparent to-[#081231]/25 flex items-center justify-center">
                          <span className="w-11 h-11 rounded-full bg-[#D4AF37]/95 text-[#0B1942] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </span>
                        </div>
                        {isWatched && (
                          <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-emerald-900/90 border border-emerald-400/40 text-emerald-200 text-[10px] font-mono flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Ditonton</span>
                          </div>
                        )}
                      </div>

                      {/* Card Content */}
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                        <div className="space-y-3">
                          {/* Aligned Episode Number & Duration Badges */}
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-block px-2.5 py-1 rounded bg-[#0B1942] border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-mono font-bold uppercase tracking-widest">
                              Episode #{epNumber}
                            </span>
                            <span className="inline-block px-2.5 py-1 rounded bg-[#FBF9F5] border border-slate-200 text-[#0B1942] text-[11px] font-mono font-semibold tabular-nums">
                              {videoItem.duration}
                            </span>
                          </div>

                          <div className="text-[10px] font-serif font-bold uppercase tracking-widest text-amber-800 line-clamp-1">
                            {videoItem.category}
                          </div>

                          <h4 className="font-serif font-bold text-lg text-[#0B1942] group-hover:text-[#141888] transition-colors leading-snug line-clamp-2">
                            <button
                              type="button"
                              onClick={() => {
                                selectVideoEpisode(epNumber);
                                scrollToTop();
                              }}
                              className="text-left focus:outline-none focus-visible:underline after:absolute after:inset-0 after:z-0 cursor-pointer"
                            >
                              {videoItem.title}
                            </button>
                          </h4>

                          <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                            {videoItem.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
                          <span className="text-[11px] font-mono text-slate-500 truncate">
                            {videoItem.code}
                          </span>
                          <span className="text-xs font-serif font-bold text-[#0B1942] group-hover:text-[#D4AF37] inline-flex items-center gap-1 shrink-0 transition-colors">
                            <span>
                              {isSelected ? 'Sedang Aktif' : 'Putar Episode'}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          HALAMAN WEB 4: ENERGI EMAS (2 PERSIMPANGAN, KEMULIAAN INDEPENDEN, MATRIKS PERTEMPURAN)
         ===================================================================== */}
      {activeSubmenu === 'energi-emas' && (
        <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-10 lg:pt-12 space-y-10">
          {/* Header Halaman Energi Emas */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0B1942] via-[#102052] to-[#081231] text-white p-6 lg:p-10 border border-[#D4AF37]/40 shadow-xl space-y-6">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] font-mono uppercase tracking-[0.2em]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>GD-03 · Energi Emas Golden Dawn</span>
              </div>
              <h1 className="font-serif text-3xl lg:text-4xl font-bold text-white leading-tight [text-wrap:balance]">
                Energi Emas: 2 Persimpangan, Kemuliaan Independen, Matriks
                Pertempuran
              </h1>
              <div className="tbi-gold-hairline w-24" />
              <p
                className={`tbi-reading-prose text-slate-200 text-sm lg:text-base leading-relaxed ${
                  allowDropCap ? 'tbi-editorial-dropcap-dark' : ''
                }`}
                style={getFormattedTextStyle(textFormat)}
              >
                Tiga pilar strategis <strong>Energi Emas</strong> di dalam
                Sanctum <em>The Brothers Influence</em>. Klik setiap kartu pilar
                untuk mendalami prinsip inti sekaligus membaca esai kajiannya
                secara utuh.
              </p>
            </div>

            {/* Filter Pilar Energi Emas */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedEnergiPillarId('all')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedEnergiPillarId === 'all'
                    ? 'bg-[#D4AF37] text-[#0B1942] font-bold shadow-sm'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/15'
                }`}
              >
                Semua Pilar Energi Emas ({energiEmasPillars.length})
              </button>
              {energiEmasPillars.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedEnergiPillarId(pillar.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    selectedEnergiPillarId === pillar.id
                      ? 'bg-[#D4AF37] text-[#0B1942] font-bold shadow-sm'
                      : 'bg-white/10 text-white hover:bg-white/20 border border-white/15'
                  }`}
                >
                  {idx % 3 === 0 ? (
                    <Compass className="w-3.5 h-3.5" />
                  ) : idx % 3 === 1 ? (
                    <Award className="w-3.5 h-3.5" />
                  ) : (
                    <Shield className="w-3.5 h-3.5" />
                  )}
                  <span>{pillar.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Katalog Kartu Pilar Energi Emas (Mobile 1-col / PC 3-col) */}
          {filteredEnergiPillars.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200/80 p-10 text-center space-y-2 shadow-sm">
              <p className="font-serif text-lg font-bold text-[#0B1942]">
                Belum ada pilar Energi Emas
              </p>
              <p className="text-sm text-slate-600">
                Pendiri dapat menambahkan pilar Energi Emas melalui Dasbor
                Pendiri.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
              {filteredEnergiPillars.map((pillar, idx) =>
                renderEnergiEmasCard(pillar, idx)
              )}
            </div>
          )}
        </div>
      )}

      <BetaReadingJourneyBar
        currentView="golden-dawn"
        currentStepIndex={4}
        currentStepTitle={`Golden Dawn · ${activeSubmenuMeta.label}`}
        fontScale={fontScale}
        onChangeFontScale={onChangeFontScale}
        relatedItems={GOLDEN_DAWN_SUBMENU.map((item) => ({
          label: item.label,
          active: activeSubmenu === item.id,
          onClick: () => {
            onSelectSubmenu(item.id);
            scrollToTop();
          },
        }))}
        prevTarget={{
          label: 'Kembali: Kapsul Waktu',
          onClick: () =>
            onNavigatePublicTarget
              ? onNavigatePublicTarget('kapsul-waktu', 'apa-itu-kapsul-waktu')
              : onBackToBeranda(),
        }}
        nextTarget={
          onNavigatePublicTarget
            ? {
                label: 'Lanjut: Donatur Abadi (Tahap 5)',
                onClick: () =>
                  onNavigatePublicTarget('donatur-abadi', 'profil-donatur'),
              }
            : undefined
        }
      />
    </div>
  );
};
