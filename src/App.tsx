/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  PillarKey,
  ProgramCategory,
  MainViewMode,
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
} from './utils/sanctumLogic';
import { Header } from './components/Header';
import { PublicSanctumView } from './components/PublicSanctumView';
import { OrbitCodexView } from './components/OrbitCodexView';
import { KapsulWaktuView } from './components/KapsulWaktuView';
import { GoldenDawnView } from './components/GoldenDawnView';
import { DonaturAbadiView } from './components/DonaturAbadiView';
import { FounderAdminView } from './components/FounderAdminView';
import { BlogReaderModal, InteractiveFooterModal } from './components/Modals';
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

export default function App() {
  const [activeView, setActiveView] = useState<MainViewMode>('public');
  const [activeAdminTab, setActiveAdminTab] =
    useState<FounderAdminTab>('keterhubungan');
  const [activeCodexPage, setActiveCodexPage] =
    useState<OrbitCodexPageMode>('front');
  const [activeKapsulSubmenu, setActiveKapsulSubmenu] =
    useState<KapsulWaktuSubmenuId>('apa-itu-kapsul-waktu');
  const [activeGoldenDawnSubmenu, setActiveGoldenDawnSubmenu] =
    useState<GoldenDawnSubmenuId>('apa-itu-golden-dawn');
  const [activeDonaturAbadiSubmenu, setActiveDonaturAbadiSubmenu] =
    useState<DonaturAbadiSubmenuId>('profil-donatur');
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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SECTIONS, JSON.stringify(sectionData));
      localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(onlineBlogs));
      localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(libraryBooks));
      localStorage.setItem(
        STORAGE_KEYS.CODEX_VOLUMES,
        JSON.stringify(codexVolumes)
      );
      localStorage.setItem(
        STORAGE_KEYS.CODEX_BLOGS,
        JSON.stringify(codexBlogs)
      );
      localStorage.setItem(
        STORAGE_KEYS.KAPSUL_FEATURES,
        JSON.stringify(kapsulFeatures)
      );
      localStorage.setItem(
        STORAGE_KEYS.GALERI_ARTWORKS,
        JSON.stringify(galeriArtworks)
      );
      localStorage.setItem(
        STORAGE_KEYS.SEPHIROT_BLOGS,
        JSON.stringify(sephirotBlogs)
      );
      localStorage.setItem(
        STORAGE_KEYS.GOLDEN_DAWN_ITEMS,
        JSON.stringify(goldenDawnItems)
      );
      localStorage.setItem(
        STORAGE_KEYS.GOLDEN_DAWN_VIDEOS,
        JSON.stringify(videoRegistry)
      );
      localStorage.setItem(
        STORAGE_KEYS.ENERGI_EMAS,
        JSON.stringify(energiEmasPillars)
      );
      localStorage.setItem(
        STORAGE_KEYS.ENDOWMENT_DONORS,
        JSON.stringify(endowmentDonors)
      );
      localStorage.setItem(
        STORAGE_KEYS.MANUSCRIPT_DONORS,
        JSON.stringify(manuscriptDonors)
      );
      localStorage.setItem(
        STORAGE_KEYS.CLOSING_TRIBUTE,
        JSON.stringify(closingTribute)
      );
      localStorage.setItem(
        STORAGE_KEYS.APPEARANCE,
        JSON.stringify(appearance)
      );
    } catch {
      // ignore storage errors
    }
  }, [
    sectionData,
    onlineBlogs,
    libraryBooks,
    codexVolumes,
    codexBlogs,
    kapsulFeatures,
    galeriArtworks,
    sephirotBlogs,
    goldenDawnItems,
    videoRegistry,
    energiEmasPillars,
    endowmentDonors,
    manuscriptDonors,
    closingTribute,
    appearance,
  ]);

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
    setActiveView('admin');
    window.scrollTo(0, 0);
  };

  const handleNavigateSection = (sectionId: string) => {
    setActiveView('public');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  const handleOpenCodexFront = () => {
    setActiveView('codex');
    setActiveCodexPage('front');
    window.scrollTo(0, 0);
  };

  const handleNavigateCodexSection = (sectionId: OrbitCodexSectionId) => {
    setActiveView('codex');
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
    setActiveView('kapsul-waktu');
    setActiveKapsulSubmenu(submenuId);
    if (submenuId === 'galeri-seni' || submenuId === 'peta-sephirot') {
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
    setActiveView('golden-dawn');
    setActiveGoldenDawnSubmenu(submenuId);
    window.scrollTo(0, 0);
  };

  const handleNavigateDonaturAbadi = (submenuId: DonaturAbadiSubmenuId) => {
    setActiveView('donatur-abadi');
    setActiveDonaturAbadiSubmenu(submenuId);
    window.scrollTo(0, 0);
  };

  const handleNavigatePublicTarget = (
    view: MainViewMode,
    subTarget?: string
  ) => {
    if (view === 'public') {
      if (subTarget) {
        handleNavigateSection(subTarget);
      } else {
        setActiveView('public');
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
    setActiveView('admin');
    window.scrollTo(0, 0);
  };

  const handleOpenBlogPublisher = () => {
    setEditingBlogId(null);
    setActiveAdminTab('beranda');
    setActiveView('admin');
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
      formatting?: TextFormattingConfig;
    }
  ) => {
    const res = updateSectionPillar(sectionData, key, payload);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    setSectionData(res.data);
    showToast('Perubahan pada Pilar Beranda berhasil disimpan!');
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
        ? 'Artikel pada Blog Bacaan berhasil diperbarui!'
        : 'Artikel baru berhasil ditambahkan ke Blog Bacaan!'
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
    setActiveView('admin');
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
    showToast('Artikel berhasil dihapus dari Blog Bacaan.');
  };

  // Katalog Literatur CRUD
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

  // Orbit Codex CRUD
  const handleUpdateCodexVolume = (
    volumeId: CodexVolumeId,
    patch: {
      title: string;
      subtitle: string;
      orbitDomain: string;
      accession: string;
      image: string;
      summary: string;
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

  // Kapsul Waktu CRUD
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

  // Golden Dawn CRUD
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
    corePrinciples: string[];
    blogTitle: string;
    blogDescription: string;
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

  // Donatur Abadi CRUD
  const handleUpsertEndowmentDonor = (payload: {
    editId?: number | null;
    name: string;
    titleRole: string;
    tier: DonorEndowmentTier;
    endowmentFund: string;
    endowmentYear: string;
    legacyContribution: string;
    biography: string;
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
    showToast('Halaman Penutup Penjaga Gerbang Lentera Esoteris berhasil diperbarui!');
  };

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
    showToast('Seluruh 6 modul dan tampilan Sanctum telah dikembalikan ke pengaturan awal.');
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

  const readingBlog =
    readingBlogId !== null
      ? onlineBlogs.find((b) => b.id === readingBlogId) || null
      : null;

  return (
    <div
      id="top"
      className="esoteric-white-bg min-h-screen flex flex-col selection:bg-[#141888] selection:text-white"
    >
      <Header
        activeView={activeView}
        activeCodexPage={activeCodexPage}
        activeKapsulSubmenu={activeKapsulSubmenu}
        activeGoldenDawnSubmenu={activeGoldenDawnSubmenu}
        activeDonaturAbadiSubmenu={activeDonaturAbadiSubmenu}
        onlineBlogs={onlineBlogs}
        onSwitchView={(v) => {
          setActiveView(v);
          if (v === 'admin') setActiveAdminTab('keterhubungan');
          if (v === 'codex') setActiveCodexPage('front');
          if (v === 'kapsul-waktu')
            setActiveKapsulSubmenu('apa-itu-kapsul-waktu');
          if (v === 'golden-dawn')
            setActiveGoldenDawnSubmenu('apa-itu-golden-dawn');
          if (v === 'donatur-abadi')
            setActiveDonaturAbadiSubmenu('profil-donatur');
          window.scrollTo(0, 0);
        }}
        onNavigateSection={handleNavigateSection}
        onReadBlog={(id) => setReadingBlogId(id)}
        onNavigateCodex={handleNavigateCodexSection}
        onOpenCodexFront={handleOpenCodexFront}
        onNavigateKapsulWaktu={handleNavigateKapsulWaktu}
        onNavigateGoldenDawn={handleNavigateGoldenDawn}
        onNavigateDonaturAbadi={handleNavigateDonaturAbadi}
        activeLanguage={activeLanguage}
      />

      {activeView === 'public' ? (
        <PublicSanctumView
          sectionData={sectionData}
          onlineBlogs={onlineBlogs}
          libraryBooks={libraryBooks}
          onQuickEditSection={handleQuickEditSection}
          onOpenBlogPublisher={handleOpenBlogPublisher}
          onReadBlog={(id) => setReadingBlogId(id)}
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
      ) : activeView === 'codex' ? (
        <OrbitCodexView
          activeCodexPage={activeCodexPage}
          codexVolumes={codexVolumes}
          codexBlogs={codexBlogs}
          onAddCodexBlog={(payload) => handleUpsertCodexBlog(payload)}
          onNavigateCodexSection={handleNavigateCodexSection}
          onOpenFounderDashboard={() => openFounderDashboard('codex')}
          onBackToBeranda={() => {
            setActiveView('public');
            window.scrollTo(0, 0);
          }}
          onNavigatePublicTarget={handleNavigatePublicTarget}
          fontScale={appearance.fontScale}
          onChangeFontScale={handleChangeBetaFontScale}
        />
      ) : activeView === 'kapsul-waktu' ? (
        <KapsulWaktuView
          activeSubmenu={activeKapsulSubmenu}
          kapsulFeatures={kapsulFeatures}
          galeriArtworks={galeriArtworks}
          sephirotBlogs={sephirotBlogs}
          onSelectSubmenu={handleNavigateKapsulWaktu}
          onOpenFounderDashboard={() => openFounderDashboard('kapsul')}
          onBackToBeranda={() => {
            setActiveView('public');
            window.scrollTo(0, 0);
          }}
          onNavigatePublicTarget={handleNavigatePublicTarget}
          fontScale={appearance.fontScale}
          onChangeFontScale={handleChangeBetaFontScale}
        />
      ) : activeView === 'golden-dawn' ? (
        <GoldenDawnView
          activeSubmenu={activeGoldenDawnSubmenu}
          goldenDawnItems={goldenDawnItems}
          videoRegistry={videoRegistry}
          energiEmasPillars={energiEmasPillars}
          onSelectSubmenu={handleNavigateGoldenDawn}
          onOpenFounderDashboard={() => openFounderDashboard('golden-dawn')}
          onBackToBeranda={() => {
            setActiveView('public');
            window.scrollTo(0, 0);
          }}
          onNavigatePublicTarget={handleNavigatePublicTarget}
          fontScale={appearance.fontScale}
          onChangeFontScale={handleChangeBetaFontScale}
        />
      ) : activeView === 'donatur-abadi' ? (
        <DonaturAbadiView
          activeSubmenu={activeDonaturAbadiSubmenu}
          endowmentDonors={endowmentDonors}
          manuscriptDonors={manuscriptDonors}
          closingTribute={closingTribute}
          onSelectSubmenu={handleNavigateDonaturAbadi}
          onOpenFounderDashboard={() => openFounderDashboard('donatur')}
          onBackToBeranda={() => {
            setActiveView('public');
            window.scrollTo(0, 0);
          }}
          onNavigatePublicTarget={handleNavigatePublicTarget}
          fontScale={appearance.fontScale}
          onChangeFontScale={handleChangeBetaFontScale}
        />
      ) : (
        <FounderAdminView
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
          libraryBooks={libraryBooks}
          onUpsertLibraryBook={handleUpsertLibraryBook}
          onDeleteLibraryBook={handleDeleteLibraryBook}
          codexVolumes={codexVolumes}
          codexBlogs={codexBlogs}
          onUpdateCodexVolume={handleUpdateCodexVolume}
          onUpsertCodexBlog={handleUpsertCodexBlog}
          onDeleteCodexBlog={handleDeleteCodexBlog}
          kapsulFeatures={kapsulFeatures}
          galeriArtworks={galeriArtworks}
          sephirotBlogs={sephirotBlogs}
          onUpsertKapsulFeature={handleUpsertKapsulFeature}
          onDeleteKapsulFeature={handleDeleteKapsulFeature}
          onUpsertGaleriArtwork={handleUpsertGaleriArtwork}
          onDeleteGaleriArtwork={handleDeleteGaleriArtwork}
          onUpsertSephirotBlog={handleUpsertSephirotBlog}
          onDeleteSephirotBlog={handleDeleteSephirotBlog}
          goldenDawnItems={goldenDawnItems}
          videoRegistry={videoRegistry}
          energiEmasPillars={energiEmasPillars}
          onUpsertGoldenDawnItem={handleUpsertGoldenDawnItem}
          onDeleteGoldenDawnItem={handleDeleteGoldenDawnItem}
          onUpsertVideoItem={handleUpsertVideoItem}
          onDeleteVideoEpisode={handleDeleteVideoEpisode}
          onUpsertEnergiEmasPillar={handleUpsertEnergiEmasPillar}
          onDeleteEnergiEmasPillar={handleDeleteEnergiEmasPillar}
          endowmentDonors={endowmentDonors}
          manuscriptDonors={manuscriptDonors}
          closingTribute={closingTribute}
          onUpsertEndowmentDonor={handleUpsertEndowmentDonor}
          onDeleteEndowmentDonor={handleDeleteEndowmentDonor}
          onUpsertManuscriptDonor={handleUpsertManuscriptDonor}
          onDeleteManuscriptDonor={handleDeleteManuscriptDonor}
          onUpdateClosingTribute={handleUpdateClosingTribute}
          appearance={appearance}
          onChangeAppearance={handleChangeAppearance}
          onNavigatePublicTarget={handleNavigatePublicTarget}
          onResetDefaults={handleResetDefaults}
          onSwitchToPublic={() => {
            setActiveView('public');
            window.scrollTo(0, 0);
          }}
        />
      )}

      <Footer
        onSwitchView={(v) => {
          setActiveView(v);
          if (v === 'admin') setActiveAdminTab('keterhubungan');
          if (v === 'codex') setActiveCodexPage('front');
          if (v === 'kapsul-waktu')
            setActiveKapsulSubmenu('apa-itu-kapsul-waktu');
          if (v === 'golden-dawn')
            setActiveGoldenDawnSubmenu('apa-itu-golden-dawn');
          if (v === 'donatur-abadi')
            setActiveDonaturAbadiSubmenu('profil-donatur');
          window.scrollTo(0, 0);
        }}
        onNavigateSection={handleNavigateSection}
        onOpenBlogPublisher={handleOpenBlogPublisher}
        onOpenActionModal={(action) => setActiveActionModal(action)}
        onOpenLegalPolicy={(policy) => setActiveLegalPolicy(policy)}
        activeLanguage={activeLanguage}
        onChangeLanguage={handleChangeLanguage}
      />

      <BlogReaderModal
        blog={readingBlog}
        onClose={() => setReadingBlogId(null)}
        onMarkAsRead={(blogId) => handleToggleReadBlog(blogId, true)}
      />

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
