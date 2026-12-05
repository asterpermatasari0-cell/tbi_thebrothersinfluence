/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
} from 'react-router-dom';
import {
  CheckCircle2,
  ShieldCheck,
  Cloud,
  Database,
  Crown,
  ExternalLink,
  Lock,
  Mail,
  Send,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from './lib/supabaseClient';
import {
  PillarKey,
  ProgramCategory,
  FounderAdminTab,
  OrbitCodexSectionId,
  OrbitCodexPageMode,
  KapsulWaktuSubmenuId,
  GoldenDawnSubmenuId,
  DonaturAbadiSubmenuId,
  CodexVolumeId,
  CodexVolume,
  CodexBlogEntry,
  KapsulWaktuFeatureDoc,
  GaleriSeniArtwork,
  SephirotBlogEntry,
  GoldenDawnConceptBlogItem,
  GoldenDawnVideoRegistry,
  GoldenDawnEnergiEmasPillar,
  EternalEndowmentDonor,
  DonorEndowmentTier,
  ManuscriptDonorEntry,
  ManuscriptArchiveCategory,
  ClosingTributeData,
  SectionDataMap,
  OnlineBlog,
  LibraryBook,
  SiteLanguage,
  LegalPolicyKey,
  ActionModalKey,
  TextFormattingConfig,
  DEFAULT_SECTION_DATA,
  DEFAULT_ONLINE_BLOGS,
  DEFAULT_LIBRARY_BOOKS,
  DEFAULT_CODEX_VOLUMES,
  DEFAULT_CODEX_BLOGS,
  KAPSUL_WAKTU_FEATURES,
  GALERI_SENI_ARTWORKS,
  DEFAULT_SEPHIROT_BLOGS,
  GOLDEN_DAWN_ITEMS,
  DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY,
  GOLDEN_DAWN_ENERGI_EMAS,
  ETERNAL_ENDOWMENT_DONORS,
  MANUSCRIPT_DONORS,
  PENJAGA_GERBANG_CLOSING,
  SITE_LANGUAGES,
  updateSectionPillar,
  upsertOnlineBlog,
  deleteOnlineBlogById,
  toggleBlogReadStatus,
  appendBlogNextPage,
  removeBlogNextPage,
  addLibraryBook,
  upsertLibraryBook,
  deleteLibraryBookById,
  updateCodexVolume,
  upsertCodexBlogEntry,
  deleteCodexBlogById,
  upsertKapsulFeature,
  deleteKapsulFeatureById,
  upsertGaleriArtwork,
  deleteGaleriArtworkById,
  upsertSephirotBlog,
  deleteSephirotBlogById,
  upsertGoldenDawnItem,
  deleteGoldenDawnItemById,
  upsertGoldenDawnVideoItem,
  deleteGoldenDawnVideoEpisode,
  upsertEnergiEmasPillar,
  deleteEnergiEmasPillarById,
  upsertEndowmentDonor,
  deleteEndowmentDonorById,
  upsertManuscriptDonor,
  deleteManuscriptDonorById,
  updateClosingTribute,
  SystemAppearanceConfig,
  DEFAULT_SYSTEM_APPEARANCE,
  applySystemFontChoice,
  buildAppearanceCssVars,
  isCustomColorThemeActive,
  ReorderDirection,
  moveMatchingArrayItem,
  reorderGoldenDawnVideoEpisode,
  WebRefleksiArticle,
  HealingSanctumItem,
  DEFAULT_WEB_REFLEKSI_ARTICLES,
  DEFAULT_HEALING_SANCTUM_ITEMS,
  upsertWebRefleksiArticle,
  deleteWebRefleksiArticleById,
  upsertHealingSanctumItem,
  deleteHealingSanctumItemById,
} from './utils/sanctumLogic';
import { Header } from './components/Header';
import { PublicSanctumView } from './components/PublicSanctumView';
import { OrbitCodexView } from './components/OrbitCodexView';
import { KapsulWaktuView } from './components/KapsulWaktuView';
import { GoldenDawnView } from './components/GoldenDawnView';
import { DonaturAbadiView } from './components/DonaturAbadiView';
import { FounderAdminView } from './components/FounderAdminView';
import { MemberActivationView } from './components/MemberActivationView';
import { InteractiveFooterModal } from './components/Modals';
import { Footer } from './components/Footer';

const STORAGE_KEYS = {
  SECTIONS: 'tbi_sanctum_sections_v4',
  BLOGS: 'tbi_sanctum_blogs_v4',
  BOOKS: 'tbi_sanctum_books_v1',
  CODEX_VOLUMES: 'tbi_sanctum_codex_volumes_v1',
  CODEX_BLOGS: 'tbi_sanctum_codex_blogs_v1',
  KAPSUL_FEATURES: 'tbi_sanctum_kapsul_features_v1',
  GALERI_ARTWORKS: 'tbi_sanctum_galeri_artworks_v1',
  SEPHIROT_BLOGS: 'tbi_sanctum_sephirot_blogs_v1',
  GOLDEN_DAWN_ITEMS: 'tbi_sanctum_gd_items_v1',
  GOLDEN_DAWN_VIDEOS: 'tbi_sanctum_gd_videos_v1',
  ENERGI_EMAS: 'tbi_sanctum_energi_emas_v1',
  ENDOWMENT_DONORS: 'tbi_sanctum_endowment_donors_v1',
  MANUSCRIPT_DONORS: 'tbi_sanctum_manuscript_donors_v1',
  CLOSING_TRIBUTE: 'tbi_sanctum_closing_tribute_v1',
  APPEARANCE: 'tbi_sanctum_appearance_v1',
  WEB_REFLEKSI: 'tbi_sanctum_web_refleksi_v1',
  HEALING_SANCTUM: 'tbi_sanctum_healing_sanctum_v1',
};

const DEDICATED_CODEX_IDS: CodexVolumeId[] = [
  'codex-01',
  'codex-02',
  'codex-03',
  'codex-04',
  'codex-05',
  'codex-06',
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

function getTodayIndonesian(): string {
  return new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function AdminRouteGate({
  onSwitchToPublic,
  syncStatus,
  ...adminProps
}: React.ComponentProps<typeof FounderAdminView> & { syncStatus: string }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('tbi_admin_auth') === 'true';
    } catch {
      return false;
    }
  });
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const adminPassword =
      import.meta.env.VITE_ADMIN_PASSWORD || 'TBI-Founder-2026';
    if (passwordInput === adminPassword) {
      try {
        sessionStorage.setItem('tbi_admin_auth', 'true');
      } catch {}
      setIsAuthenticated(true);
      setErrorMsg(null);
    } else {
      setErrorMsg('Kata sandi salah. Gunakan kredensial resmi pendiri TBI.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen esoteric-white-bg flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200/90 shadow-[0_24px_60px_rgba(11,15,76,0.18)] p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-[#0B0F4C] to-[#141888] flex items-center justify-center shadow-lg">
              <ShieldCheck className="w-7 h-7 text-amber-300" />
            </div>
            <h1 className="font-serif font-bold text-xl sm:text-2xl text-slate-950">
              Gerbang Pendiri TBI
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Akses rahasia administrator untuk pengelolaan penuh seluruh modul
              Sanctum Literasi &amp; Kesadaran.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#141888] mb-1.5">
                Email / Identitas Pendiri
              </label>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="founder@thebrothersinfluence.org"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#141888] focus:ring-2 focus:ring-[#141888]/20 text-sm outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#141888] mb-1.5">
                Kata Sandi Rahasia
              </label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Masukkan kata sandi..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#141888] focus:ring-2 focus:ring-[#141888]/20 text-sm outline-none"
                required
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-600 font-medium bg-rose-50 p-3 rounded-xl border border-rose-200">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0B0F4C] via-[#141888] to-[#5B21B6] text-white font-semibold text-sm shadow-lg hover:opacity-95 transition-opacity cursor-pointer"
            >
              Masuk ke Dasbor Pendiri
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-center">
            <Link
              to="/"
              className="text-xs font-semibold text-[#141888] hover:underline"
            >
              ← Kembali ke Beranda Publik TBI
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Cloud Sync Status Bar (Only visible after Founder authentication) */}
      <div className="bg-[#0B0F4C] text-indigo-100 px-4 py-1.5 text-[11px] font-medium flex items-center justify-between border-b border-indigo-900/50">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cloud className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>
              Database Cloud:{' '}
              <strong className="text-white">{syncStatus}</strong>
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-indigo-300">
            <Database className="w-3 h-3 text-amber-400" />
            <span>Tabel: sanctum_store (jsonb)</span>
          </div>
        </div>
      </div>
      <FounderAdminView {...adminProps} onSwitchToPublic={onSwitchToPublic} />
    </>
  );
}

function BlurredSanctumGate({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const telegramLink =
    import.meta.env.VITE_TELEGRAM_LINK || 'https://t.me/';

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setErrorMsg(
        'Autentikasi Supabase belum dikonfigurasi pada environment aplikasi.'
      );
      return;
    }
    setSubmitting(true);
    setErrorMsg(null);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setSubmitting(false);
    if (error) {
      setErrorMsg(
        error.message === 'Invalid login credentials'
          ? 'Email atau kata sandi salah. Pastikan Anda telah mengaktifkan akun melalui tautan undangan Gmail.'
          : error.message ||
              'Gagal masuk. Periksa kembali email dan kata sandi Anda.'
      );
    }
  };

  if (session) {
    return <>{children}</>;
  }

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Blurred full-page background */}
      <div
        style={{ filter: 'blur(10px)' }}
        className="pointer-events-none select-none min-h-screen flex flex-col"
        aria-hidden="true"
      >
        {children}
      </div>

      {/* Exclusive Sanctum Gate Modal Overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sanctumGateTitle"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F4C]/35 backdrop-blur-xs overflow-y-auto"
      >
        <div className="max-w-md w-full bg-white rounded-3xl border border-amber-300/70 shadow-[0_28px_70px_rgba(11,15,76,0.34)] overflow-hidden my-auto">
          {/* Luxury Header */}
          <div className="bg-gradient-to-br from-[#0B0F4C] via-[#141888] to-[#5B21B6] px-6 py-7 text-center text-white">
            <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-white/10 border border-amber-300/50 flex items-center justify-center shadow-lg">
              <Crown className="w-7 h-7 text-amber-300" />
            </div>
            <span className="text-[10px] font-serif uppercase tracking-[0.22em] text-amber-300 font-bold block mb-1.5">
              Gerbang Anggota Terundang
            </span>
            <h1
              id="sanctumGateTitle"
              className="font-serif font-bold text-xl sm:text-2xl text-white leading-snug"
            >
              Ruang Eksklusif The Brothers Influence
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100 mt-2 leading-relaxed">
              Akses penuh ke perpustakaan, kajian esoteris, dan seluruh arsip
              digital hanya tersedia bagi anggota terundang.
            </p>
          </div>

          <div className="p-6 sm:p-7 space-y-5">
            {loading ? (
              <div className="py-6 text-center space-y-2.5">
                <div className="w-8 h-8 border-3 border-[#141888] border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-xs font-serif text-slate-600 tracking-wide">
                  Memeriksa sesi keanggotaan Sanctum...
                </p>
              </div>
            ) : (
              <>
                {/* Primary CTA: Official Telegram Group */}
                <a
                  href={telegramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#0B0F4C] via-[#141888] to-[#5B21B6] text-white font-bold text-xs sm:text-sm shadow-[0_10px_24px_rgba(20,24,136,0.28)] hover:opacity-95 transition-opacity flex items-center justify-center gap-2.5"
                >
                  <Send className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>Gabung Grup Telegram Resmi</span>
                  <ExternalLink className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                </a>

                <div className="relative flex items-center py-1">
                  <div className="flex-grow border-t border-slate-200"></div>
                  <span className="shrink mx-3 text-[11px] font-serif uppercase tracking-wider text-slate-500">
                    Masuk Anggota (Login)
                  </span>
                  <div className="flex-grow border-t border-slate-200"></div>
                </div>

                {errorMsg && (
                  <p className="text-xs text-rose-600 font-medium bg-rose-50 p-3 rounded-xl border border-rose-200">
                    {errorMsg}
                  </p>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label
                      htmlFor="memberLoginEmail"
                      className="block text-xs font-bold uppercase tracking-wider text-[#141888] mb-1.5"
                    >
                      Alamat Email (Gmail)
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                      <input
                        id="memberLoginEmail"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@gmail.com"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-[#141888] focus:ring-2 focus:ring-[#141888]/20 text-sm outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="memberLoginPassword"
                      className="block text-xs font-bold uppercase tracking-wider text-[#141888] mb-1.5"
                    >
                      Kata Sandi
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                      <input
                        id="memberLoginPassword"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Masukkan kata sandi Anda..."
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-[#141888] focus:ring-2 focus:ring-[#141888]/20 text-sm outline-none"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-xl bg-amber-300 hover:brightness-105 text-slate-950 font-bold text-xs sm:text-sm shadow-sm transition cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? 'Memverifikasi...' : 'Masuk Anggota'}
                  </button>
                </form>

                <p className="text-[11px] text-center text-slate-500 leading-relaxed pt-1">
                  Belum memiliki akun? Bergabunglah melalui{' '}
                  <span className="font-semibold text-[#141888]">
                    Grup Telegram Resmi
                  </span>{' '}
                  di atas untuk menerima tautan undangan aktivasi ke Gmail
                  Anda.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const navigate = useNavigate();

  const [activeAdminTab, setActiveAdminTab] =
    useState<FounderAdminTab>('keterhubungan');
  const [activeCodexPage, setActiveCodexPage] =
    useState<OrbitCodexPageMode>('front');
  const [codexResetNonce, setCodexResetNonce] = useState<number>(0);
  const [activeKapsulSubmenu, setActiveKapsulSubmenu] =
    useState<KapsulWaktuSubmenuId>('apa-itu-kapsul-waktu');
  const [kapsulResetNonce, setKapsulResetNonce] = useState<number>(0);
  const [activeGoldenDawnSubmenu, setActiveGoldenDawnSubmenu] =
    useState<GoldenDawnSubmenuId>('apa-itu-golden-dawn');
  const [goldenDawnResetNonce, setGoldenDawnResetNonce] = useState<number>(0);
  const [activeDonaturAbadiSubmenu, setActiveDonaturAbadiSubmenu] =
    useState<DonaturAbadiSubmenuId>('profil-donatur');
  const [donaturResetNonce, setDonaturResetNonce] = useState<number>(0);
  const [selectedPillar, setSelectedPillar] = useState<PillarKey>('profil');

  const [sectionData, setSectionData] = useState<SectionDataMap>(() =>
    loadFromStorage(STORAGE_KEYS.SECTIONS, DEFAULT_SECTION_DATA)
  );
  const [onlineBlogs, setOnlineBlogs] = useState<OnlineBlog[]>(() =>
    loadFromStorage(STORAGE_KEYS.BLOGS, DEFAULT_ONLINE_BLOGS)
  );
  const [libraryBooks, setLibraryBooks] = useState<LibraryBook[]>(() =>
    loadFromStorage(STORAGE_KEYS.BOOKS, DEFAULT_LIBRARY_BOOKS)
  );
  const [codexVolumes, setCodexVolumes] = useState<CodexVolume[]>(() =>
    loadFromStorage(STORAGE_KEYS.CODEX_VOLUMES, DEFAULT_CODEX_VOLUMES)
  );
  const [codexBlogs, setCodexBlogs] = useState<CodexBlogEntry[]>(() =>
    loadFromStorage(STORAGE_KEYS.CODEX_BLOGS, DEFAULT_CODEX_BLOGS)
  );
  const [kapsulFeatures, setKapsulFeatures] = useState<
    KapsulWaktuFeatureDoc[]
  >(() => loadFromStorage(STORAGE_KEYS.KAPSUL_FEATURES, KAPSUL_WAKTU_FEATURES));
  const [galeriArtworks, setGaleriArtworks] = useState<GaleriSeniArtwork[]>(
    () => loadFromStorage(STORAGE_KEYS.GALERI_ARTWORKS, GALERI_SENI_ARTWORKS)
  );
  const [sephirotBlogs, setSephirotBlogs] = useState<SephirotBlogEntry[]>(() =>
    loadFromStorage(STORAGE_KEYS.SEPHIROT_BLOGS, DEFAULT_SEPHIROT_BLOGS)
  );
  const [goldenDawnItems, setGoldenDawnItems] = useState<
    GoldenDawnConceptBlogItem[]
  >(() => loadFromStorage(STORAGE_KEYS.GOLDEN_DAWN_ITEMS, GOLDEN_DAWN_ITEMS));
  const [videoRegistry, setVideoRegistry] = useState<GoldenDawnVideoRegistry>(
    () =>
      loadFromStorage(
        STORAGE_KEYS.GOLDEN_DAWN_VIDEOS,
        DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY
      )
  );
  const [energiEmasPillars, setEnergiEmasPillars] = useState<
    GoldenDawnEnergiEmasPillar[]
  >(() => loadFromStorage(STORAGE_KEYS.ENERGI_EMAS, GOLDEN_DAWN_ENERGI_EMAS));
  const [endowmentDonors, setEndowmentDonors] = useState<
    EternalEndowmentDonor[]
  >(() =>
    loadFromStorage(STORAGE_KEYS.ENDOWMENT_DONORS, ETERNAL_ENDOWMENT_DONORS)
  );
  const [manuscriptDonors, setManuscriptDonors] = useState<
    ManuscriptDonorEntry[]
  >(() => loadFromStorage(STORAGE_KEYS.MANUSCRIPT_DONORS, MANUSCRIPT_DONORS));
  const [closingTribute, setClosingTribute] = useState<ClosingTributeData>(() =>
    loadFromStorage(STORAGE_KEYS.CLOSING_TRIBUTE, PENJAGA_GERBANG_CLOSING)
  );
  const [appearance, setAppearance] = useState<SystemAppearanceConfig>(() =>
    loadFromStorage(STORAGE_KEYS.APPEARANCE, DEFAULT_SYSTEM_APPEARANCE)
  );

  const [activeLanguage, setActiveLanguage] = useState<SiteLanguage>(
    SITE_LANGUAGES[7] // Bahasa Indonesia default
  );

  const [readingBlogId, setReadingBlogId] = useState<number | null>(null);
  const [editingBlogId, setEditingBlogId] = useState<number | null>(null);
  const [activeLegalPolicy, setActiveLegalPolicy] =
    useState<LegalPolicyKey | null>(null);
  const [activeActionModal, setActiveActionModal] =
    useState<ActionModalKey | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<string>(
    isSupabaseConfigured
      ? 'Menghubungkan ke Cloud Supabase...'
      : 'Tersimpan Lokal (Fallback)'
  );
  const [isCloudReady, setIsCloudReady] = useState(false);

  // Helper to upsert to Supabase `sanctum_store`
  const saveToSupabase = async (key: string, data: any) => {
    if (!isCloudReady || !isSupabaseConfigured || !supabase) return;
    try {
      const { error } = await supabase
        .from('sanctum_store')
        .upsert(
          { key, data, updated_at: new Date().toISOString() },
          { onConflict: 'key' }
        );
      if (error) {
        console.error('Supabase sync error for key:', key, error);
        setSyncStatus('Gagal Sinkronisasi Cloud');
      } else {
        setSyncStatus('Tersimpan ke Cloud Supabase');
      }
    } catch (err) {
      console.error('Supabase sync exception for key:', key, err);
      setSyncStatus('Tersimpan Lokal');
    }
  };

  // Initial load from Supabase `sanctum_store` table
  useEffect(() => {
    async function loadFromSupabase() {
      if (!isSupabaseConfigured || !supabase) {
        setSyncStatus('Tersimpan Lokal (Supabase Belum Dikonfigurasi)');
        setIsCloudReady(true);
        return;
      }
      try {
        setSyncStatus('Memuat Data dari Cloud...');
        const { data: rows, error } = await supabase
          .from('sanctum_store')
          .select('*');
        if (error) {
          console.error('Error fetching from sanctum_store:', error);
          setSyncStatus('Tersimpan Lokal (Offline/Fallback)');
          return;
        }

        if (rows && rows.length > 0) {
          const map: Record<string, any> = {};
          rows.forEach((r: any) => {
            map[r.key] = r.data;
          });

          if (map['sections']) setSectionData(map['sections']);
          if (map['blogs']) setOnlineBlogs(map['blogs']);
          if (map['books']) setLibraryBooks(map['books']);
          if (map['codex_volumes']) setCodexVolumes(map['codex_volumes']);
          if (map['codex_blogs']) setCodexBlogs(map['codex_blogs']);
          if (map['kapsul_features']) setKapsulFeatures(map['kapsul_features']);
          if (map['galeri_artworks']) setGaleriArtworks(map['galeri_artworks']);
          if (map['sephirot_blogs']) setSephirotBlogs(map['sephirot_blogs']);
          if (map['golden_dawn_items'])
            setGoldenDawnItems(map['golden_dawn_items']);
          if (map['golden_dawn_videos']) setVideoRegistry(map['golden_dawn_videos']);
          if (map['energi_emas']) setEnergiEmasPillars(map['energi_emas']);
          if (map['endowment_donors']) setEndowmentDonors(map['endowment_donors']);
          if (map['manuscript_donors'])
            setManuscriptDonors(map['manuscript_donors']);
          if (map['closing_tribute']) setClosingTribute(map['closing_tribute']);
          if (map['appearance']) setAppearance(map['appearance']);

          setSyncStatus('Tersimpan ke Cloud Supabase');
        } else {
          // Seed initial data to Supabase if table is empty
          await saveToSupabase('sections', sectionData);
          await saveToSupabase('blogs', onlineBlogs);
          await saveToSupabase('books', libraryBooks);
          await saveToSupabase('codex_volumes', codexVolumes);
          await saveToSupabase('codex_blogs', codexBlogs);
          await saveToSupabase('kapsul_features', kapsulFeatures);
          await saveToSupabase('galeri_artworks', galeriArtworks);
          await saveToSupabase('sephirot_blogs', sephirotBlogs);
          await saveToSupabase('golden_dawn_items', goldenDawnItems);
          await saveToSupabase('golden_dawn_videos', videoRegistry);
          await saveToSupabase('energi_emas', energiEmasPillars);
          await saveToSupabase('endowment_donors', endowmentDonors);
          await saveToSupabase('manuscript_donors', manuscriptDonors);
          await saveToSupabase('closing_tribute', closingTribute);
          await saveToSupabase('appearance', appearance);
          setSyncStatus('Tersimpan ke Cloud Supabase');
        }
      } catch (err) {
        console.error('Load from Supabase exception:', err);
        setSyncStatus('Tersimpan Lokal');
      } finally {
        setIsCloudReady(true);
      }
    }
    loadFromSupabase();
  }, []);

  // Sync state changes to localStorage and Supabase table `sanctum_store`
  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(STORAGE_KEYS.SECTIONS, JSON.stringify(sectionData));
      saveToSupabase('sections', sectionData);
    } catch {}
  }, [sectionData, isCloudReady]);

  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(onlineBlogs));
      saveToSupabase('blogs', onlineBlogs);
    } catch {}
  }, [onlineBlogs, isCloudReady]);

  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(libraryBooks));
      saveToSupabase('books', libraryBooks);
    } catch {}
  }, [libraryBooks, isCloudReady]);

  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.CODEX_VOLUMES,
        JSON.stringify(codexVolumes)
      );
      saveToSupabase('codex_volumes', codexVolumes);
    } catch {}
  }, [codexVolumes, isCloudReady]);

  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.CODEX_BLOGS,
        JSON.stringify(codexBlogs)
      );
      saveToSupabase('codex_blogs', codexBlogs);
    } catch {}
  }, [codexBlogs, isCloudReady]);

  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.KAPSUL_FEATURES,
        JSON.stringify(kapsulFeatures)
      );
      saveToSupabase('kapsul_features', kapsulFeatures);
    } catch {}
  }, [kapsulFeatures, isCloudReady]);

  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.GALERI_ARTWORKS,
        JSON.stringify(galeriArtworks)
      );
      saveToSupabase('galeri_artworks', galeriArtworks);
    } catch {}
  }, [galeriArtworks, isCloudReady]);

  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.SEPHIROT_BLOGS,
        JSON.stringify(sephirotBlogs)
      );
      saveToSupabase('sephirot_blogs', sephirotBlogs);
    } catch {}
  }, [sephirotBlogs, isCloudReady]);

  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.GOLDEN_DAWN_ITEMS,
        JSON.stringify(goldenDawnItems)
      );
      saveToSupabase('golden_dawn_items', goldenDawnItems);
    } catch {}
  }, [goldenDawnItems, isCloudReady]);

  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.GOLDEN_DAWN_VIDEOS,
        JSON.stringify(videoRegistry)
      );
      saveToSupabase('golden_dawn_videos', videoRegistry);
    } catch {}
  }, [videoRegistry, isCloudReady]);

  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.ENERGI_EMAS,
        JSON.stringify(energiEmasPillars)
      );
      saveToSupabase('energi_emas', energiEmasPillars);
    } catch {}
  }, [energiEmasPillars, isCloudReady]);

  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.ENDOWMENT_DONORS,
        JSON.stringify(endowmentDonors)
      );
      saveToSupabase('endowment_donors', endowmentDonors);
    } catch {}
  }, [endowmentDonors, isCloudReady]);

  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.MANUSCRIPT_DONORS,
        JSON.stringify(manuscriptDonors)
      );
      saveToSupabase('manuscript_donors', manuscriptDonors);
    } catch {}
  }, [manuscriptDonors, isCloudReady]);

  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.CLOSING_TRIBUTE,
        JSON.stringify(closingTribute)
      );
      saveToSupabase('closing_tribute', closingTribute);
    } catch {}
  }, [closingTribute, isCloudReady]);

  useEffect(() => {
    if (!isCloudReady) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.APPEARANCE,
        JSON.stringify(appearance)
      );
      saveToSupabase('appearance', appearance);
    } catch {}
  }, [appearance, isCloudReady]);

  useEffect(() => {
    const vars = buildAppearanceCssVars(appearance);
    const root = document.documentElement;
    for (const [key, val] of Object.entries(vars)) {
      root.style.setProperty(key, val);
    }
    root.dataset.tbiCustomTheme = isCustomColorThemeActive(appearance)
      ? 'true'
      : 'false';
  }, [appearance]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const openFounderDashboard = (tab: FounderAdminTab = 'keterhubungan') => {
    setActiveAdminTab(tab);
    navigate('/ruang-kendali-pendiri');
    window.scrollTo(0, 0);
  };

  const handleNavigateSection = (sectionId: string) => {
    setReadingBlogId(null);
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  const handleOpenCodexFront = () => {
    navigate('/member/orbit-codex');
    setActiveCodexPage('front');
    setCodexResetNonce((n) => n + 1);
    window.scrollTo(0, 0);
  };

  const handleNavigateCodexSection = (sectionId: OrbitCodexSectionId) => {
    navigate('/member/orbit-codex');
    setCodexResetNonce((n) => n + 1);
    if (DEDICATED_CODEX_IDS.includes(sectionId as CodexVolumeId)) {
      setActiveCodexPage(sectionId as CodexVolumeId);
      window.scrollTo(0, 0);
    } else {
      setActiveCodexPage('front');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    }
  };

  const handleNavigateKapsulWaktu = (submenuId: KapsulWaktuSubmenuId) => {
    navigate('/member/kapsul-waktu');
    setActiveKapsulSubmenu(submenuId);
    setKapsulResetNonce((n) => n + 1);
    if (submenuId === 'galeri-seni' || submenuId === 'peta-sephirot' || submenuId === 'apa-itu-kapsul-waktu') {
      window.scrollTo(0, 0);
    } else {
      setTimeout(() => {
        const el = document.getElementById(`section-${submenuId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo(0, 0);
        }
      }, 60);
    }
  };

  const handleNavigateGoldenDawn = (submenuId: GoldenDawnSubmenuId) => {
    navigate('/member/golden-dawn');
    setActiveGoldenDawnSubmenu(submenuId);
    setGoldenDawnResetNonce((n) => n + 1);
    window.scrollTo(0, 0);
  };

  const handleNavigateDonaturAbadi = (submenuId: DonaturAbadiSubmenuId) => {
    navigate('/member/donatur-abadi');
    setActiveDonaturAbadiSubmenu(submenuId);
    setDonaturResetNonce((n) => n + 1);
    window.scrollTo(0, 0);
  };

  const handleNavigatePublicTarget = (
    view:
      | 'public'
      | 'codex'
      | 'kapsul-waktu'
      | 'golden-dawn'
      | 'donatur-abadi'
      | 'admin',
    subTarget?: string
  ) => {
    if (view === 'public') {
      if (subTarget) {
        handleNavigateSection(subTarget);
      } else {
        navigate('/');
        window.scrollTo(0, 0);
      }
      return;
    }
    if (view === 'codex') {
      handleNavigateCodexSection(
        (subTarget as OrbitCodexSectionId) || 'rak-blog-codex'
      );
      return;
    }
    if (view === 'kapsul-waktu') {
      handleNavigateKapsulWaktu(
        (subTarget as KapsulWaktuSubmenuId) || 'apa-itu-kapsul-waktu'
      );
      return;
    }
    if (view === 'golden-dawn') {
      handleNavigateGoldenDawn(
        (subTarget as GoldenDawnSubmenuId) || 'apa-itu-golden-dawn'
      );
      return;
    }
    if (view === 'donatur-abadi') {
      handleNavigateDonaturAbadi(
        (subTarget as DonaturAbadiSubmenuId) || 'profil-donatur'
      );
      return;
    }
    openFounderDashboard('keterhubungan');
  };

  const handleQuickEditSection = (key: PillarKey) => {
    setSelectedPillar(key);
    setActiveAdminTab('beranda');
    navigate('/ruang-kendali-pendiri');
    window.scrollTo(0, 0);
  };

  const handleOpenBlogPublisher = () => {
    setEditingBlogId(null);
    setActiveAdminTab('beranda');
    navigate('/ruang-kendali-pendiri');
    setTimeout(() => {
      const form = document.getElementById('blogPublishForm');
      if (form) form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  };

  const handleSaveSection = (
    key: PillarKey,
    payload: {
      title: string;
      image: string;
      desc: string;
      pages?: string[];
      formatting?: TextFormattingConfig;
    }
  ) => {
    const res = updateSectionPillar(sectionData, key, payload);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setSectionData(res.data);
    showToast('Perubahan pada Pilar Beranda berhasil disimpan ke Cloud & Lokal!');
  };

  const handlePublishOrUpdateBlog = (payload: {
    editId: number | null;
    program?: ProgramCategory;
    pdfTotalPages?: number;
    title: string;
    image: string;
    author: string;
    blog: string;
    nextPages?: string[];
    formatting?: TextFormattingConfig;
  }) => {
    const res = upsertOnlineBlog(onlineBlogs, payload, getTodayIndonesian());
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setOnlineBlogs(res.blogs);
    setEditingBlogId(null);
    showToast(
      res.isUpdate
        ? 'Artikel pada Blog Bacaan berhasil diperbarui di Cloud!'
        : 'Artikel baru berhasil ditambahkan ke Blog Bacaan & Cloud!'
    );
  };

  const handleToggleReadBlog = (blogId: number, forceRead?: boolean) => {
    setOnlineBlogs((prev) => toggleBlogReadStatus(prev, blogId, forceRead));
    showToast('Status bacaan anggota pada Blog Bacaan telah diperbarui.');
  };

  const handleMarkAllBlogsRead = () => {
    setOnlineBlogs((prev) =>
      prev.map((item) => ({ ...item, readByMember: true }))
    );
    showToast('Seluruh artikel Blog Bacaan telah ditandai dibaca oleh anggota!');
  };

  const handleAppendNextPage = (blogId: number) => {
    setOnlineBlogs((prev) => appendBlogNextPage(prev, blogId));
    showToast('Halaman selanjutnya baru berhasil ditambahkan pada Blog Bacaan!');
  };

  const handleRemoveNextPage = (blogId: number) => {
    setOnlineBlogs((prev) => removeBlogNextPage(prev, blogId));
    showToast('Halaman selanjutnya terakhir berhasil dihapus dari Blog Bacaan.');
  };

  const handleStartEditBlog = (blogId: number) => {
    setEditingBlogId(blogId);
    setActiveAdminTab('beranda');
    navigate('/ruang-kendali-pendiri');
    setTimeout(() => {
      const form = document.getElementById('blogPublishForm');
      if (form) form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  };

  const handleDeleteBlog = (blogId: number) => {
    setOnlineBlogs((prev) => deleteOnlineBlogById(prev, blogId));
    if (editingBlogId === blogId) {
      setEditingBlogId(null);
    }
    showToast('Artikel berhasil dihapus dari Blog Bacaan & Cloud.');
  };

  const handleUpsertLibraryBook = (payload: {
    editId?: number | null;
    title: string;
    author: string;
    category: string;
    year: string;
    accession?: string;
  }) => {
    const res = upsertLibraryBook(libraryBooks, payload);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setLibraryBooks(res.books);
    showToast(
      res.isUpdate
        ? `Buku "${res.saved.title}" berhasil diperbarui di Katalog Literatur TBI!`
        : `Buku "${res.saved.title}" berhasil ditambahkan ke Katalog Literatur TBI!`
    );
  };

  const handleDeleteLibraryBook = (id: number) => {
    setLibraryBooks((prev) => deleteLibraryBookById(prev, id));
    showToast('Buku berhasil dihapus dari Katalog Literatur TBI.');
  };

  const handleUpdateCodexVolume = (
    volumeId: CodexVolumeId,
    patch: {
      title: string;
      subtitle: string;
      orbitDomain: string;
      accession: string;
      image: string;
      summary: string;
      pages?: string[];
      axioms: string[];
      chapters: CodexVolume['chapters'];
      memberGuide: string;
    }
  ) => {
    const res = updateCodexVolume(codexVolumes, volumeId, patch);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setCodexVolumes(res.volumes);
    showToast(`${res.updated.code} (${res.updated.title}) berhasil diperbarui!`);
  };

  const handleUpsertCodexBlog = (payload: {
    editId?: number | null;
    codexCode: string;
    title: string;
    author: string;
    image: string;
    content: string;
    pages?: string[];
  }) => {
    const res = upsertCodexBlogEntry(codexBlogs, payload, getTodayIndonesian());
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setCodexBlogs(res.entries);
    showToast(
      res.isUpdate
        ? `Anotasi ${res.saved.codexCode} berhasil diperbarui!`
        : `Anotasi baru untuk ${res.saved.codexCode} berhasil ditambahkan ke Rak Blog Codex!`
    );
  };

  const handleDeleteCodexBlog = (id: number) => {
    setCodexBlogs((prev) => deleteCodexBlogById(prev, id));
    showToast('Anotasi berhasil dihapus dari Rak Blog Codex.');
  };

  const handleUpsertKapsulFeature = (payload: {
    editId?: string | null;
    label: string;
    standardKey: string;
    title: string;
    subtitle: string;
    image: string;
    description: string;
    keyPoints: string[];
    pdfDocumentCode: string;
    pdfTotalPages: number;
    pdfOpeningPages: string[];
    pages?: string[];
    isConceptualBlog?: boolean;
  }) => {
    const res = upsertKapsulFeature(kapsulFeatures, payload);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setKapsulFeatures(res.features);
    showToast(
      res.isUpdate
        ? `Materi "${res.saved.label}" di Kapsul Waktu berhasil diperbarui!`
        : `Materi "${res.saved.label}" berhasil ditambahkan ke Kapsul Waktu!`
    );
  };

  const handleDeleteKapsulFeature = (id: string) => {
    setKapsulFeatures((prev) => deleteKapsulFeatureById(prev, id));
    showToast('Materi berhasil dihapus dari Kapsul Waktu.');
  };

  const handleUpsertGaleriArtwork = (payload: {
    editId?: number | null;
    title: string;
    image: string;
    description: string;
    medium: string;
    archiveCode: string;
    author: string;
    pages: string[];
    pdfTotalPages?: number;
  }) => {
    const res = upsertGaleriArtwork(
      galeriArtworks,
      payload,
      getTodayIndonesian()
    );
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setGaleriArtworks(res.artworks);
    showToast(
      res.isUpdate
        ? `Karya "${res.saved.title}" di Galeri Seni berhasil diperbarui!`
        : `Karya "${res.saved.title}" berhasil ditambahkan ke Galeri Seni!`
    );
  };

  const handleDeleteGaleriArtwork = (id: number) => {
    setGaleriArtworks((prev) => deleteGaleriArtworkById(prev, id));
    showToast('Karya berhasil dihapus dari Galeri Seni.');
  };

  const handleUpsertSephirotBlog = (payload: {
    editId?: number | null;
    code: string;
    sephirotScope: string;
    pillar: string;
    esotericMeaning: string;
    title: string;
    author: string;
    image: string;
    summary: string;
    pages: string[];
    pdfTotalPages?: number;
  }) => {
    const res = upsertSephirotBlog(sephirotBlogs, payload, getTodayIndonesian());
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setSephirotBlogs(res.blogs);
    showToast(
      res.isUpdate
        ? `Blog "${res.saved.title}" di Peta Sephirot berhasil diperbarui!`
        : `Blog "${res.saved.title}" berhasil ditambahkan ke Peta Sephirot!`
    );
  };

  const handleDeleteSephirotBlog = (id: number) => {
    setSephirotBlogs((prev) => deleteSephirotBlogById(prev, id));
    showToast('Blog kajian berhasil dihapus dari Peta Sephirot.');
  };

  const handleUpsertGoldenDawnItem = (payload: {
    editId?: number | null;
    code: string;
    category: string;
    image: string;
    title: string;
    description: string;
    author: string;
    pages: string[];
    pdfTotalPages?: number;
  }) => {
    const res = upsertGoldenDawnItem(
      goldenDawnItems,
      payload,
      getTodayIndonesian()
    );
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setGoldenDawnItems(res.items);
    showToast(
      res.isUpdate
        ? `Materi "${res.saved.title}" di Golden Dawn berhasil diperbarui!`
        : `Materi "${res.saved.title}" berhasil ditambahkan ke Golden Dawn!`
    );
  };

  const handleDeleteGoldenDawnItem = (id: number) => {
    setGoldenDawnItems((prev) => deleteGoldenDawnItemById(prev, id));
    showToast('Materi Konsep Blog berhasil dihapus dari Golden Dawn.');
  };

  const handleUpsertVideoItem = (payload: {
    episodeNumber?: number | null;
    title: string;
    description: string;
    duration: string;
    category: string;
    thumbnail: string;
    keyTakeaways: string[];
    pages?: string[];
  }) => {
    const res = upsertGoldenDawnVideoItem(videoRegistry, payload);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setVideoRegistry(res.registry);
    showToast(
      res.isUpdate
        ? `Media Video Episode #${res.saved.episodeNumber} berhasil diperbarui!`
        : `Media Video Episode #${res.saved.episodeNumber} berhasil ditambahkan!`
    );
  };

  const handleDeleteVideoEpisode = (episodeNumber: number) => {
    setVideoRegistry((prev) =>
      deleteGoldenDawnVideoEpisode(prev, episodeNumber)
    );
    showToast(`Media Video Episode #${episodeNumber} berhasil dihapus.`);
  };

  const handleUpsertEnergiEmasPillar = (payload: {
    editId?: string | null;
    title: string;
    subtitle: string;
    image: string;
    description: string;
    pages?: string[];
    corePrinciples: string[];
    blogTitle: string;
    blogDescription: string;
    blogPages?: string[];
    blogAuthor: string;
  }) => {
    const res = upsertEnergiEmasPillar(
      energiEmasPillars,
      payload,
      getTodayIndonesian()
    );
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setEnergiEmasPillars(res.pillars);
    showToast(
      res.isUpdate
        ? `Pilar "${res.saved.title}" di Energi Emas berhasil diperbarui!`
        : `Pilar "${res.saved.title}" berhasil ditambahkan ke Energi Emas!`
    );
  };

  const handleDeleteEnergiEmasPillar = (id: string) => {
    setEnergiEmasPillars((prev) => deleteEnergiEmasPillarById(prev, id));
    showToast('Pilar Energi Emas berhasil dihapus.');
  };

  const handleUpsertEndowmentDonor = (payload: {
    editId?: number | null;
    name: string;
    titleRole: string;
    tier: DonorEndowmentTier;
    endowmentFund: string;
    endowmentYear: string;
    legacyContribution: string;
    biography: string;
    pages?: string[];
    motto: string;
    milestones: string[];
    portrait: string;
  }) => {
    const res = upsertEndowmentDonor(endowmentDonors, payload);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setEndowmentDonors(res.donors);
    showToast(
      res.isUpdate
        ? `Profil donatur "${res.saved.name}" berhasil diperbarui!`
        : `Donatur abadi "${res.saved.name}" berhasil ditambahkan ke Profil Donatur!`
    );
  };

  const handleDeleteEndowmentDonor = (id: number) => {
    setEndowmentDonors((prev) => deleteEndowmentDonorById(prev, id));
    showToast('Donatur abadi berhasil dihapus dari Profil Donatur.');
  };

  const handleUpsertManuscriptDonor = (payload: {
    editId?: number | null;
    manuscriptTitle: string;
    donorName: string;
    originEra: string;
    donatedDate: string;
    category: ManuscriptArchiveCategory;
    conditionStatus: string;
    provenanceSummary: string;
    restorationHistory: string[];
    coverImage: string;
    pages: string[];
    pdfTotalPages?: number;
  }) => {
    const res = upsertManuscriptDonor(manuscriptDonors, payload);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setManuscriptDonors(res.manuscripts);
    showToast(
      res.isUpdate
        ? `Naskah "${res.saved.manuscriptTitle}" berhasil diperbarui!`
        : `Naskah "${res.saved.manuscriptTitle}" berhasil ditambahkan ke Donatur Naskah!`
    );
  };

  const handleDeleteManuscriptDonor = (id: number) => {
    setManuscriptDonors((prev) => deleteManuscriptDonorById(prev, id));
    showToast('Arsip naskah berhasil dihapus dari Donatur Naskah.');
  };

  const handleUpdateClosingTribute = (patch: Partial<ClosingTributeData>) => {
    const res = updateClosingTribute(closingTribute, patch);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setClosingTribute(res.closing);
    showToast(
      'Halaman Penutup Penjaga Gerbang Lentera Esoteris berhasil diperbarui!'
    );
  };

  const applyReorderList = <T,>(
    current: T[],
    setter: React.Dispatch<React.SetStateAction<T[]>>,
    isTarget: (item: T) => boolean,
    direction: ReorderDirection,
    filterGroup?: (item: T) => boolean
  ) => {
    const next = moveMatchingArrayItem(current, isTarget, direction, filterGroup);
    if (next === current) return;
    setter(next);
    showToast('Urutan materi berhasil diperbarui & disimpan ke Cloud!');
  };

  const handleReorderOnlineBlog = (
    blogId: number,
    direction: ReorderDirection,
    visibleIds?: number[]
  ) =>
    applyReorderList(
      onlineBlogs,
      setOnlineBlogs,
      (b) => b.id === blogId,
      direction,
      visibleIds ? (b) => visibleIds.includes(b.id) : undefined
    );

  const handleReorderLibraryBook = (
    bookId: number,
    direction: ReorderDirection,
    visibleIds?: number[]
  ) =>
    applyReorderList(
      libraryBooks,
      setLibraryBooks,
      (b) => b.id === bookId,
      direction,
      visibleIds ? (b) => visibleIds.includes(b.id) : undefined
    );

  const handleReorderCodexVolume = (
    volumeId: CodexVolumeId,
    direction: ReorderDirection
  ) =>
    applyReorderList(
      codexVolumes,
      setCodexVolumes,
      (v) => v.id === volumeId,
      direction
    );

  const handleReorderCodexBlog = (
    entryId: number,
    direction: ReorderDirection,
    visibleIds?: number[]
  ) =>
    applyReorderList(
      codexBlogs,
      setCodexBlogs,
      (c) => c.id === entryId,
      direction,
      visibleIds ? (c) => visibleIds.includes(c.id) : undefined
    );

  const handleReorderKapsulFeature = (
    featureId: string,
    direction: ReorderDirection,
    visibleIds?: string[]
  ) =>
    applyReorderList(
      kapsulFeatures,
      setKapsulFeatures,
      (f) => f.id === featureId,
      direction,
      visibleIds ? (f) => visibleIds.includes(f.id) : undefined
    );

  const handleReorderGaleriArtwork = (
    artId: number,
    direction: ReorderDirection,
    visibleIds?: number[]
  ) =>
    applyReorderList(
      galeriArtworks,
      setGaleriArtworks,
      (g) => g.id === artId,
      direction,
      visibleIds ? (g) => visibleIds.includes(g.id) : undefined
    );

  const handleReorderSephirotBlog = (
    blogId: number,
    direction: ReorderDirection,
    visibleIds?: number[]
  ) =>
    applyReorderList(
      sephirotBlogs,
      setSephirotBlogs,
      (s) => s.id === blogId,
      direction,
      visibleIds ? (s) => visibleIds.includes(s.id) : undefined
    );

  const handleReorderGoldenDawnItem = (
    itemId: number,
    direction: ReorderDirection,
    visibleIds?: number[]
  ) =>
    applyReorderList(
      goldenDawnItems,
      setGoldenDawnItems,
      (g) => g.id === itemId,
      direction,
      visibleIds ? (g) => visibleIds.includes(g.id) : undefined
    );

  const handleReorderVideoEpisode = (
    episodeNumber: number,
    direction: ReorderDirection,
    visibleEpisodeNumbers?: number[]
  ) => {
    const next = reorderGoldenDawnVideoEpisode(
      videoRegistry,
      episodeNumber,
      direction,
      visibleEpisodeNumbers
    );
    if (next === videoRegistry) return;
    setVideoRegistry(next);
    showToast('Urutan Media Video Golden Dawn diperbarui & disimpan ke Cloud!');
  };

  const handleReorderEnergiEmasPillar = (
    pillarId: string,
    direction: ReorderDirection,
    visibleIds?: string[]
  ) =>
    applyReorderList(
      energiEmasPillars,
      setEnergiEmasPillars,
      (p) => p.id === pillarId,
      direction,
      visibleIds ? (p) => visibleIds.includes(p.id) : undefined
    );

  const handleReorderEndowmentDonor = (
    donorId: number,
    direction: ReorderDirection,
    visibleIds?: number[]
  ) =>
    applyReorderList(
      endowmentDonors,
      setEndowmentDonors,
      (d) => d.id === donorId,
      direction,
      visibleIds ? (d) => visibleIds.includes(d.id) : undefined
    );

  const handleReorderManuscriptDonor = (
    msId: number,
    direction: ReorderDirection,
    visibleIds?: number[]
  ) =>
    applyReorderList(
      manuscriptDonors,
      setManuscriptDonors,
      (m) => m.id === msId,
      direction,
      visibleIds ? (m) => visibleIds.includes(m.id) : undefined
    );

  const handleChangeAppearance = (next: SystemAppearanceConfig) => {
    setAppearance(next);
    showToast('Pengaturan warna & jenis huruf sistem telah diperbarui.');
  };

  const handleChangeBetaFontScale = (scale: number) => {
    setAppearance((prev) => applySystemFontChoice(prev, { fontScale: scale }));
    showToast(`Skala baca seluler disesuaikan ke ${Math.round(scale * 100)}%.`);
  };

  const handleResetDefaults = () => {
    setSectionData(DEFAULT_SECTION_DATA);
    setOnlineBlogs(DEFAULT_ONLINE_BLOGS);
    setLibraryBooks(DEFAULT_LIBRARY_BOOKS);
    setCodexVolumes(DEFAULT_CODEX_VOLUMES);
    setCodexBlogs(DEFAULT_CODEX_BLOGS);
    setKapsulFeatures(KAPSUL_WAKTU_FEATURES);
    setGaleriArtworks(GALERI_SENI_ARTWORKS);
    setSephirotBlogs(DEFAULT_SEPHIROT_BLOGS);
    setGoldenDawnItems(GOLDEN_DAWN_ITEMS);
    setVideoRegistry(DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY);
    setEnergiEmasPillars(GOLDEN_DAWN_ENERGI_EMAS);
    setEndowmentDonors(ETERNAL_ENDOWMENT_DONORS);
    setManuscriptDonors(MANUSCRIPT_DONORS);
    setClosingTribute(PENJAGA_GERBANG_CLOSING);
    setAppearance(DEFAULT_SYSTEM_APPEARANCE);
    setEditingBlogId(null);
    showToast(
      'Seluruh 6 modul dan tampilan Sanctum telah dikembalikan ke pengaturan awal.'
    );
  };

  const handleSubmitNewBook = (payload: {
    title: string;
    author: string;
    category: string;
  }) => {
    const yearStr = new Date().getFullYear().toString();
    const res = addLibraryBook(libraryBooks, payload, yearStr);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setLibraryBooks(res.books);
    setActiveActionModal(null);
    handleNavigateSection('katalog-literatur');
    showToast(
      `Buku "${res.added.title}" berhasil ditambahkan ke Katalog Literatur TBI!`
    );
  };

  const handleSubmitCommunityForm = (titleName: string) => {
    setActiveActionModal(null);
    showToast(
      `Terima kasih! Formulir "${titleName}" telah diterima oleh Dewan TBI.`
    );
  };

  const handleChangeLanguage = (lang: SiteLanguage) => {
    setActiveLanguage(lang);
    showToast(
      `Bahasa situs web berhasil diatur ke: ${lang.name} (${lang.nativeLabel})`
    );
  };

  const renderFooter = () => (
    <Footer
      onOpenBlogPublisher={handleOpenBlogPublisher}
      onOpenActionModal={(action) => setActiveActionModal(action)}
      onOpenLegalPolicy={(policy) => setActiveLegalPolicy(policy)}
      activeLanguage={activeLanguage}
      onChangeLanguage={handleChangeLanguage}
      onNavigateBeranda={() => setReadingBlogId(null)}
    />
  );

  return (
    <div
      id="top"
      className="esoteric-white-bg min-h-screen flex flex-col selection:bg-[#141888] selection:text-white"
    >
      <Routes>
        {/* / (Beranda Publik - protected by BlurredSanctumGate) */}
        <Route
          path="/"
          element={
            <BlurredSanctumGate>
              <Header
                activeLanguage={activeLanguage}
                onNavigateBeranda={() => setReadingBlogId(null)}
                onNavigateOrbitCodexFront={handleOpenCodexFront}
                onNavigateCodexSection={handleNavigateCodexSection}
                onNavigateKapsulWaktu={handleNavigateKapsulWaktu}
                onNavigateGoldenDawn={handleNavigateGoldenDawn}
                onNavigateDonaturAbadi={handleNavigateDonaturAbadi}
              />
              <PublicSanctumView
                sectionData={sectionData}
                onlineBlogs={onlineBlogs}
                libraryBooks={libraryBooks}
                activeReadingBlogId={readingBlogId}
                onQuickEditSection={handleQuickEditSection}
                onOpenBlogPublisher={handleOpenBlogPublisher}
                onReadBlog={(id) => setReadingBlogId(id)}
                onCloseReadingBlog={() => setReadingBlogId(null)}
                onToggleReadBlog={(id, forceRead) =>
                  handleToggleReadBlog(id, forceRead)
                }
                onMarkAllBlogsRead={handleMarkAllBlogsRead}
                onAppendNextPage={handleAppendNextPage}
                onRemoveNextPage={handleRemoveNextPage}
                onEditBlog={handleStartEditBlog}
                onDeleteBlog={handleDeleteBlog}
                onOpenActionModal={(action) => setActiveActionModal(action)}
                onSwitchToAdmin={() => openFounderDashboard('beranda')}
                onNavigatePublicTarget={handleNavigatePublicTarget}
                fontScale={appearance.fontScale}
                onChangeFontScale={handleChangeBetaFontScale}
              />
              {renderFooter()}
            </BlurredSanctumGate>
          }
        />

        {/* /member/* protected by BlurredSanctumGate */}
        <Route
          path="/member/*"
          element={
            <BlurredSanctumGate>
              <Header
                activeLanguage={activeLanguage}
                onNavigateBeranda={() => setReadingBlogId(null)}
                onNavigateOrbitCodexFront={handleOpenCodexFront}
                onNavigateCodexSection={handleNavigateCodexSection}
                onNavigateKapsulWaktu={handleNavigateKapsulWaktu}
                onNavigateGoldenDawn={handleNavigateGoldenDawn}
                onNavigateDonaturAbadi={handleNavigateDonaturAbadi}
              />
              <Routes>
                <Route
                  path="/"
                  element={<Navigate to="/member/orbit-codex" replace />}
                />
                <Route
                  path="/orbit-codex"
                  element={
                    <OrbitCodexView
                      activeCodexPage={activeCodexPage}
                      codexVolumes={codexVolumes}
                      codexBlogs={codexBlogs}
                      onAddCodexBlog={(payload) => handleUpsertCodexBlog(payload)}
                      onNavigateCodexSection={handleNavigateCodexSection}
                      onOpenFounderDashboard={() => openFounderDashboard('codex')}
                      onBackToBeranda={() => {
                        navigate('/');
                        window.scrollTo(0, 0);
                      }}
                      onNavigatePublicTarget={handleNavigatePublicTarget}
                      fontScale={appearance.fontScale}
                      onChangeFontScale={handleChangeBetaFontScale}
                      resetSignal={codexResetNonce}
                    />
                  }
                />
                <Route
                  path="/kapsul-waktu"
                  element={
                    <KapsulWaktuView
                      activeSubmenu={activeKapsulSubmenu}
                      kapsulFeatures={kapsulFeatures}
                      galeriArtworks={galeriArtworks}
                      sephirotBlogs={sephirotBlogs}
                      onSelectSubmenu={handleNavigateKapsulWaktu}
                      onOpenFounderDashboard={() => openFounderDashboard('kapsul')}
                      onBackToBeranda={() => {
                        navigate('/');
                        window.scrollTo(0, 0);
                      }}
                      onNavigatePublicTarget={handleNavigatePublicTarget}
                      fontScale={appearance.fontScale}
                      onChangeFontScale={handleChangeBetaFontScale}
                      resetSignal={kapsulResetNonce}
                    />
                  }
                />
                <Route
                  path="/golden-dawn"
                  element={
                    <GoldenDawnView
                      activeSubmenu={activeGoldenDawnSubmenu}
                      goldenDawnItems={goldenDawnItems}
                      videoRegistry={videoRegistry}
                      energiEmasPillars={energiEmasPillars}
                      onSelectSubmenu={handleNavigateGoldenDawn}
                      onOpenFounderDashboard={() =>
                        openFounderDashboard('golden-dawn')
                      }
                      onBackToBeranda={() => {
                        navigate('/');
                        window.scrollTo(0, 0);
                      }}
                      onNavigatePublicTarget={handleNavigatePublicTarget}
                      fontScale={appearance.fontScale}
                      onChangeFontScale={handleChangeBetaFontScale}
                      resetSignal={goldenDawnResetNonce}
                    />
                  }
                />
                <Route
                  path="/donatur-abadi"
                  element={
                    <DonaturAbadiView
                      activeSubmenu={activeDonaturAbadiSubmenu}
                      endowmentDonors={endowmentDonors}
                      manuscriptDonors={manuscriptDonors}
                      closingTribute={closingTribute}
                      onSelectSubmenu={handleNavigateDonaturAbadi}
                      onOpenFounderDashboard={() => openFounderDashboard('donatur')}
                      onBackToBeranda={() => {
                        navigate('/');
                        window.scrollTo(0, 0);
                      }}
                      onNavigatePublicTarget={handleNavigatePublicTarget}
                      fontScale={appearance.fontScale}
                      onChangeFontScale={handleChangeBetaFontScale}
                      resetSignal={donaturResetNonce}
                    />
                  }
                />
              </Routes>
              {renderFooter()}
            </BlurredSanctumGate>
          }
        />

        {/* /aktivasi-member route for Gmail invite completion */}
        <Route path="/aktivasi-member" element={<MemberActivationView />} />

        {/* Secret founder route /ruang-kendali-pendiri with auth gate */}
        <Route
          path="/ruang-kendali-pendiri"
          element={
            <>
              <Header activeLanguage={activeLanguage} />
              <AdminRouteGate
                syncStatus={syncStatus}
                activeTab={activeAdminTab}
                onSelectTab={setActiveAdminTab}
                sectionData={sectionData}
                selectedPillar={selectedPillar}
                onSelectPillar={setSelectedPillar}
                onSaveSection={handleSaveSection}
                onlineBlogs={onlineBlogs}
                editingBlogId={editingBlogId}
                onCancelEditBlog={() => setEditingBlogId(null)}
                onPublishOrUpdateBlog={handlePublishOrUpdateBlog}
                onAppendNextPage={handleAppendNextPage}
                onRemoveNextPage={handleRemoveNextPage}
                onStartEditBlog={handleStartEditBlog}
                onDeleteBlog={handleDeleteBlog}
                onReorderOnlineBlog={handleReorderOnlineBlog}
                libraryBooks={libraryBooks}
                onUpsertLibraryBook={handleUpsertLibraryBook}
                onDeleteLibraryBook={handleDeleteLibraryBook}
                onReorderLibraryBook={handleReorderLibraryBook}
                codexVolumes={codexVolumes}
                codexBlogs={codexBlogs}
                onUpdateCodexVolume={handleUpdateCodexVolume}
                onReorderCodexVolume={handleReorderCodexVolume}
                onUpsertCodexBlog={handleUpsertCodexBlog}
                onDeleteCodexBlog={handleDeleteCodexBlog}
                onReorderCodexBlog={handleReorderCodexBlog}
                kapsulFeatures={kapsulFeatures}
                galeriArtworks={galeriArtworks}
                sephirotBlogs={sephirotBlogs}
                onUpsertKapsulFeature={handleUpsertKapsulFeature}
                onDeleteKapsulFeature={handleDeleteKapsulFeature}
                onReorderKapsulFeature={handleReorderKapsulFeature}
                onUpsertGaleriArtwork={handleUpsertGaleriArtwork}
                onDeleteGaleriArtwork={handleDeleteGaleriArtwork}
                onReorderGaleriArtwork={handleReorderGaleriArtwork}
                onUpsertSephirotBlog={handleUpsertSephirotBlog}
                onDeleteSephirotBlog={handleDeleteSephirotBlog}
                onReorderSephirotBlog={handleReorderSephirotBlog}
                goldenDawnItems={goldenDawnItems}
                videoRegistry={videoRegistry}
                energiEmasPillars={energiEmasPillars}
                onUpsertGoldenDawnItem={handleUpsertGoldenDawnItem}
                onDeleteGoldenDawnItem={handleDeleteGoldenDawnItem}
                onReorderGoldenDawnItem={handleReorderGoldenDawnItem}
                onUpsertVideoItem={handleUpsertVideoItem}
                onDeleteVideoEpisode={handleDeleteVideoEpisode}
                onReorderVideoEpisode={handleReorderVideoEpisode}
                onUpsertEnergiEmasPillar={handleUpsertEnergiEmasPillar}
                onDeleteEnergiEmasPillar={handleDeleteEnergiEmasPillar}
                onReorderEnergiEmasPillar={handleReorderEnergiEmasPillar}
                endowmentDonors={endowmentDonors}
                manuscriptDonors={manuscriptDonors}
                closingTribute={closingTribute}
                onUpsertEndowmentDonor={handleUpsertEndowmentDonor}
                onDeleteEndowmentDonor={handleDeleteEndowmentDonor}
                onReorderEndowmentDonor={handleReorderEndowmentDonor}
                onUpsertManuscriptDonor={handleUpsertManuscriptDonor}
                onDeleteManuscriptDonor={handleDeleteManuscriptDonor}
                onReorderManuscriptDonor={handleReorderManuscriptDonor}
                onUpdateClosingTribute={handleUpdateClosingTribute}
                appearance={appearance}
                onChangeAppearance={handleChangeAppearance}
                onNavigatePublicTarget={handleNavigatePublicTarget}
                onResetDefaults={handleResetDefaults}
                onSwitchToPublic={() => {
                  navigate('/');
                  window.scrollTo(0, 0);
                }}
              />
              {renderFooter()}
            </>
          }
        />

        {/* Redirect /admin to / to obscure admin route */}
        <Route path="/admin" element={<Navigate to="/" replace />} />
        <Route path="/admin/*" element={<Navigate to="/" replace />} />

        {/* Fallback unknown route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <InteractiveFooterModal
        activeLegalPolicy={activeLegalPolicy}
        activeActionModal={activeActionModal}
        onClose={() => {
          setActiveLegalPolicy(null);
          setActiveActionModal(null);
        }}
        onSubmitNewBook={handleSubmitNewBook}
        onSubmitCommunityForm={handleSubmitCommunityForm}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-[#0B0F4C] border border-amber-300 text-white shadow-2xl"
        >
          <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0" />
          <span className="text-xs sm:text-sm font-medium">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
