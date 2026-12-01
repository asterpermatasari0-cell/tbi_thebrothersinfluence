import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Crown,
  FileText,
  Flame,
  HeartHandshake,
  History,
  ScrollText,
  Search,
  ShieldCheck,
  Sparkles,
  X,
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
  filterEndowmentDonors,
  filterManuscriptDonors,
  getDonaturManuscriptPdfPageContent,
  getEndowmentDonorPagesList,
  getManuscriptDonorPagesList,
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
  onNavigatePublicTarget?: (view: MainViewMode, subTarget?: string) => void;
  fontScale?: number;
  onChangeFontScale?: (scale: number) => void;
}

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
  onNavigatePublicTarget,
  fontScale = 1,
  onChangeFontScale,
}) => {
  // Profil Donatur (Riwayat Dana Abadi) filters
  const [donorQuery, setDonorQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState<'Semua' | DonorEndowmentTier>('Semua');

  // Donatur Naskah (Riwayat Naskah) filters & PDF modal
  const [manuscriptQuery, setManuscriptQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ManuscriptArchiveCategory>(
    'Semua'
  );
  const [activeManuscriptModal, setActiveManuscriptModal] =
    useState<ManuscriptDonorEntry | null>(null);
  const [manuscriptPdfPage, setManuscriptPdfPage] = useState<number>(1);
  const [readManuscriptIds, setReadManuscriptIds] = useState<number[]>([]);

  // Penutup ceremonial tribute interaction
  const [lanternHonoredCount, setLanternHonoredCount] = useState<number>(108);
  const [hasSignedTribute, setHasSignedTribute] = useState<boolean>(false);

  // Inline multi-page card state
  const [donorCardPageMap, setDonorCardPageMap] = useState<Record<number, number>>({});
  const [msCardPageMap, setMsCardPageMap] = useState<Record<number, number>>({});

  useEffect(() => {
    if (!activeManuscriptModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveManuscriptModal(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeManuscriptModal]);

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

  const openManuscriptReader = (entry: ManuscriptDonorEntry, initialPage = 1) => {
    setActiveManuscriptModal(entry);
    setManuscriptPdfPage(Math.min(Math.max(1, initialPage), entry.pdfTotalPages || 100));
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

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0F172A] pb-24">
      {/* Sticky Top Submenu Rail */}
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
              <div className="hidden lg:flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#141888]">
                <Crown className="w-4 h-4 text-[#C59B27]" />
                <span>Donatur Abadi · {activeSubmenuMeta.code}</span>
              </div>
            </div>

            {/* Submenu Tabs */}
            <div
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full min-w-0 pb-0.5 sm:pb-0"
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
                    onClick={() => onSelectSubmenu(item.id)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#141888] text-amber-300 shadow-sm border border-amber-400/50'
                        : 'bg-white text-slate-700 hover:bg-amber-50/80 hover:text-[#141888] border border-slate-200/90'
                    }`}
                  >
                    <span className="text-[10px] font-mono opacity-75">{item.code}</span>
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

      {/* =====================================================================
          HALAMAN 1: RIWAYAT DANA ABADI (ENDOWMENT HISTORY) — PROFIL DONATUR
         ===================================================================== */}
      {activeSubmenu === 'profil-donatur' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
          {/* Hero Section */}
          <section className="rounded-2xl overflow-hidden border border-amber-500/30 bg-gradient-to-br from-[#0B0F4C] via-[#141888] to-[#1E1B4B] text-white shadow-xl p-8 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-mono uppercase tracking-widest">
                  <Award className="w-3.5 h-3.5" />
                  <span>Donatur Abadi (Eternal Donors) · Riwayat Dana Abadi (Endowment History)</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                  Profil Donatur
                </h1>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  Halaman kehormatan yang merekam <strong>Riwayat Dana Abadi (Endowment History)</strong>{' '}
                  para dermawan, wali keilmuan, dan pelindung gerbang literasi yang memastikan
                  Sanctum <em>The Brothers Influence</em> terus menerangi generasi pembelajar.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 shrink-0">
                <div className="p-4 rounded-xl bg-white/10 border border-amber-400/30 backdrop-blur-sm">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
                    Donatur Tercatat
                  </div>
                  <div className="font-serif text-2xl font-bold text-white mt-0.5">
                    {endowmentDonors.length} Wali Abadi
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-white/10 border border-amber-400/30 backdrop-blur-sm">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
                    Mandat Dana
                  </div>
                  <div className="font-serif text-2xl font-bold text-white mt-0.5">
                    100 Tahun+
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Filter & Search Bar */}
          <section className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter Tingkat Donatur Abadi">
              {ENDOWMENT_TIER_OPTIONS.map((tier) => (
                <button
                  key={tier}
                  type="button"
                  role="tab"
                  aria-selected={selectedTier === tier}
                  onClick={() => setSelectedTier(tier)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    selectedTier === tier
                      ? 'bg-[#141888] text-amber-300 shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-amber-50'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={donorQuery}
                onChange={(e) => setDonorQuery(e.target.value)}
                placeholder="Cari nama donatur atau dana abadi..."
                aria-label="Cari profil donatur atau riwayat dana abadi"
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 bg-[#FAF9F5] text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#141888]/30"
              />
            </div>
          </section>

          {/* Donor Profiles Grid */}
          {filteredDonors.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
              <p className="font-serif text-lg font-bold text-slate-800">
                Profil donatur tidak ditemukan
              </p>
              <p className="text-sm text-slate-600">
                Tidak ada entri Riwayat Dana Abadi yang cocok dengan kata kunci atau filter tier Anda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDonorQuery('');
                  setSelectedTier('Semua');
                }}
                className="px-4 py-2 rounded-xl bg-[#141888] text-amber-300 text-xs font-semibold cursor-pointer"
              >
                Tampilkan Semua Profil Donatur
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              {filteredDonors.map((donor) => (
                <article
                  key={donor.id}
                  className="rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-col sm:flex-row gap-5 p-6 border-b border-slate-100 bg-gradient-to-r from-[#FAF9F5] to-white">
                      <div className="relative w-full sm:w-32 h-36 sm:h-32 rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-amber-500/30">
                        <ResilientImage
                          src={donor.portrait}
                          alt={donor.name}
                          fallbackLabel={donor.code}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-2 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded bg-[#141888] text-amber-300 text-[10px] font-mono uppercase tracking-wider font-semibold">
                            {donor.tier}
                          </span>
                          <span className="text-[11px] font-mono text-slate-500">{donor.code}</span>
                        </div>
                        <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900">
                          {donor.name}
                        </h2>
                        <p className="text-xs font-semibold text-indigo-900">{donor.titleRole}</p>
                        <div className="text-xs text-amber-800 font-mono">
                          Masa Dana Abadi: {donor.endowmentYear}
                        </div>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-1">
                        <div className="text-[10px] font-mono uppercase tracking-widest text-amber-900 font-bold">
                          Riwayat Dana Abadi (Endowment History)
                        </div>
                        <div className="font-serif text-sm font-bold text-slate-900">
                          {donor.endowmentFund}
                        </div>
                        <p className="text-xs text-slate-700">{donor.legacyContribution}</p>
                      </div>

                      {(() => {
                        const bioPages = getEndowmentDonorPagesList(donor);
                        const safeBioPage = Math.min(
                          Math.max(1, donorCardPageMap[donor.id] ?? 1),
                          bioPages.length
                        );
                        return (
                          <div className="space-y-3">
                            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                              {bioPages[safeBioPage - 1] ?? donor.biography}
                            </p>
                            <SanctumPaginationBar
                              currentPage={safeBioPage}
                              totalPages={bioPages.length}
                              onPageChange={(p) =>
                                setDonorCardPageMap((prev) => ({
                                  ...prev,
                                  [donor.id]: p,
                                }))
                              }
                              compact
                            />
                          </div>
                        );
                      })()}

                      <blockquote className="pl-3.5 border-l-2 border-[#C59B27] italic text-xs sm:text-sm text-slate-600">
                        “{donor.motto}”
                      </blockquote>

                      <div className="space-y-2 pt-1">
                        <div className="text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold flex items-center gap-1.5">
                          <History className="w-3.5 h-3.5 text-[#141888]" />
                          <span>Jejak Kronologis Dana Abadi:</span>
                        </div>
                        <ul className="space-y-1.5">
                          {donor.milestones.map((ms, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                            >
                              <span className="w-4 h-4 rounded-full bg-[#141888]/10 text-[#141888] font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                                {idx + 1}
                              </span>
                              <span>{ms}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Cross-navigation footer bar */}
          <div className="rounded-2xl bg-[#1E1B4B] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-amber-400/30">
            <div className="space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-widest text-amber-300">
                Navigasi Donatur Abadi Berikutnya
              </div>
              <p className="font-serif text-lg sm:text-xl font-bold">
                Jelajahi Halaman Donatur Naskah & Penutup Penjaga Gerbang Lentera Esoteris
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onSelectSubmenu('donatur-naskah')}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 cursor-pointer"
              >
                Buka Donatur Naskah
              </button>
              <button
                type="button"
                onClick={() => onSelectSubmenu('penutup')}
                className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold cursor-pointer"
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
          {/* Hero Section */}
          <section className="rounded-2xl overflow-hidden border border-amber-500/30 bg-gradient-to-br from-[#0B0F4C] via-[#1E1B4B] to-[#0F172A] text-white shadow-xl p-8 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-mono uppercase tracking-widest">
                  <ScrollText className="w-3.5 h-3.5" />
                  <span>Donatur Abadi (Eternal Donors) · Riwayat Naskah (Manuscript History)</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                  Donatur Naskah
                </h1>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  Halaman arsip <strong>Riwayat Naskah (Manuscript History)</strong> yang
                  mendokumentasikan manuskrip-manuskrip langka, asal-usul historis (provenans),
                  riwayat restorasi, serta nama para <strong>Donatur Naskah</strong> yang
                  menghibahkannya ke Sanctum <em>The Brothers Influence</em>.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/10 border border-amber-400/30 backdrop-blur-sm shrink-0">
                <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
                  Koleksi Naskah Hibah · {readManuscriptIds.length}/{manuscriptDonors.length} Dikaji
                </div>
                <div className="font-serif text-2xl font-bold text-white mt-0.5">
                  {manuscriptDonors.length} Manuskrip Abadi
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Digitalisasi PDF Halaman 1 dari 100
                </div>
              </div>
            </div>
          </section>

          {/* Filter & Search Bar */}
          <section className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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
                      ? 'bg-[#141888] text-amber-300 shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-amber-50'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={manuscriptQuery}
                onChange={(e) => setManuscriptQuery(e.target.value)}
                placeholder="Cari judul naskah, kode, atau donatur..."
                aria-label="Cari riwayat naskah atau nama donatur naskah"
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 bg-[#FAF9F5] text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#141888]/30"
              />
            </div>
          </section>

          {/* Manuscript Donor Cards */}
          {filteredManuscripts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
              <p className="font-serif text-lg font-bold text-slate-800">
                Riwayat naskah tidak ditemukan
              </p>
              <p className="text-sm text-slate-600">
                Tidak ada naskah yang sesuai dengan pencarian atau kategori yang dipilih.
              </p>
              <button
                type="button"
                onClick={() => {
                  setManuscriptQuery('');
                  setSelectedCategory('Semua');
                }}
                className="px-4 py-2 rounded-xl bg-[#141888] text-amber-300 text-xs font-semibold cursor-pointer"
              >
                Tampilkan Semua Naskah
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {filteredManuscripts.map((entry) => {
                const isRead = readManuscriptIds.includes(entry.id);
                return (
                  <article
                    key={entry.id}
                    className="rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-52 bg-slate-900 overflow-hidden">
                        <ResilientImage
                          src={entry.coverImage}
                          alt={entry.manuscriptTitle}
                          fallbackLabel={entry.accessionCode}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                        <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-slate-950/85 border border-amber-400/40 text-amber-300 text-[10px] font-mono uppercase tracking-wider">
                          {entry.accessionCode} · {entry.category}
                        </div>
                        {isRead && (
                          <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-emerald-900/90 border border-emerald-400/40 text-emerald-200 text-[10px] font-mono flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Telah Dikaji</span>
                          </div>
                        )}
                        <div className="absolute bottom-3 left-4 right-4 text-white">
                          <div className="text-[11px] font-mono text-amber-300">
                            Donatur Naskah: {entry.donorName}
                          </div>
                          <h2 className="font-serif text-lg sm:text-xl font-bold leading-snug mt-0.5">
                            {entry.manuscriptTitle}
                          </h2>
                        </div>
                      </div>

                      <div className="p-6 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                          <div className="p-2.5 rounded-lg bg-[#FAF9F5] border border-slate-200">
                            <span className="text-[10px] font-mono uppercase text-slate-500 block">
                              Asal & Masa Naskah
                            </span>
                            <span className="font-semibold text-slate-800">{entry.originEra}</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-[#FAF9F5] border border-slate-200">
                            <span className="text-[10px] font-mono uppercase text-slate-500 block">
                              Tanggal Hibah & Status
                            </span>
                            <span className="font-semibold text-slate-800">
                              {entry.donatedDate} · {entry.conditionStatus}
                            </span>
                          </div>
                        </div>

                        {(() => {
                          const msPages = getManuscriptDonorPagesList(entry);
                          const safeMsPage = Math.min(
                            Math.max(1, msCardPageMap[entry.id] ?? 1),
                            msPages.length
                          );
                          return (
                            <div className="space-y-3">
                              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                                {msPages[safeMsPage - 1] ?? entry.provenanceSummary}
                              </p>
                              <SanctumPaginationBar
                                currentPage={safeMsPage}
                                totalPages={msPages.length}
                                onPageChange={(p) =>
                                  setMsCardPageMap((prev) => ({
                                    ...prev,
                                    [entry.id]: p,
                                  }))
                                }
                                compact
                              />
                            </div>
                          );
                        })()}

                        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                          <div className="text-xs font-mono uppercase tracking-wider text-[#141888] font-semibold">
                            Riwayat Restorasi & Konservasi Naskah:
                          </div>
                          <ul className="space-y-1.5">
                            {entry.restorationHistory.map((step, i) => (
                              <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                                <span className="text-amber-700 font-bold">•</span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openManuscriptReader(entry, 1)}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-[#141888] hover:bg-[#0B0F4C] text-amber-300 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Baca Naskah (Halaman 1 dari {entry.pdfTotalPages})</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleManuscriptRead(entry.id)}
                        aria-label={`Tandai naskah ${entry.manuscriptTitle} telah dibaca`}
                        className={`px-3 py-2.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                          isRead
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600'
                        }`}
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
          HALAMAN 3: PENUTUP — UCAPAN TERIMA KASIH KEPADA PARA PENJAGA GERBANG LENTERA ESOTERIS
         ===================================================================== */}
      {activeSubmenu === 'penutup' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
          <section className="rounded-3xl overflow-hidden border border-amber-500/40 bg-gradient-to-b from-[#0B0F4C] via-[#141888] to-[#1E1B4B] text-white shadow-2xl p-8 sm:p-12 space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-mono uppercase tracking-widest">
                <Flame className="w-4 h-4" />
                <span>{closingTribute.eyebrow}</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white">
                {closingTribute.title}
              </h1>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                {closingTribute.subtitle}
              </p>
            </div>

            <blockquote className="max-w-3xl mx-auto p-6 sm:p-8 rounded-2xl bg-white/10 border border-amber-400/35 backdrop-blur-sm text-center font-serif italic text-base sm:text-lg text-amber-100 leading-relaxed">
              {closingTribute.dedicationQuote}
            </blockquote>

            <div className="max-w-3xl mx-auto space-y-4 text-slate-100 text-sm sm:text-base leading-relaxed">
              {closingTribute.tributeParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Roll of Honor: Para Penjaga Gerbang Lentera Esoteris */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {closingTribute.honoredGatekeepers.map((gk, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-950/45 border border-amber-400/30 space-y-2"
                >
                  <div className="flex items-center gap-2 text-amber-300 text-[11px] font-mono uppercase tracking-wider font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>{gk.role}</span>
                  </div>
                  <h2 className="font-serif text-base font-bold text-white">{gk.names}</h2>
                  <p className="text-xs text-slate-300 leading-relaxed">{gk.tribute}</p>
                </div>
              ))}
            </div>

            {/* Interactive Closing Tribute Button */}
            <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-amber-200">
                <Sparkles className="w-5 h-5 text-amber-300 shrink-0" />
                <span>
                  Piagam Penghormatan Lentera Esoteris telah ditandatangani oleh{' '}
                  <strong className="text-white">{lanternHonoredCount}</strong> pembelajar Sanctum.
                </span>
              </div>

              <button
                type="button"
                onClick={handleHonorGatekeepers}
                disabled={hasSignedTribute}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
                  hasSignedTribute
                    ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 cursor-default'
                    : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-lg cursor-pointer'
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
          </section>

          {/* Back links */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onSelectSubmenu('profil-donatur')}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-800 cursor-pointer"
            >
              Kembali ke Profil Donatur (Riwayat Dana Abadi)
            </button>
            <button
              type="button"
              onClick={() => onSelectSubmenu('donatur-naskah')}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-800 cursor-pointer"
            >
              Buka Donatur Naskah (Riwayat Naskah)
            </button>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL PEMBACA NASKAH HIBAH (HALAMAN 1 DARI 100)
         ===================================================================== */}
      {activeManuscriptModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`Baca Naskah ${activeManuscriptModal.manuscriptTitle}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveManuscriptModal(null);
            }
          }}
        >
          <div className="bg-[#FDFCF7] border border-amber-500/40 rounded-t-3xl sm:rounded-2xl max-w-4xl w-full max-h-[94vh] sm:max-h-[90vh] overflow-hidden shadow-2xl sm:my-8">
            <div className="bg-[#141888] text-white px-4 sm:px-6 py-4 flex items-center justify-between gap-3 border-b border-amber-400/30">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-5 h-5 text-amber-300 shrink-0" />
                <div className="truncate">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-amber-300">
                    Riwayat Naskah · {activeManuscriptModal.accessionCode} · Hal.{' '}
                    {manuscriptPdfPage} dari {activeManuscriptModal.pdfTotalPages}
                  </div>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-white truncate">
                    {activeManuscriptModal.manuscriptTitle}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveManuscriptModal(null)}
                aria-label="Tutup Pembaca Naskah"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {(() => {
              const pdfData = getDonaturManuscriptPdfPageContent(
                activeManuscriptModal,
                manuscriptPdfPage
              );
              const isManuscriptRead = readManuscriptIds.includes(activeManuscriptModal.id);
              return (
                <div className="p-4 sm:p-8 space-y-5 sm:space-y-6 max-h-[82vh] overflow-y-auto">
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
                          onClick={() => setManuscriptPdfPage(p)}
                          className={`min-h-[36px] px-2.5 py-1 rounded text-xs font-mono whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            pdfData.currentPage === p
                              ? 'bg-[#141888] text-amber-300 font-bold'
                              : 'bg-white border border-slate-300 text-slate-700 hover:bg-amber-50'
                          }`}
                        >
                          Hal. {p}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <label
                        htmlFor="manuscriptModalPageInput"
                        className="text-xs font-mono font-semibold text-slate-700"
                      >
                        Halaman PDF:
                      </label>
                      <input
                        id="manuscriptModalPageInput"
                        type="number"
                        min={1}
                        max={pdfData.totalPages}
                        value={pdfData.currentPage}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          if (!Number.isNaN(val)) {
                            setManuscriptPdfPage(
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

                  <div className="p-4 sm:p-8 rounded-2xl bg-white border border-amber-500/30 shadow-inner space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                      <span className="text-xs font-mono uppercase tracking-wider text-indigo-950 font-bold">
                        {pdfData.heading}
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-amber-500/15 text-amber-900 text-xs font-mono font-semibold">
                        Halaman {pdfData.currentPage} dari {pdfData.totalPages}
                      </span>
                    </div>
                    <p className="tbi-reading-prose text-slate-800 font-serif">
                      {pdfData.body}
                    </p>
                    <div className="pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-500">
                      {pdfData.footnote}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={pdfData.currentPage <= 1}
                        onClick={() => setManuscriptPdfPage((p) => Math.max(1, p - 1))}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-semibold text-slate-800 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Halaman Sebelumnya
                      </button>

                      <button
                        type="button"
                        disabled={pdfData.currentPage >= pdfData.totalPages}
                        onClick={() =>
                          setManuscriptPdfPage((p) => Math.min(pdfData.totalPages, p + 1))
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#141888] hover:bg-[#0B0F4C] disabled:opacity-40 text-xs font-semibold text-amber-300 cursor-pointer"
                      >
                        Halaman Selanjutnya ({Math.min(pdfData.totalPages, pdfData.currentPage + 1)}/
                        {pdfData.totalPages})
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleManuscriptRead(activeManuscriptModal.id)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          isManuscriptRead
                            ? 'bg-emerald-700 text-white'
                            : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {isManuscriptRead ? 'Telah Dikaji' : 'Tandai Telah Dikaji'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveManuscriptModal(null)}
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
        currentView="donatur-abadi"
        currentStepIndex={5}
        currentStepTitle={`Donatur Abadi · ${activeSubmenuMeta.pageTitle}`}
        fontScale={fontScale}
        onChangeFontScale={onChangeFontScale}
        relatedItems={DONATUR_ABADI_SUBMENU.map((item) => ({
          label: item.pageTitle,
          active: activeSubmenu === item.id,
          onClick: () => onSelectSubmenu(item.id),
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
