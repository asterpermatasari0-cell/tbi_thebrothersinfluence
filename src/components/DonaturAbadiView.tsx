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
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F172A] pb-24 esoteric-white-bg">
      {/* Sticky Top Submenu Rail */}
      <div className="sticky top-16 sm:top-20 z-30 bg-[#FDFCF7]/95 backdrop-blur-md border-b border-[#D4AF37]/25 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2 sm:gap-3">
            <div className="hidden sm:flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onBackToBeranda}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-800" />
                Beranda Sanctum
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
              <div className="hidden lg:flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-amber-800">
                <Crown className="w-4 h-4 text-[#D4AF37]" />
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
                        ? 'bg-[#0B1942] text-amber-200 shadow-sm border border-[#D4AF37]/50'
                        : 'bg-white text-slate-700 hover:bg-amber-50/70 hover:text-[#0B1942] border border-slate-200/80'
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 space-y-10">
          {/* Hero Section */}
          <section className="rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-gradient-to-br from-[#0B1942] via-[#102052] to-[#081231] text-white shadow-xl p-8 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] font-mono uppercase tracking-[0.2em]">
                  <Award className="w-3.5 h-3.5" />
                  <span>Donatur Abadi (Eternal Donors) · Riwayat Dana Abadi (Endowment History)</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
                  Profil Donatur
                </h1>
                <div className="tbi-gold-hairline w-28" />
                <p className="tbi-reading-prose tbi-editorial-dropcap-dark text-slate-200 text-sm sm:text-base leading-relaxed">
                  Halaman kehormatan yang merekam <strong>Riwayat Dana Abadi (Endowment History)</strong>{' '}
                  para dermawan, wali keilmuan, dan pelindung gerbang literasi yang memastikan
                  Sanctum <em>The Brothers Influence</em> terus menerangi generasi pembelajar.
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
          <section className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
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
                      ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50 shadow-sm'
                      : 'bg-[#FBF9F5] border border-slate-200/80 text-slate-700 hover:bg-amber-50'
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
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-[#FBF9F5] text-xs sm:text-sm text-[#0B1942] focus:outline-none focus:ring-2 focus:ring-[#0B1942]/25"
              />
            </div>
          </section>

          {/* Donor Profiles Grid */}
          {filteredDonors.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center space-y-3 shadow-sm">
              <p className="font-serif text-lg font-bold text-[#0B1942]">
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
                className="px-4 py-2 rounded-xl bg-[#0B1942] text-amber-200 border border-[#D4AF37]/40 text-xs font-semibold cursor-pointer"
              >
                Tampilkan Semua Profil Donatur
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
              {filteredDonors.map((donor) => (
                <article
                  key={donor.id}
                  className="h-full group rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  <div className="flex flex-col flex-1">
                    <div className="flex flex-col sm:flex-row gap-5 p-6 border-b border-slate-100 bg-gradient-to-r from-[#FBF9F5] to-white">
                      <div className="relative w-full sm:w-32 h-36 sm:h-32 rounded-xl overflow-hidden bg-[#0B1942] shrink-0 border border-[#D4AF37]/40 shadow-sm">
                        <ResilientImage
                          src={donor.portrait}
                          alt={donor.name}
                          fallbackLabel={donor.code}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="space-y-2 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded bg-[#0B1942] text-amber-200 border border-[#D4AF37]/40 text-[10px] font-mono uppercase tracking-wider font-semibold">
                            {donor.tier}
                          </span>
                          <span className="text-[11px] font-mono text-slate-500">{donor.code}</span>
                        </div>
                        <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1942] leading-snug">
                          {donor.name}
                        </h2>
                        <p className="text-xs font-semibold text-[#141888]">{donor.titleRole}</p>
                        <div className="text-xs text-amber-800 font-mono">
                          Masa Dana Abadi · {donor.endowmentYear}
                        </div>
                      </div>
                    </div>

                    <div className="p-6 space-y-5 flex-1">
                      <div className="p-4 rounded-xl bg-[#FBF9F5] border border-[#D4AF37]/30 space-y-1.5">
                        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-800 font-bold">
                          Riwayat Dana Abadi (Endowment History)
                        </div>
                        <div className="font-serif text-base font-bold text-[#0B1942]">
                          {donor.endowmentFund}
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          {donor.legacyContribution}
                        </p>
                      </div>

                      {(() => {
                        const bioPages = getEndowmentDonorPagesList(donor);
                        const safeBioPage = Math.min(
                          Math.max(1, donorCardPageMap[donor.id] ?? 1),
                          bioPages.length
                        );
                        return (
                          <div className="space-y-3">
                            <div className="tbi-gold-hairline w-14" />
                            <p
                              className={`text-sm text-slate-700 leading-relaxed whitespace-pre-line ${
                                safeBioPage === 1 ? 'tbi-editorial-dropcap' : ''
                              }`}
                            >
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

                      <blockquote className="px-4 py-3 rounded-xl bg-[#FBF9F5] border border-slate-200/80 font-serif italic text-xs sm:text-sm text-[#0B1942] leading-relaxed">
                        “{donor.motto}”
                      </blockquote>

                      <div className="space-y-2.5 pt-1">
                        <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0B1942] font-semibold flex items-center gap-1.5">
                          <History className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>Jejak Kronologis Dana Abadi</span>
                        </div>
                        <ul className="space-y-2">
                          {donor.milestones.map((ms, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed"
                            >
                              <span className="w-5 h-5 rounded-full bg-[#0B1942] text-[#D4AF37] font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5 font-bold">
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
          <div className="rounded-2xl bg-gradient-to-r from-[#0B1942] via-[#102052] to-[#081231] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#D4AF37]/40 shadow-lg">
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37]">
                Navigasi Donatur Abadi Berikutnya
              </div>
              <p className="font-serif text-lg sm:text-xl font-bold [text-wrap:balance]">
                Jelajahi Halaman Donatur Naskah & Penutup Penjaga Gerbang Lentera Esoteris
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onSelectSubmenu('donatur-naskah')}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-colors cursor-pointer"
              >
                Buka Donatur Naskah
              </button>
              <button
                type="button"
                onClick={() => onSelectSubmenu('penutup')}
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 space-y-10">
          {/* Hero Section */}
          <section className="rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-gradient-to-br from-[#0B1942] via-[#102052] to-[#081231] text-white shadow-xl p-8 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] font-mono uppercase tracking-[0.2em]">
                  <ScrollText className="w-3.5 h-3.5" />
                  <span>Donatur Abadi (Eternal Donors) · Riwayat Naskah (Manuscript History)</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
                  Donatur Naskah
                </h1>
                <div className="tbi-gold-hairline w-28" />
                <p className="tbi-reading-prose tbi-editorial-dropcap-dark text-slate-200 text-sm sm:text-base leading-relaxed">
                  Halaman arsip <strong>Riwayat Naskah (Manuscript History)</strong> yang
                  mendokumentasikan manuskrip-manuskrip langka, asal-usul historis (provenans),
                  riwayat restorasi, serta nama para <strong>Donatur Naskah</strong> yang
                  menghibahkannya ke Sanctum <em>The Brothers Influence</em>.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.06] border border-[#D4AF37]/30 backdrop-blur-sm shrink-0">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37]">
                  Koleksi Naskah Hibah · {readManuscriptIds.length}/{manuscriptDonors.length} Dikaji
                </div>
                <div className="font-serif text-2xl font-bold text-white mt-1 tabular-nums">
                  {manuscriptDonors.length} Manuskrip Abadi
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Digitalisasi PDF Halaman 1 dari 100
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
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={manuscriptQuery}
                onChange={(e) => setManuscriptQuery(e.target.value)}
                placeholder="Cari judul naskah, kode, atau donatur..."
                aria-label="Cari riwayat naskah atau nama donatur naskah"
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-[#FBF9F5] text-xs sm:text-sm text-[#0B1942] focus:outline-none focus:ring-2 focus:ring-[#0B1942]/25"
              />
            </div>
          </section>

          {/* Manuscript Donor Cards */}
          {filteredManuscripts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center space-y-3 shadow-sm">
              <p className="font-serif text-lg font-bold text-[#0B1942]">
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
                className="px-4 py-2 rounded-xl bg-[#0B1942] text-amber-200 border border-[#D4AF37]/40 text-xs font-semibold cursor-pointer"
              >
                Tampilkan Semua Naskah
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
              {filteredManuscripts.map((entry) => {
                const isRead = readManuscriptIds.includes(entry.id);
                return (
                  <article
                    key={entry.id}
                    className="h-full group rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-[#0B1942] overflow-hidden">
                        <ResilientImage
                          src={entry.coverImage}
                          alt={entry.manuscriptTitle}
                          fallbackLabel={entry.accessionCode}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#081231]/90 via-[#081231]/30 to-transparent" />
                        <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#0B1942]/90 border border-[#D4AF37]/40 text-amber-200 text-[10px] font-mono uppercase tracking-[0.18em]">
                          {entry.accessionCode} · {entry.category}
                        </div>
                        {isRead && (
                          <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-emerald-900/90 border border-emerald-400/40 text-emerald-200 text-[10px] font-mono flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Telah Dikaji</span>
                          </div>
                        )}
                        <div className="absolute bottom-3.5 left-4 right-4 text-white">
                          <div className="text-[11px] font-mono text-[#D4AF37]">
                            Donatur Naskah · {entry.donorName}
                          </div>
                          <h2 className="font-serif text-lg sm:text-xl font-bold leading-snug mt-0.5 [text-wrap:balance]">
                            {entry.manuscriptTitle}
                          </h2>
                        </div>
                      </div>

                      <div className="p-6 space-y-4">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 pb-3 border-b border-slate-100">
                          <span>
                            <strong className="text-[#0B1942] font-semibold">Asal:</strong>{' '}
                            {entry.originEra}
                          </span>
                          <span className="text-[#D4AF37]">·</span>
                          <span>
                            <strong className="text-[#0B1942] font-semibold">Hibah:</strong>{' '}
                            {entry.donatedDate}
                          </span>
                          <span className="text-[#D4AF37]">·</span>
                          <span className="font-medium text-amber-800">{entry.conditionStatus}</span>
                        </div>

                        {(() => {
                          const msPages = getManuscriptDonorPagesList(entry);
                          const safeMsPage = Math.min(
                            Math.max(1, msCardPageMap[entry.id] ?? 1),
                            msPages.length
                          );
                          return (
                            <div className="space-y-3">
                              <p
                                className={`text-sm text-slate-700 leading-relaxed whitespace-pre-line ${
                                  safeMsPage === 1 ? 'tbi-editorial-dropcap' : ''
                                }`}
                              >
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

                        <div className="p-4 rounded-xl bg-[#FBF9F5] border border-slate-200/80 space-y-2">
                          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0B1942] font-semibold">
                            Riwayat Restorasi & Konservasi Naskah
                          </div>
                          <ul className="space-y-1.5">
                            {entry.restorationHistory.map((step, i) => (
                              <li key={i} className="text-xs text-slate-700 flex items-start gap-2 leading-relaxed">
                                <span className="text-amber-800 font-bold">•</span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openManuscriptReader(entry, 1)}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-[#0B1942] hover:bg-[#141888] text-amber-200 border border-[#D4AF37]/40 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Baca Naskah (Halaman 1 dari {entry.pdfTotalPages})</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleManuscriptRead(entry.id)}
                        aria-label={`Tandai naskah ${entry.manuscriptTitle} telah dibaca`}
                        className={`px-3 py-2.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                          isRead
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-[#FBF9F5] hover:bg-amber-50 text-slate-600'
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 space-y-10">
          <section className="rounded-3xl overflow-hidden border border-[#D4AF37]/40 bg-gradient-to-b from-[#0B1942] via-[#102052] to-[#081231] text-white shadow-2xl p-8 sm:p-12 space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] font-mono uppercase tracking-[0.2em]">
                <Flame className="w-4 h-4" />
                <span>{closingTribute.eyebrow}</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white [text-wrap:balance]">
                {closingTribute.title}
              </h1>
              <div className="tbi-gold-hairline-center w-36 mx-auto" />
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
                {closingTribute.subtitle}
              </p>
            </div>

            <blockquote className="max-w-3xl mx-auto p-6 sm:p-8 rounded-2xl bg-white/[0.06] border border-[#D4AF37]/35 backdrop-blur-sm text-center font-serif italic text-base sm:text-lg text-amber-100 leading-relaxed">
              {closingTribute.dedicationQuote}
            </blockquote>

            <div className="max-w-prose mx-auto space-y-4 text-slate-100 text-sm sm:text-base leading-relaxed">
              {closingTribute.tributeParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`tbi-reading-prose ${
                    idx === 0 ? 'tbi-editorial-dropcap-dark' : ''
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Roll of Honor: Para Penjaga Gerbang Lentera Esoteris */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 items-stretch">
              {closingTribute.honoredGatekeepers.map((gk, idx) => (
                <div
                  key={idx}
                  className="h-full p-5 rounded-2xl bg-[#081231]/60 border border-[#D4AF37]/30 space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[#D4AF37] text-[10px] font-mono uppercase tracking-[0.18em] font-semibold">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span>{gk.role}</span>
                    </div>
                    <h2 className="font-serif text-base font-bold text-white leading-snug">
                      {gk.names}
                    </h2>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{gk.tribute}</p>
                </div>
              ))}
            </div>

            {/* Interactive Closing Tribute Button */}
            <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-amber-100">
                <Sparkles className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <span>
                  Piagam Penghormatan Lentera Esoteris telah ditandatangani oleh{' '}
                  <strong className="text-white tabular-nums">{lanternHonoredCount}</strong> pembelajar Sanctum.
                </span>
              </div>

              <button
                type="button"
                onClick={handleHonorGatekeepers}
                disabled={hasSignedTribute}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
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
          </section>

          {/* Back links */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onSelectSubmenu('profil-donatur')}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 hover:border-[#D4AF37]/50 text-xs font-semibold text-[#0B1942] transition-colors cursor-pointer"
            >
              Kembali ke Profil Donatur (Riwayat Dana Abadi)
            </button>
            <button
              type="button"
              onClick={() => onSelectSubmenu('donatur-naskah')}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 hover:border-[#D4AF37]/50 text-xs font-semibold text-[#0B1942] transition-colors cursor-pointer"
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
          className="fixed inset-0 z-50 bg-[#081231]/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`Baca Naskah ${activeManuscriptModal.manuscriptTitle}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveManuscriptModal(null);
            }
          }}
        >
          <div className="bg-[#FBF9F5] border border-[#D4AF37]/40 rounded-t-3xl sm:rounded-2xl max-w-4xl w-full max-h-[94vh] sm:max-h-[90vh] overflow-hidden shadow-2xl sm:my-8">
            <div className="bg-[#0B1942] text-white px-4 sm:px-6 py-4 flex items-center justify-between gap-3 border-b border-[#D4AF37]/30">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <div className="truncate">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-200">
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
              const progressPct = Math.min(
                100,
                Math.round((pdfData.currentPage / Math.max(1, pdfData.totalPages)) * 100)
              );
              return (
                <div className="p-4 sm:p-8 space-y-5 sm:space-y-6 max-h-[82vh] overflow-y-auto">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-white px-3.5 sm:px-4 py-3 rounded-xl border border-slate-200/80 shadow-sm">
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
                          className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            pdfData.currentPage === p
                              ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50 font-bold'
                              : 'bg-[#FBF9F5] border border-slate-200 text-slate-700 hover:bg-amber-50'
                          }`}
                        >
                          Hal. {p}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <label
                        htmlFor="manuscriptModalPageInput"
                        className="text-xs font-mono font-semibold text-[#0B1942]"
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
                        className="w-16 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-mono font-bold text-[#0B1942] text-center bg-white"
                      />
                      <span className="text-xs font-mono text-slate-500 tabular-nums">
                        / {pdfData.totalPages}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-8 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4AF37]/25 pb-3.5">
                      <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#0B1942] font-bold">
                        {pdfData.heading}
                      </span>
                      <span className="px-2.5 py-1 rounded bg-[#0B1942] text-amber-200 border border-[#D4AF37]/40 text-xs font-mono font-semibold tabular-nums">
                        Halaman {pdfData.currentPage} dari {pdfData.totalPages}
                      </span>
                    </div>
                    <p
                      className={`tbi-reading-prose mx-auto text-slate-800 font-serif ${
                        pdfData.currentPage === 1 ? 'tbi-editorial-dropcap' : ''
                      }`}
                    >
                      {pdfData.body}
                    </p>
                    <div className="pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-500">
                      {pdfData.footnote}
                    </div>
                  </div>

                  <div className="space-y-4 pt-1">
                    <div
                      role="progressbar"
                      aria-valuenow={pdfData.currentPage}
                      aria-valuemin={1}
                      aria-valuemax={pdfData.totalPages}
                      aria-label={`Kemajuan membaca halaman ${pdfData.currentPage} dari ${pdfData.totalPages}`}
                      className="h-1 w-full bg-slate-200/80 rounded-full overflow-hidden"
                    >
                      <div
                        className="h-full bg-gradient-to-r from-[#0B1942] via-[#141888] to-[#D4AF37] transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={pdfData.currentPage <= 1}
                          onClick={() => setManuscriptPdfPage((p) => Math.max(1, p - 1))}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-semibold text-[#0B1942] cursor-pointer"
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
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1942] hover:bg-[#141888] disabled:opacity-40 text-xs font-semibold text-amber-200 border border-[#D4AF37]/40 cursor-pointer"
                        >
                          Halaman Selanjutnya ({Math.min(pdfData.totalPages, pdfData.currentPage + 1)}/
                          {pdfData.totalPages})
                          <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleManuscriptRead(activeManuscriptModal.id)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                            isManuscriptRead
                              ? 'bg-emerald-700 text-white'
                              : 'bg-[#D4AF37] hover:bg-amber-400 text-[#0B1942] font-bold'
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
                          className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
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
