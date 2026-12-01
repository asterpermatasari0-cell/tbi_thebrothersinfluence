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
  FileText,
  X,
  CheckCircle2,
  Layers,
  Image as ImageIcon,
  Crown,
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
  getGoldenDawnBlogPdfPageContent,
  getGoldenDawnItemPagesList,
  getGoldenDawnVideoPagesList,
  getEnergiEmasPagesList,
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
}) => {
  // Blog PDF Modal state (Halaman 1 dari 100)
  const [selectedBlogModal, setSelectedBlogModal] = useState<GoldenDawnConceptBlogItem | null>(
    null
  );
  const [blogPdfPage, setBlogPdfPage] = useState<number>(1);
  const [readBlogIds, setReadBlogIds] = useState<number[]>([]);

  // Media Video 1-100+ state
  const [activeVideoEpisode, setActiveVideoEpisode] = useState<number>(1);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);
  const [videoProgress, setVideoProgress] = useState<number>(28);
  const [videoRangePage, setVideoRangePage] = useState<number>(0);
  const [watchedVideoEpisodes, setWatchedVideoEpisodes] = useState<number[]>([]);

  // Energi Emas filter state
  const [selectedEnergiPillarId, setSelectedEnergiPillarId] = useState<'all' | string>('all');

  // Inline multi-page card state
  const [gdCardPageMap, setGdCardPageMap] = useState<Record<number, number>>({});
  const [videoDescPage, setVideoDescPage] = useState<number>(1);
  const [eeCardPageMap, setEeCardPageMap] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!selectedBlogModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedBlogModal(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedBlogModal]);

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

  const openBlogReader = (blog: GoldenDawnConceptBlogItem, initialPage = 1) => {
    setSelectedBlogModal(blog);
    setBlogPdfPage(Math.min(Math.max(1, initialPage), blog.pdfTotalPages || 100));
  };

  const toggleReadBlog = (id: number) => {
    setReadBlogIds((prev) =>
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
  const effectiveActiveEpisode = visibleVideoEpisodes.includes(activeVideoEpisode)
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
  const currentEpisodeIndex = visibleVideoEpisodes.indexOf(effectiveActiveEpisode);
  const prevEpisodeNum =
    currentEpisodeIndex > 0 ? visibleVideoEpisodes[currentEpisodeIndex - 1] : null;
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
    GOLDEN_DAWN_SUBMENU.find((item) => item.id === activeSubmenu) || GOLDEN_DAWN_SUBMENU[0];

  const filteredEnergiPillars =
    selectedEnergiPillarId === 'all'
      ? energiEmasPillars
      : energiEmasPillars.filter((p) => p.id === selectedEnergiPillarId);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0F172A] pb-24">
      {/* Top Submenu Navigation Rail — Setiap opsi submenu memiliki halaman webnya sendiri */}
      <div className="sticky top-16 sm:top-20 z-30 bg-[#FDFCF7]/95 backdrop-blur-md border-b border-amber-500/25 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-3">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2 sm:gap-3">
            <div className="hidden sm:flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onBackToBeranda}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-700" />
                Beranda Sanctum
              </button>
              {onOpenFounderDashboard && (
                <button
                  type="button"
                  onClick={onOpenFounderDashboard}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B0F4C] hover:bg-[#141888] text-amber-300 text-xs font-bold transition-colors cursor-pointer"
                >
                  <Crown className="w-3.5 h-3.5" />
                  <span>Kelola di Dasbor Pendiri</span>
                </button>
              )}
              <div className="hidden lg:flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-800">
                <Sun className="w-4 h-4 text-amber-600" />
                <span>Golden Dawn · {activeSubmenuMeta.code}</span>
              </div>
            </div>

            {/* Submenu Tabs */}
            <div
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full min-w-0 pb-0.5 sm:pb-0"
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
                    onClick={() => onSelectSubmenu(item.id)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#1E1B4B] text-amber-300 shadow-sm border border-amber-400/50'
                        : 'bg-white text-slate-700 hover:bg-amber-50/80 hover:text-amber-900 border border-slate-200/90'
                    }`}
                  >
                    <span className="text-[10px] font-mono opacity-75">{item.code}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          HALAMAN WEB 1: APA ITU GOLDEN DAWN? & MATERI KONSEP BLOG
         ===================================================================== */}
      {activeSubmenu === 'apa-itu-golden-dawn' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
          {/* Hero Card: Apa Itu Golden Dawn? */}
          <section className="relative rounded-2xl overflow-hidden border border-amber-500/30 bg-gradient-to-br from-[#1E1B4B] via-[#172554] to-[#0F172A] text-white shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-mono uppercase tracking-widest">
                    <Sun className="w-3.5 h-3.5" />
                    <span>Halaman Web 01 · Apa Itu Golden Dawn?</span>
                  </div>
                  <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                    Apa Itu Golden Dawn?
                  </h1>
                  <p
                    className="text-slate-200 leading-relaxed text-base sm:text-lg"
                    style={getFormattedTextStyle(textFormat)}
                  >
                    <strong>Golden Dawn</strong> (Fajar Keemasan) di dalam Sanctum{' '}
                    <em>The Brothers Influence</em> adalah ruang kurikulum pencerahan intelektual,
                    visual, dan strategis yang memadukan <strong>Materi Konsep Blog</strong>,
                    kajian simbolik <strong>Golden Dawn (Gambar, Judul, Deskripsi)</strong>, arsip{' '}
                    <strong>Media Video (1–100)</strong>, serta penguasaan{' '}
                    <strong>Energi Emas</strong> melalui tiga pilar utama:{' '}
                    <em>2 Persimpangan</em>, <em>Kemuliaan Independen</em>, dan{' '}
                    <em>Matriks Pertempuran</em>.
                  </p>
                </div>

                {/* Ringkasan Struktur Materi Konsep Blog */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-4 rounded-xl bg-white/10 border border-amber-400/25 backdrop-blur-sm">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300 mb-1">
                      01 · Golden Dawn
                    </div>
                    <div className="font-serif font-semibold text-sm text-white">
                      Gambar, Judul, Deskripsi
                    </div>
                    <p className="text-xs text-slate-300 mt-1">
                      6 Materi Konsep Blog visual & naskah PDF Halaman 1 dari 100.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/10 border border-amber-400/25 backdrop-blur-sm">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300 mb-1">
                      02 · Media Video
                    </div>
                    <div className="font-serif font-semibold text-sm text-white">
                      Video, Judul, Deskripsi · 1–100
                    </div>
                    <p className="text-xs text-slate-300 mt-1">
                      100 Episode Media Video terstruktur beserta ulasan konsep blog.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/10 border border-amber-400/25 backdrop-blur-sm">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300 mb-1">
                      03 · Energi Emas
                    </div>
                    <div className="font-serif font-semibold text-sm text-white">
                      2 Persimpangan · Kemuliaan Independen · Matriks Pertempuran
                    </div>
                    <p className="text-xs text-slate-300 mt-1">
                      Tiga pilar kedaulatan kesadaran dan strategi penguasaan diri.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openBlogReader(primaryGoldenDawnBlog, 1)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    Baca Materi Konsep Blog (Halaman 1 dari 100)
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectSubmenu('golden-dawn')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium text-xs transition-all cursor-pointer"
                  >
                    Buka Halaman Golden Dawn
                    <ChevronRight className="w-4 h-4 text-amber-300" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full bg-slate-900">
                <ResilientImage
                  src={primaryGoldenDawnBlog.image}
                  alt="Apa Itu Golden Dawn"
                  fallbackLabel="Golden Dawn"
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#172554]/90 lg:to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-slate-950/85 border border-amber-400/30 backdrop-blur-md">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-amber-300">
                    Arsip Konseptual Golden Dawn
                  </div>
                  <div className="font-serif text-sm font-semibold text-white mt-0.5">
                    Materi Konsep Blog · Halaman PDF 1 dari 100
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    Setiap opsi submenu memiliki halaman webnya sendiri yang dapat dijelajahi secara
                    mandiri.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Portal Dedikasi: Setiap Opsi Submenu Memiliki Halaman Webnya Sendiri */}
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-amber-700 font-semibold">
                  Materi Konsep Blog · Struktur Kurikulum Golden Dawn
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                  3 Pilar Utama Materi Konsep Blog Golden Dawn
                </h2>
              </div>
              <span className="text-xs text-slate-600 font-medium">
                Klik salah satu kartu di bawah untuk membuka halaman web khusus masing-masing submenu
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Golden Dawn */}
              <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-44 overflow-hidden relative bg-slate-900">
                    <ResilientImage
                      src={primaryGoldenDawnBlog.image}
                      alt="Golden Dawn: Gambar, Judul, Deskripsi"
                      fallbackLabel="GD-01 · Golden Dawn"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-slate-950/80 text-amber-300 text-[10px] font-mono uppercase tracking-wider border border-amber-400/30">
                      Halaman Web · GD-01
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-700 font-semibold">
                      <ImageIcon className="w-4 h-4" />
                      <span>Golden Dawn</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-slate-900">
                      Golden Dawn: Gambar, Judul, Deskripsi
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Menyajikan koleksi Materi Konsep Blog Golden Dawn lengkap dengan{' '}
                      <strong>Gambar</strong> simbolis, <strong>Judul</strong> terstandarisasi,{' '}
                      <strong>Deskripsi</strong> filosofis, serta pembaca PDF Halaman 1 dari 100.
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectSubmenu('golden-dawn')}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#1E1B4B] hover:bg-indigo-900 text-amber-300 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Buka Halaman Golden Dawn</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Card 2: Media Video 1-100 */}
              <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-44 overflow-hidden relative bg-slate-900">
                    <ResilientImage
                      src={secondaryGoldenDawnBlog.image}
                      alt="Media Video: Video, Judul, Deskripsi 1-100"
                      fallbackLabel="GD-02 · Media Video"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-slate-950/80 text-amber-300 text-[10px] font-mono uppercase tracking-wider border border-amber-400/30">
                      Halaman Web · GD-02
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-700 font-semibold">
                      <Video className="w-4 h-4" />
                      <span>Media Video (1–100)</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-slate-900">
                      Media Video: Video, Judul, Deskripsi. 1–100
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Halaman khusus pemutar <strong>Video</strong> interaktif yang memuat{' '}
                      <strong>Judul</strong> dan <strong>Deskripsi</strong> terperinci untuk{' '}
                      <strong>Episode 1 hingga 100</strong> dalam kurikulum Golden Dawn.
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectSubmenu('media-video')}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#1E1B4B] hover:bg-indigo-900 text-amber-300 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Buka Halaman Media Video (1–100)</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Card 3: Energi Emas */}
              <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-44 overflow-hidden relative bg-slate-900">
                    <ResilientImage
                      src={tertiaryGoldenDawnBlog.image}
                      alt="Energi Emas: 2 Persimpangan, Kemuliaan Independen, Matriks Pertempuran"
                      fallbackLabel="GD-03 · Energi Emas"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-slate-950/80 text-amber-300 text-[10px] font-mono uppercase tracking-wider border border-amber-400/30">
                      Halaman Web · GD-03
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-700 font-semibold">
                      <Sparkles className="w-4 h-4" />
                      <span>Energi Emas</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-slate-900">
                      Energi Emas: 2 Persimpangan, Kemuliaan Independen, Matriks Pertempuran
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Halaman khusus tiga pilar <strong>Energi Emas</strong>:{' '}
                      <strong>2 Persimpangan</strong>, <strong>Kemuliaan Independen</strong>, dan{' '}
                      <strong>Matriks Pertempuran</strong> beserta Konsep Blog (Halaman 1–100).
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectSubmenu('energi-emas')}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#1E1B4B] hover:bg-indigo-900 text-amber-300 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Buka Halaman Energi Emas</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Daftar Materi Konsep Blog di Halaman Pengantar */}
          <section className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-amber-700 font-semibold">
                  Arsip Bacaan Utama · Materi Konsep Blog
                </span>
                <h3 className="font-serif text-2xl font-bold text-slate-900 mt-1">
                  Pengantar Materi Konsep Blog Golden Dawn
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectSubmenu('golden-dawn')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-900 hover:text-amber-700 cursor-pointer"
              >
                <span>Lihat Seluruh Galeri Golden Dawn</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {goldenDawnItems.slice(0, 4).map((blog) => (
                <div
                  key={blog.id}
                  className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl border border-slate-200 hover:border-amber-400/60 bg-[#FAF9F5] transition-all"
                >
                  <ResilientImage
                    src={blog.image}
                    alt={blog.title}
                    fallbackLabel={blog.code}
                    className="w-full sm:w-36 h-36 object-cover rounded-lg shrink-0"
                  />
                  <div className="flex flex-col justify-between space-y-3">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-amber-800 font-semibold">
                        {blog.category}
                      </div>
                      <h4 className="font-serif text-base font-bold text-slate-900 mt-0.5">
                        {blog.title}
                      </h4>
                      <p className="text-xs text-slate-600 line-clamp-2 mt-1">
                        {blog.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => openBlogReader(blog, 1)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E1B4B] hover:bg-indigo-900 text-amber-300 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Baca Blog (Halaman 1 dari 100)</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* =====================================================================
          HALAMAN WEB 2: GOLDEN DAWN (GAMBAR, JUDUL, DESKRIPSI)
         ===================================================================== */}
      {activeSubmenu === 'golden-dawn' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
          {/* Header Halaman Golden Dawn */}
          <div className="rounded-2xl bg-gradient-to-r from-[#1E1B4B] via-[#1E293B] to-[#0F172A] text-white p-8 sm:p-10 border border-amber-500/30 shadow-lg">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-mono uppercase tracking-widest">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Halaman Web 02 · Materi Konsep Blog · Golden Dawn</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Golden Dawn: Gambar, Judul, Deskripsi
              </h1>
              <p
                className="text-slate-200 text-sm sm:text-base leading-relaxed"
                style={getFormattedTextStyle(textFormat)}
              >
                Halaman web khusus untuk menelaah setiap entri <strong>Golden Dawn</strong> melalui
                tiga unsur terpadu: <strong>Gambar</strong> arketipal, <strong>Judul</strong>{' '}
                konseptual, dan <strong>Deskripsi</strong> filosofis, dilengkapi fitur{' '}
                <strong>Baca Blog (Halaman PDF 1 dari 100)</strong>.
              </p>
            </div>
          </div>

          {/* Grid Golden Dawn: Gambar, Judul, Deskripsi */}
          {goldenDawnItems.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center space-y-2">
              <p className="font-serif text-lg font-bold text-slate-900">
                Belum ada materi Konsep Blog Golden Dawn
              </p>
              <p className="text-sm text-slate-600">
                Tambahkan materi Golden Dawn melalui Dasbor Pendiri.
              </p>
            </div>
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {goldenDawnItems.map((item, idx) => {
              const isRead = readBlogIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* 1. GAMBAR */}
                    <div className="relative h-56 bg-slate-900 overflow-hidden group">
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        fallbackLabel={item.code}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-slate-950/85 border border-amber-400/40 text-amber-300 text-[10px] font-mono uppercase tracking-widest">
                        Gambar 0{idx + 1} · {item.code}
                      </div>
                      {isRead && (
                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-emerald-900/90 border border-emerald-400/40 text-emerald-200 text-[10px] font-mono flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Selesai Dibaca</span>
                        </div>
                      )}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-amber-200">
                        <span>{item.category}</span>
                        <span>PDF · 1–100 Hal.</span>
                      </div>
                    </div>

                    {/* 2. JUDUL & 3. DESKRIPSI */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                        <span>Oleh: {item.author}</span>
                        <span>{item.date}</span>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-amber-700 font-semibold">
                          Judul Konsep Blog:
                        </span>
                        <h2 className="font-serif text-xl font-bold text-slate-900 leading-snug">
                          {item.title}
                        </h2>
                      </div>

                      <div className="space-y-2 pt-1">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-semibold">
                          Deskripsi:
                        </span>
                        {(() => {
                          const itemPages = getGoldenDawnItemPagesList(item);
                          const currentGdPage = Math.min(
                            Math.max(1, gdCardPageMap[item.id] ?? 1),
                            itemPages.length
                          );
                          return (
                            <div className="space-y-3">
                              <p
                                className="text-sm text-slate-600 leading-relaxed whitespace-pre-line"
                                style={getFormattedTextStyle(textFormat)}
                              >
                                {itemPages[currentGdPage - 1] ?? item.description}
                              </p>
                              <SanctumPaginationBar
                                currentPage={currentGdPage}
                                totalPages={itemPages.length}
                                onPageChange={(p) =>
                                  setGdCardPageMap((prev) => ({
                                    ...prev,
                                    [item.id]: p,
                                  }))
                                }
                                compact
                              />
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="px-6 pb-6 pt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openBlogReader(item, 1)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#1E1B4B] hover:bg-indigo-900 text-amber-300 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Baca Blog (1–100)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleReadBlog(item.id)}
                      className={`px-3 py-2.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                        isRead
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600'
                      }`}
                      title="Tandai telah dibaca"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          )}
        </div>
      )}

      {/* =====================================================================
          HALAMAN WEB 3: MEDIA VIDEO (VIDEO, JUDUL, DESKRIPSI · 1-100)
         ===================================================================== */}
      {activeSubmenu === 'media-video' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
          {/* Header Halaman Media Video */}
          <div className="rounded-2xl bg-gradient-to-r from-[#1E1B4B] via-[#1E293B] to-[#0F172A] text-white p-8 sm:p-10 border border-amber-500/30 shadow-lg">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-3xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-mono uppercase tracking-widest">
                  <Video className="w-3.5 h-3.5" />
                  <span>Halaman Web 03 · Media Video Golden Dawn · 1–100</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                  Media Video: Video, Judul, Deskripsi (1–100)
                </h1>
                <p
                  className="text-slate-200 text-sm sm:text-base leading-relaxed"
                  style={getFormattedTextStyle(textFormat)}
                >
                  Arsip lengkap <strong>100 Media Video</strong> Golden Dawn. Setiap episode dari{' '}
                  <strong>1 hingga 100</strong> dilengkapi tayangan <strong>Video</strong>{' '}
                  konseptual, <strong>Judul</strong> kajian, dan <strong>Deskripsi</strong> materi
                  terstruktur.
                </p>
              </div>

              {/* Indikator Episode Aktif */}
              <div className="p-4 rounded-xl bg-white/10 border border-amber-400/30 backdrop-blur-sm shrink-0 text-left lg:text-right">
                <div className="text-[11px] font-mono uppercase tracking-widest text-amber-300">
                  Episode Media Video Aktif ({totalVideoEpisodes} Tersedia)
                </div>
                <div className="font-serif text-2xl font-bold text-white mt-0.5">
                  Video {currentVideo.episodeNumber} dari {Math.max(100, currentVideo.totalEpisodes)}
                </div>
                <div className="text-xs font-mono text-slate-300 mt-0.5">{currentVideo.code}</div>
              </div>
            </div>
          </div>

          {/* Main Video Player + Judul & Deskripsi Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-8 shadow-sm">
            {/* Kolom Video Player (7 cols) */}
            <div className="lg:col-span-7 min-w-0 space-y-4">
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 aspect-[4/3] sm:aspect-video shadow-lg group">
                <ResilientImage
                  src={currentVideo.videoPoster}
                  alt={currentVideo.title}
                  fallbackLabel={currentVideo.code}
                  className={`w-full h-full object-cover transition-all duration-700 ${
                    isPlayingVideo ? 'scale-105 opacity-65' : 'opacity-80'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-slate-950/40" />

                {/* Top Overlay Info */}
                <div className="absolute top-2.5 left-2.5 right-2.5 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
                  <span className="px-2.5 sm:px-3 py-1 rounded-md bg-slate-950/85 border border-amber-400/40 text-amber-300 text-[10px] sm:text-xs font-mono uppercase tracking-wider min-w-0 truncate">
                    Video {currentVideo.episodeNumber} / 100 · {currentVideo.category}
                  </span>
                  <span className="px-2 sm:px-2.5 py-1 rounded-md bg-slate-950/85 border border-white/15 text-white text-[10px] sm:text-xs font-mono shrink-0">
                    {currentVideo.duration}
                  </span>
                </div>

                {/* Center Play/Pause Button & Active Visual Presentation */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-3 py-10 sm:p-6 text-center">
                  <button
                    type="button"
                    onClick={togglePlayPauseVideo}
                    aria-label={isPlayingVideo ? 'Jeda Video' : 'Putar Video'}
                    className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 flex items-center justify-center shadow-2xl transition-transform hover:scale-105 cursor-pointer shrink-0"
                  >
                    {isPlayingVideo ? (
                      <Pause className="w-6 h-6 sm:w-8 sm:h-8 fill-current" />
                    ) : (
                      <Play className="w-6 h-6 sm:w-8 sm:h-8 fill-current ml-0.5 sm:ml-1" />
                    )}
                  </button>
                  <div className="mt-2 sm:mt-4 max-w-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-slate-950/80 border border-white/15 backdrop-blur-md">
                    <p className="text-[10px] sm:text-xs font-mono uppercase tracking-wider sm:tracking-widest text-amber-300">
                      {isPlayingVideo
                        ? `Sedang Memutar · Video ${currentVideo.episodeNumber}/100`
                        : videoProgress >= 100
                        ? `Selesai Diputar · Video ${currentVideo.episodeNumber}/100`
                        : `Siap Diputar · Video ${currentVideo.episodeNumber}/100`}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-200 mt-0.5 line-clamp-1">
                      {currentVideo.title}
                    </p>
                  </div>
                </div>

                {/* Bottom Video Scrubber Bar */}
                <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 bg-gradient-to-t from-slate-950 to-transparent">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={togglePlayPauseVideo}
                      className="text-white hover:text-amber-300 text-[11px] sm:text-xs font-mono uppercase tracking-wider cursor-pointer shrink-0"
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
                      className="flex-1 min-w-0 accent-amber-400 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
                    />
                    <span className="text-[10px] sm:text-[11px] font-mono text-amber-300 shrink-0">
                      {videoProgress}% · {currentVideo.duration}
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigasi Cepat Episode Video 1 - 100 */}
              <div className="p-4 rounded-xl bg-[#FAF9F5] border border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold">
                    Navigasi Cepat Media Video (1–100):
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {[1, 2, 3, 10, 25, 50, 75, 100].map((epNum) => (
                      <button
                        key={epNum}
                        type="button"
                        onClick={() => selectVideoEpisode(epNum)}
                        className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                          activeVideoEpisode === epNum
                            ? 'bg-[#1E1B4B] text-amber-300 font-bold'
                            : 'bg-white border border-slate-300 text-slate-700 hover:bg-amber-50'
                        }`}
                      >
                        #{epNum}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                  <button
                    type="button"
                    disabled={prevEpisodeNum === null}
                    onClick={() => prevEpisodeNum !== null && selectVideoEpisode(prevEpisodeNum)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-semibold text-slate-800 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Video Sebelumnya
                  </button>

                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="golden-dawn-video-input"
                      className="text-xs font-mono text-slate-600"
                    >
                      Pilih Video ({visibleVideoEpisodes[0] || 1}–{visibleVideoEpisodes[totalVideoEpisodes - 1] || 100}):
                    </label>
                    <input
                      id="golden-dawn-video-input"
                      type="number"
                      min={1}
                      max={Math.max(100, visibleVideoEpisodes[totalVideoEpisodes - 1] || 100)}
                      value={effectiveActiveEpisode}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        if (!Number.isNaN(val) && visibleVideoEpisodes.includes(val)) {
                          selectVideoEpisode(val);
                        }
                      }}
                      className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-mono text-center font-bold text-slate-900 bg-white"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={nextEpisodeNum === null}
                    onClick={() => nextEpisodeNum !== null && selectVideoEpisode(nextEpisodeNum)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1E1B4B] hover:bg-indigo-900 disabled:opacity-40 text-xs font-semibold text-amber-300 cursor-pointer"
                  >
                    Video Selanjutnya ({nextEpisodeNum ?? effectiveActiveEpisode})
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Kolom Judul & Deskripsi Video (5 cols) */}
            <div className="lg:col-span-5 min-w-0 flex flex-col justify-between space-y-6 bg-[#FAF9F5] p-5 sm:p-6 rounded-2xl border border-slate-200">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-amber-500/15 border border-amber-500/30 text-amber-900 text-xs font-mono font-semibold">
                    Media Video {currentVideo.episodeNumber} dari 100
                  </span>
                  <span className="text-xs font-mono text-slate-500">{currentVideo.code}</span>
                </div>

                {/* JUDUL VIDEO */}
                <div className="space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-amber-800 font-semibold">
                    Judul Media Video:
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-slate-900 leading-snug">
                    {currentVideo.title}
                  </h2>
                </div>

                {/* DESKRIPSI VIDEO */}
                <div className="space-y-2 pt-1">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-slate-500 font-semibold">
                    Deskripsi Media Video:
                  </div>
                  {(() => {
                    const vidPages = getGoldenDawnVideoPagesList(currentVideo);
                    const safeVidPage = Math.min(
                      Math.max(1, videoDescPage),
                      vidPages.length
                    );
                    return (
                      <div className="space-y-3">
                        <p
                          className="text-sm text-slate-700 leading-relaxed whitespace-pre-line"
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

                {/* Intisari Konsep Video */}
                <div className="pt-2 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold">
                    Pokok Bahasan Episode {currentVideo.episodeNumber}:
                  </div>
                  <ul className="space-y-2">
                    {currentVideo.keyTakeaways.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                      >
                        <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-900 font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                          {i + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const matchedBlog =
                      goldenDawnItems[(currentVideo.episodeNumber - 1) % Math.max(1, goldenDawnItems.length)] ||
                      GOLDEN_DAWN_ITEMS[0];
                    openBlogReader(matchedBlog, Math.min(100, currentVideo.episodeNumber));
                  }}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#1E1B4B] hover:bg-indigo-900 text-amber-300 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>
                    Buka Transkrip Konsep Blog (Halaman {currentVideo.episodeNumber} dari 100)
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleWatchedVideo(currentVideo.episodeNumber)}
                  className={`py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors cursor-pointer shrink-0 ${
                    watchedVideoEpisodes.includes(currentVideo.episodeNumber)
                      ? 'bg-emerald-700 border-emerald-700 text-white'
                      : 'bg-white border-slate-300 text-slate-800 hover:bg-amber-50'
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

          {/* Katalog Daftar Media Video 1–100+ (Per Kelompok 10 Episode) */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-amber-700 font-semibold">
                  Indeks Kurikulum Visual · {totalVideoEpisodes} Episode Aktif · {watchedVideoEpisodes.length}/{totalVideoEpisodes} Selesai Ditonton
                </div>
                <h3 className="font-serif text-2xl font-bold text-slate-900 mt-1">
                  Katalog Lengkap Media Video (1–100+)
                </h3>
              </div>

              {/* Range Tabs */}
              <div className="flex flex-wrap items-center gap-1">
                {Array.from({ length: totalVideoPages }, (_, idx) => {
                  const slice = visibleVideoEpisodes.slice(idx * 10, (idx + 1) * 10);
                  const start = slice[0] ?? idx * 10 + 1;
                  const end = slice[slice.length - 1] ?? (idx + 1) * 10;
                  const isActiveRange = safeVideoRangePage === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setVideoRangePage(idx)}
                      className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                        isActiveRange
                          ? 'bg-[#1E1B4B] text-amber-300 font-bold'
                          : 'bg-slate-100 hover:bg-amber-50 text-slate-700'
                      }`}
                    >
                      {start}–{end}
                    </button>
                  );
                })}
              </div>
            </div>

            {currentPageEpisodes.length === 0 ? (
              <p className="text-sm text-slate-600 py-6 text-center">
                Belum ada episode Media Video yang aktif. Tambahkan episode melalui Dasbor Pendiri.
              </p>
            ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentPageEpisodes.map((epNumber) => {
                const videoItem = getResolvedGoldenDawnVideoItem(epNumber, videoRegistry);
                const isSelected = effectiveActiveEpisode === epNumber;
                const isWatched = watchedVideoEpisodes.includes(epNumber);
                return (
                  <button
                    key={epNumber}
                    type="button"
                    onClick={() => selectVideoEpisode(epNumber)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-4 ${
                      isSelected
                        ? 'border-amber-500 bg-amber-50/40 shadow-sm'
                        : 'border-slate-200 bg-[#FAF9F5] hover:border-amber-400/60'
                    }`}
                  >
                    <div className="relative w-28 h-20 rounded-lg overflow-hidden bg-slate-900 shrink-0">
                      <ResilientImage
                        src={videoItem.thumbnail}
                        alt={videoItem.title}
                        fallbackLabel={`#${epNumber}`}
                        className="w-full h-full object-cover opacity-85"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-950/35">
                        <Play className="w-5 h-5 text-amber-300 fill-current" />
                      </div>
                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-slate-950/85 text-[10px] font-mono text-white">
                        #{epNumber}
                      </span>
                    </div>
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-center justify-between text-[10px] font-mono text-amber-800 gap-2">
                        <span>Video {epNumber} dari {Math.max(100, videoItem.totalEpisodes)}</span>
                        <span className="flex items-center gap-1.5">
                          {isWatched && (
                            <span className="text-emerald-700 font-bold">
                              ✓ Ditonton
                            </span>
                          )}
                          <span>{videoItem.duration}</span>
                        </span>
                      </div>
                      <h4 className="font-serif text-sm font-bold text-slate-900 line-clamp-1">
                        {videoItem.title}
                      </h4>
                      <p className="text-xs text-slate-600 line-clamp-2">{videoItem.description}</p>
                    </div>
                  </button>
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
          {/* Header Halaman Energi Emas */}
          <div className="rounded-2xl bg-gradient-to-r from-[#1E1B4B] via-[#1E293B] to-[#0F172A] text-white p-8 sm:p-10 border border-amber-500/30 shadow-lg space-y-6">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-mono uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Halaman Web 04 · Energi Emas Golden Dawn</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Energi Emas: 2 Persimpangan, Kemuliaan Independen, Matriks Pertempuran
              </h1>
              <p
                className="text-slate-200 text-sm sm:text-base leading-relaxed"
                style={getFormattedTextStyle(textFormat)}
              >
                Halaman web khusus yang membedah tiga pilar <strong>Energi Emas</strong> di dalam
                Sanctum <em>The Brothers Influence</em>: ketegasan mengambil arah di{' '}
                <strong>2 Persimpangan</strong>, kedaulatan batin dalam{' '}
                <strong>Kemuliaan Independen</strong>, serta ketangguhan eksekusi di dalam{' '}
                <strong>Matriks Pertempuran</strong>.
              </p>
            </div>

            {/* Filter Pilar Energi Emas Dinamis */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedEnergiPillarId('all')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedEnergiPillarId === 'all'
                    ? 'bg-amber-400 text-slate-950 shadow-sm'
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
                      ? 'bg-amber-400 text-slate-950 shadow-sm'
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

          {/* Daftar Pilar Energi Emas */}
          <div className="space-y-8">
            {filteredEnergiPillars.length === 0 && (
              <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center space-y-2">
                <p className="font-serif text-lg font-bold text-slate-900">
                  Belum ada pilar Energi Emas
                </p>
                <p className="text-sm text-slate-600">
                  Pendiri dapat menambahkan pilar Energi Emas melalui Dasbor Pendiri.
                </p>
              </div>
            )}
            {filteredEnergiPillars.map((pillar) => (
              <section
                key={pillar.id}
                className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 relative min-h-[260px] bg-slate-900">
                  <ResilientImage
                    src={pillar.image}
                    alt={pillar.title}
                    fallbackLabel={pillar.code}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded bg-slate-950/85 border border-amber-400/40 text-amber-300 text-xs font-mono uppercase tracking-wider">
                    {pillar.orderLabel} · {pillar.code}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="text-xs font-mono text-amber-300 uppercase tracking-wider">
                      Energi Emas · Golden Dawn
                    </div>
                    <h2 className="font-serif text-2xl font-bold mt-0.5">{pillar.title}</h2>
                  </div>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest text-amber-700 font-semibold">
                        {pillar.orderLabel}
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                        {pillar.title}
                      </h3>
                      <p className="text-sm font-medium text-indigo-950 mt-1">{pillar.subtitle}</p>
                    </div>

                    {(() => {
                      const eePages = getEnergiEmasPagesList(pillar);
                      const safeEePage = Math.min(
                        Math.max(1, eeCardPageMap[pillar.id] ?? 1),
                        eePages.length
                      );
                      return (
                        <div className="space-y-3">
                          <p
                            className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line"
                            style={getFormattedTextStyle(textFormat)}
                          >
                            {eePages[safeEePage - 1] ?? pillar.description}
                          </p>
                          <SanctumPaginationBar
                            currentPage={safeEePage}
                            totalPages={eePages.length}
                            onPageChange={(p) =>
                              setEeCardPageMap((prev) => ({
                                ...prev,
                                [pillar.id]: p,
                              }))
                            }
                            compact
                          />
                        </div>
                      );
                    })()}

                    <div className="p-4 rounded-xl bg-[#FAF9F5] border border-slate-200 space-y-2.5">
                      <div className="text-xs font-mono uppercase tracking-wider text-slate-800 font-semibold flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-amber-700" />
                        <span>Prinsip Inti {pillar.title}:</span>
                      </div>
                      <ul className="space-y-2">
                        {pillar.corePrinciples.map((principle, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                          >
                            <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-900 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
                              {i + 1}
                            </span>
                            <span>{principle}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs font-mono text-slate-500">
                      Materi Konsep Blog · Halaman PDF 1 dari 100
                    </div>
                    <button
                      type="button"
                      onClick={() => openBlogReader(pillar.blogItem, 1)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E1B4B] hover:bg-indigo-900 text-amber-300 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Baca Konsep Blog {pillar.title} (1–100)</span>
                    </button>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL PEMBACA PDF MATERI KONSEP BLOG GOLDEN DAWN (HALAMAN 1 DARI 100)
         ===================================================================== */}
      {selectedBlogModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`Baca Blog ${selectedBlogModal.title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedBlogModal(null);
            }
          }}
        >
          <div className="bg-[#FDFCF7] border border-amber-500/40 rounded-t-3xl sm:rounded-2xl max-w-4xl w-full max-h-[94vh] sm:max-h-[90vh] overflow-hidden shadow-2xl sm:my-8">
            {/* Modal Header */}
            <div className="bg-[#1E1B4B] text-white px-4 sm:px-6 py-4 flex items-center justify-between gap-3 border-b border-amber-400/30">
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <FileText className="w-5 h-5 text-amber-300 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-amber-300 truncate">
                    Baca Blog · Golden Dawn · Hal. {blogPdfPage} dari{' '}
                    {selectedBlogModal.pdfTotalPages}
                  </div>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-white truncate">
                    {selectedBlogModal.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBlogModal(null)}
                aria-label="Tutup Pembaca Blog"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            {(() => {
              const pdfData = getGoldenDawnBlogPdfPageContent(selectedBlogModal, blogPdfPage);
              const isBlogRead = readBlogIds.includes(selectedBlogModal.id);
              return (
                <div className="p-4 sm:p-8 space-y-5 sm:space-y-6 max-h-[82vh] overflow-y-auto">
                  {/* Image + Meta */}
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200">
                    <ResilientImage
                      src={selectedBlogModal.image}
                      alt={selectedBlogModal.title}
                      fallbackLabel={selectedBlogModal.code}
                      className="w-full sm:w-40 h-28 object-cover rounded-lg shrink-0"
                    />
                    <div className="space-y-1.5">
                      <div className="text-xs font-mono text-amber-800 font-semibold">
                        {selectedBlogModal.category} · {selectedBlogModal.code}
                      </div>
                      <h4 className="font-serif text-lg font-bold text-slate-900">
                        {selectedBlogModal.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {selectedBlogModal.description}
                      </p>
                    </div>
                  </div>

                  {/* Quick Jump Bar + Direct Numeric Page Input (Halaman 1 dari 100) */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-slate-100/80 px-3.5 sm:px-4 py-3 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
                      {Array.from(
                        new Set(
                          [1, 2, 3, 10, 25, 50, 75, pdfData.totalPages].filter(
                            (p) => p <= pdfData.totalPages
                          )
                        )
                      ).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setBlogPdfPage(p)}
                          className={`min-h-[36px] px-2.5 py-1 rounded text-xs font-mono whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            pdfData.currentPage === p
                              ? 'bg-[#1E1B4B] text-amber-300 font-bold'
                              : 'bg-white border border-slate-300 text-slate-700 hover:bg-amber-50'
                          }`}
                        >
                          Hal. {p}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <label
                        htmlFor="goldenDawnModalPageInput"
                        className="text-xs font-mono font-semibold text-slate-700"
                      >
                        Halaman PDF:
                      </label>
                      <input
                        id="goldenDawnModalPageInput"
                        type="number"
                        min={1}
                        max={pdfData.totalPages}
                        value={pdfData.currentPage}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          if (!Number.isNaN(val)) {
                            setBlogPdfPage(
                              Math.min(Math.max(1, val), pdfData.totalPages)
                            );
                          }
                        }}
                        className="w-16 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-mono font-bold text-slate-900 text-center bg-white"
                      />
                      <span className="text-xs font-mono text-slate-500">
                        / {pdfData.totalPages}
                      </span>
                    </div>
                  </div>

                  {/* Active PDF Page Content */}
                  <div className="p-4 sm:p-8 rounded-2xl bg-white border border-amber-500/30 shadow-inner space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                      <span className="text-xs font-mono uppercase tracking-wider text-indigo-950 font-bold">
                        {pdfData.heading}
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-amber-500/15 text-amber-900 text-xs font-mono font-semibold">
                        Halaman {pdfData.currentPage} dari {pdfData.totalPages}
                      </span>
                    </div>
                    <p
                      className="tbi-reading-prose text-slate-800 font-serif"
                      style={getFormattedTextStyle(textFormat)}
                    >
                      {pdfData.body}
                    </p>
                    <div className="pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-500">
                      {pdfData.footnote}
                    </div>
                  </div>

                  {/* Prev / Next Controls + Mark Read */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={pdfData.currentPage <= 1}
                        onClick={() => setBlogPdfPage((p) => Math.max(1, p - 1))}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-semibold text-slate-800 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Halaman Sebelumnya
                      </button>

                      <button
                        type="button"
                        disabled={pdfData.currentPage >= pdfData.totalPages}
                        onClick={() =>
                          setBlogPdfPage((p) => Math.min(pdfData.totalPages, p + 1))
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E1B4B] hover:bg-indigo-900 disabled:opacity-40 text-xs font-semibold text-amber-300 cursor-pointer"
                      >
                        Halaman Selanjutnya ({Math.min(pdfData.totalPages, pdfData.currentPage + 1)}/
                        {pdfData.totalPages})
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleReadBlog(selectedBlogModal.id)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          isBlogRead
                            ? 'bg-emerald-700 text-white'
                            : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {isBlogRead ? 'Telah Selesai Dibaca' : 'Tandai Selesai Dibaca'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedBlogModal(null)}
                        className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                      >
                        Tutup
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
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
          onClick: () => onSelectSubmenu(item.id),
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
