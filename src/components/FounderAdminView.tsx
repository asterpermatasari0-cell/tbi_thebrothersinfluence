import React, { useState, useEffect } from 'react';
import {
  Crown,
  RotateCcw,
  Eye,
  FileEdit,
  Save,
  PenTool,
  Send,
  Edit3,
  Trash2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  ChevronDown,
  Type,
  PlusCircle,
  CheckCircle2,
  Network,
  Landmark,
  Layers,
  KeyRound,
  Sun,
  Library,
  Palette,
  FolderKanban,
  Mail,
} from 'lucide-react';
import {
  PillarKey,
  ProgramCategory,
  MainViewMode,
  FounderAdminTab,
  SectionDataMap,
  OnlineBlog,
  LibraryBook,
  CodexVolume,
  CodexVolumeId,
  CodexBlogEntry,
  KapsulWaktuFeatureDoc,
  KapsulWaktuSubmenuId,
  GaleriSeniArtwork,
  SephirotBlogEntry,
  WebRefleksiArticle,
  HealingSanctumItem,
  GoldenDawnConceptBlogItem,
  GoldenDawnVideoRegistry,
  GoldenDawnEnergiEmasPillar,
  GoldenDawnSubmenuId,
  EternalEndowmentDonor,
  DonorEndowmentTier,
  ManuscriptDonorEntry,
  ManuscriptArchiveCategory,
  DonaturAbadiSubmenuId,
  ClosingTributeData,
  ASSET_IMAGES,
  TextFormattingConfig,
  DEFAULT_TEXT_FORMATTING,
  FONT_SIZE_STEPS,
  QUICK_STYLE_OPTIONS,
  QuickStyleName,
  TextAlignOption,
  CaseTransformOption,
  growFontSize,
  shrinkFontSize,
  transformTextCase,
  applyQuickStylePreset,
  getFormattingInlineStyle,
  getBlogPagesList,
  getOnlineBlogArticlePages,
  getSectionPagesList,
  SystemAppearanceConfig,
  ReorderDirection,
} from '../utils/sanctumLogic';
import { ResilientImage } from './ResilientImage';
import { FounderEcosystemPanel } from './founder/FounderEcosystemPanel';
import { FounderCodexPanel } from './founder/FounderCodexPanel';
import { FounderKapsulPanel } from './founder/FounderKapsulPanel';
import { FounderGoldenDawnPanel } from './founder/FounderGoldenDawnPanel';
import { FounderDonaturPanel } from './founder/FounderDonaturPanel';
import { FounderAppearancePanel } from './founder/FounderAppearancePanel';
import { FounderContentManagerPanel } from './founder/FounderContentManagerPanel';
import { FounderMemberInvitePanel } from './founder/FounderMemberInvitePanel';
import { MultiPageEditor } from './founder/MultiPageEditor';
import { ReorderOrderControls } from './founder/ReorderOrderControls';

interface FounderAdminViewProps {
  activeTab: FounderAdminTab;
  onSelectTab: (tab: FounderAdminTab) => void;
  sectionData: SectionDataMap;
  selectedPillar: PillarKey;
  onSelectPillar: (key: PillarKey) => void;
  onSaveSection: (
    key: PillarKey,
    payload: {
      title: string;
      image: string;
      desc: string;
      pages?: string[];
      formatting: TextFormattingConfig;
    }
  ) => void;
  onlineBlogs: OnlineBlog[];
  editingBlogId: number | null;
  onCancelEditBlog: () => void;
  onPublishOrUpdateBlog: (payload: {
    editId: number | null;
    program: ProgramCategory;
    pdfTotalPages: number;
    title: string;
    image: string;
    author: string;
    blog: string;
    nextPages: string[];
    formatting: TextFormattingConfig;
  }) => void;
  onAppendNextPage: (blogId: number) => void;
  onRemoveNextPage: (blogId: number) => void;
  onStartEditBlog: (blogId: number) => void;
  onDeleteBlog: (blogId: number) => void;
  onReorderOnlineBlog: (blogId: number, direction: ReorderDirection, visibleIds?: number[]) => void;
  libraryBooks: LibraryBook[];
  onUpsertLibraryBook: (payload: {
    editId?: number | null;
    title: string;
    author: string;
    category: string;
    year: string;
    accession?: string;
  }) => void;
  onDeleteLibraryBook: (id: number) => void;
  onReorderLibraryBook: (bookId: number, direction: ReorderDirection, visibleIds?: number[]) => void;
  codexVolumes: CodexVolume[];
  codexBlogs: CodexBlogEntry[];
  onUpdateCodexVolume: (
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
  ) => void;
  onUpsertCodexBlog: (payload: {
    editId?: number | null;
    codexCode: string;
    title: string;
    author: string;
    image: string;
    content: string;
    pages?: string[];
  }) => void;
  onDeleteCodexBlog: (id: number) => void;
  onReorderCodexVolume: (volumeId: CodexVolumeId, direction: ReorderDirection) => void;
  onReorderCodexBlog: (entryId: number, direction: ReorderDirection, visibleIds?: number[]) => void;
  kapsulFeatures: KapsulWaktuFeatureDoc[];
  galeriArtworks: GaleriSeniArtwork[];
  sephirotBlogs: SephirotBlogEntry[];
  onUpsertKapsulFeature: (payload: {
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
  }) => void;
  onDeleteKapsulFeature: (id: string) => void;
  onReorderKapsulFeature: (featureId: string, direction: ReorderDirection, visibleIds?: string[]) => void;
  onUpsertGaleriArtwork: (payload: {
    editId?: number | null;
    title: string;
    image: string;
    description: string;
    medium: string;
    archiveCode: string;
    author: string;
    pages: string[];
    pdfTotalPages?: number;
  }) => void;
  onDeleteGaleriArtwork: (id: number) => void;
  onReorderGaleriArtwork: (artId: number, direction: ReorderDirection, visibleIds?: number[]) => void;
  onUpsertSephirotBlog: (payload: {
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
  }) => void;
  onDeleteSephirotBlog: (id: number) => void;
  onReorderSephirotBlog: (blogId: number, direction: ReorderDirection, visibleIds?: number[]) => void;
  webRefleksiItems: WebRefleksiArticle[];
  healingSanctumItems: HealingSanctumItem[];
  onUpsertWebRefleksiArticle: (payload: {
    editId?: number | null;
    code: string;
    title: string;
    subtitle: string;
    author: string;
    image: string;
    summary: string;
    pages: string[];
    pdfTotalPages?: number;
  }) => void;
  onDeleteWebRefleksiArticle: (id: number) => void;
  onReorderWebRefleksiArticle: (id: number, direction: ReorderDirection, visibleIds?: number[]) => void;
  onUpsertHealingSanctumItem: (payload: {
    editId?: number | null;
    code: string;
    title: string;
    subtitle: string;
    author: string;
    image: string;
    affirmation: string;
    summary: string;
    pages: string[];
    pdfTotalPages?: number;
  }) => void;
  onDeleteHealingSanctumItem: (id: number) => void;
  onReorderHealingSanctumItem: (id: number, direction: ReorderDirection, visibleIds?: number[]) => void;
  goldenDawnItems: GoldenDawnConceptBlogItem[];
  videoRegistry: GoldenDawnVideoRegistry;
  energiEmasPillars: GoldenDawnEnergiEmasPillar[];
  onUpsertGoldenDawnItem: (payload: {
    editId?: number | null;
    code: string;
    category: string;
    image: string;
    title: string;
    description: string;
    author: string;
    pages: string[];
    pdfTotalPages?: number;
  }) => void;
  onDeleteGoldenDawnItem: (id: number) => void;
  onReorderGoldenDawnItem: (itemId: number, direction: ReorderDirection, visibleIds?: number[]) => void;
  onUpsertVideoItem: (payload: {
    episodeNumber?: number | null;
    title: string;
    description: string;
    duration: string;
    category: string;
    thumbnail: string;
    keyTakeaways: string[];
    pages?: string[];
  }) => void;
  onDeleteVideoEpisode: (episodeNumber: number) => void;
  onReorderVideoEpisode: (
    episodeNumber: number,
    direction: ReorderDirection,
    visibleEpisodeNumbers?: number[]
  ) => void;
  onUpsertEnergiEmasPillar: (payload: {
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
  }) => void;
  onDeleteEnergiEmasPillar: (id: string) => void;
  onReorderEnergiEmasPillar: (pillarId: string, direction: ReorderDirection, visibleIds?: string[]) => void;
  endowmentDonors: EternalEndowmentDonor[];
  manuscriptDonors: ManuscriptDonorEntry[];
  closingTribute: ClosingTributeData;
  onUpsertEndowmentDonor: (payload: {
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
  }) => void;
  onDeleteEndowmentDonor: (id: number) => void;
  onReorderEndowmentDonor: (donorId: number, direction: ReorderDirection, visibleIds?: number[]) => void;
  onUpsertManuscriptDonor: (payload: {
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
  }) => void;
  onDeleteManuscriptDonor: (id: number) => void;
  onReorderManuscriptDonor: (msId: number, direction: ReorderDirection, visibleIds?: number[]) => void;
  onUpdateClosingTribute: (patch: Partial<ClosingTributeData>) => void;
  appearance: SystemAppearanceConfig;
  onChangeAppearance: (next: SystemAppearanceConfig) => void;
  onNavigatePublicTarget: (view: MainViewMode, subTarget?: string) => void;
  onResetDefaults: () => void;
  onSwitchToPublic: () => void;
}

const DEFAULT_TWO_NEXT_PAGES = [
  'Halaman Selanjutnya 02 — Pendalaman Kesadaran & Kajian:\nUraian lanjutan untuk memperdalam pemahaman konseptual dan kontemplasi batin setiap anggota TBI.',
  'Halaman Selanjutnya 03 — Sintesis & Penerapan Anggota:\nKesimpulan praktis dan panduan refleksi bagi anggota setelah menyelesaikan bacaan ini.',
];

export const FounderAdminView: React.FC<FounderAdminViewProps> = ({
  activeTab,
  onSelectTab,
  sectionData,
  selectedPillar,
  onSelectPillar,
  onSaveSection,
  onlineBlogs,
  editingBlogId,
  onCancelEditBlog,
  onPublishOrUpdateBlog,
  onAppendNextPage,
  onRemoveNextPage,
  onStartEditBlog,
  onDeleteBlog,
  onReorderOnlineBlog,
  libraryBooks,
  onUpsertLibraryBook,
  onDeleteLibraryBook,
  onReorderLibraryBook,
  codexVolumes,
  codexBlogs,
  onUpdateCodexVolume,
  onReorderCodexVolume,
  onUpsertCodexBlog,
  onDeleteCodexBlog,
  onReorderCodexBlog,
  kapsulFeatures,
  galeriArtworks,
  sephirotBlogs,
  onUpsertKapsulFeature,
  onDeleteKapsulFeature,
  onReorderKapsulFeature,
  onUpsertGaleriArtwork,
  onDeleteGaleriArtwork,
  onReorderGaleriArtwork,
  onUpsertSephirotBlog,
  onDeleteSephirotBlog,
  onReorderSephirotBlog,
  goldenDawnItems,
  videoRegistry,
  energiEmasPillars,
  onUpsertGoldenDawnItem,
  onDeleteGoldenDawnItem,
  onReorderGoldenDawnItem,
  onUpsertVideoItem,
  onDeleteVideoEpisode,
  onReorderVideoEpisode,
  onUpsertEnergiEmasPillar,
  onDeleteEnergiEmasPillar,
  onReorderEnergiEmasPillar,
  endowmentDonors,
  manuscriptDonors,
  closingTribute,
  onUpsertEndowmentDonor,
  onDeleteEndowmentDonor,
  onReorderEndowmentDonor,
  onUpsertManuscriptDonor,
  onDeleteManuscriptDonor,
  onReorderManuscriptDonor,
  onUpdateClosingTribute,
  appearance,
  onChangeAppearance,
  onNavigatePublicTarget,
  onResetDefaults,
  onSwitchToPublic,
}) => {
  // Active target for the formatting toolbar ('pilar' or 'blog')
  const [formatTarget, setFormatTarget] = useState<'pilar' | 'blog'>('pilar');
  const [caseMenuOpen, setCaseMenuOpen] = useState(false);
  const [appearanceSubmenuOpen, setAppearanceSubmenuOpen] = useState(false);
  const [contentSubmenuOpen, setContentSubmenuOpen] = useState(false);

  // Katalog Literatur Book CRUD state
  const [editBookId, setEditBookId] = useState<number | null>(null);
  const [bookTitle, setBookTitle] = useState('');
  const [bookAuthor, setBookAuthor] = useState('');
  const [bookCategory, setBookCategory] = useState('Filsafat & Kesadaran');
  const [bookYear, setBookYear] = useState('2026');

  // Pillar CMS state
  const [cmsTitle, setCmsTitle] = useState(sectionData[selectedPillar].title);
  const [cmsImage, setCmsImage] = useState(sectionData[selectedPillar].image);
  const [cmsPreviewUrl, setCmsPreviewUrl] = useState(
    sectionData[selectedPillar].image
  );
  const [cmsPages, setCmsPages] = useState<string[]>(() =>
    getSectionPagesList(sectionData[selectedPillar])
  );
  const [cmsFormatting, setCmsFormatting] = useState<TextFormattingConfig>(
    sectionData[selectedPillar].formatting ?? { ...DEFAULT_TEXT_FORMATTING }
  );

  // Blog Bacaan Publisher state (Program Online / Program Kesadaran + PDF 1-100 pages)
  const [blogProgram, setBlogProgram] = useState<ProgramCategory>('online');
  const [blogPdfTotalPages, setBlogPdfTotalPages] = useState<number>(100);
  const [blogTitle, setBlogTitle] = useState('');
  const [blogImage, setBlogImage] = useState<string>(ASSET_IMAGES.blogManuscript);
  const [blogAuthor, setBlogAuthor] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [blogNextPages, setBlogNextPages] = useState<string[]>([
    ...DEFAULT_TWO_NEXT_PAGES,
  ]);
  const [blogFormatting, setBlogFormatting] = useState<TextFormattingConfig>({
    ...DEFAULT_TEXT_FORMATTING,
  });

  useEffect(() => {
    const data = sectionData[selectedPillar];
    setCmsTitle(data.title);
    setCmsImage(data.image);
    setCmsPreviewUrl(data.image);
    setCmsPages(getSectionPagesList(data));
    setCmsFormatting(data.formatting ?? { ...DEFAULT_TEXT_FORMATTING });
  }, [selectedPillar, sectionData]);

  useEffect(() => {
    if (editingBlogId !== null) {
      const target = onlineBlogs.find((b) => b.id === editingBlogId);
      if (target) {
        const allPages = getOnlineBlogArticlePages(target);
        setBlogProgram(target.program === 'kesadaran' ? 'kesadaran' : 'online');
        setBlogPdfTotalPages(target.pdfTotalPages ?? 100);
        setBlogTitle(target.title);
        setBlogImage(target.image);
        setBlogAuthor(target.author);
        setBlogContent(allPages[0] || target.blog);
        setBlogNextPages(allPages.slice(1));
        setBlogFormatting(target.formatting ?? { ...DEFAULT_TEXT_FORMATTING });
        setFormatTarget('blog');
      }
    } else {
      setBlogProgram('online');
      setBlogPdfTotalPages(100);
      setBlogTitle('');
      setBlogImage(ASSET_IMAGES.blogManuscript);
      setBlogAuthor('');
      setBlogContent('');
      setBlogNextPages([...DEFAULT_TWO_NEXT_PAGES]);
      setBlogFormatting({ ...DEFAULT_TEXT_FORMATTING });
    }
  }, [editingBlogId, onlineBlogs]);

  const activeFmt = formatTarget === 'pilar' ? cmsFormatting : blogFormatting;
  const updateActiveFmt = (
    updater: (prev: TextFormattingConfig) => TextFormattingConfig
  ) => {
    if (formatTarget === 'pilar') {
      setCmsFormatting((prev) => updater(prev));
    } else {
      setBlogFormatting((prev) => updater(prev));
    }
  };

  const handleApplyCase = (mode: CaseTransformOption) => {
    if (formatTarget === 'pilar') {
      setCmsPages((prev) => prev.map((p) => transformTextCase(p, mode)));
    } else {
      setBlogContent((prev) => transformTextCase(prev, mode));
    }
    setCaseMenuOpen(false);
  };

  const handleAddNextPage = () => {
    setBlogNextPages((prev) => [
      ...prev,
      `Halaman Berikutnya 0${prev.length + 1} — Tambahan Materi Anggota:\nTuliskan isi halaman lanjutan di sini...`,
    ]);
  };

  const handleRemoveNextPage = (indexToRemove: number) => {
    setBlogNextPages((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleUpdateNextPage = (index: number, value: string) => {
    setBlogNextPages((prev) =>
      prev.map((item, idx) => (idx === index ? value : item))
    );
  };

  const handleSectionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSection(selectedPillar, {
      title: cmsTitle,
      image: cmsImage,
      desc: cmsPages[0] || '',
      pages: cmsPages,
      formatting: cmsFormatting,
    });
  };

  const handleBlogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPublishOrUpdateBlog({
      editId: editingBlogId,
      program: blogProgram,
      pdfTotalPages: blogPdfTotalPages,
      title: blogTitle,
      image: blogImage,
      author: blogAuthor,
      blog: blogContent,
      nextPages: blogNextPages,
      formatting: blogFormatting,
    });
    if (editingBlogId === null) {
      setBlogTitle('');
      setBlogAuthor('');
      setBlogContent('');
      setBlogNextPages([...DEFAULT_TWO_NEXT_PAGES]);
      setBlogFormatting({ ...DEFAULT_TEXT_FORMATTING });
    }
  };

  return (
    <section
      id="adminView"
      className="flex-grow py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
    >
      {/* Admin Header Bar */}
      <div className="esoteric-blue-panel rounded-3xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-white">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-white/10 border border-amber-300/50 flex items-center justify-center shadow-lg shrink-0">
            <Crown className="w-7 h-7 text-amber-300" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-amber-300 font-serif font-bold uppercase tracking-widest">
              <span>Otoritas Terbuka Pendiri TBI</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="text-emerald-200 font-sans">
                Akses Publik &amp; Kendali Penuh Seluruh Konten
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-0.5">
              Dasbor Pendiri Terpadu (Ekosistem Saling Terhubung)
            </h1>
            <p className="text-xs sm:text-sm text-slate-200">
              Dapat diakses oleh publik dan terhubung ke seluruh modul situs web: Pendiri memegang kendali penuh untuk mengatur pilihan warna, memilih jenis huruf sistem, serta menambah maupun menghapus materi pada seluruh konten.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-end md:self-center shrink-0">
          <button
            type="button"
            onClick={onResetDefaults}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs text-white transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Reset Default
          </button>
          <button
            type="button"
            onClick={onSwitchToPublic}
            className="min-h-[42px] px-5 py-2 rounded-xl bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm hover:brightness-105 transition flex items-center gap-1.5 shadow whitespace-nowrap cursor-pointer"
          >
            <Eye className="w-4 h-4" /> Lihat Beranda Publik
          </button>
        </div>
      </div>

      {/* Hierarchical Dashboard Submenus + Direct Module Tabs */}
      <div className="mb-8 space-y-3">
        {/* Interactive Dropdown Submenus inside Founder Dashboard */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Submenu Dropdown 1: Pilihan Warna & Jenis Huruf Sistem */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={appearanceSubmenuOpen}
              aria-haspopup="menu"
              onClick={() => {
                setAppearanceSubmenuOpen((prev) => !prev);
                setContentSubmenuOpen(false);
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-2 transition cursor-pointer ${
                activeTab === 'warna' || activeTab === 'huruf'
                  ? 'bg-[#141888] text-amber-300 border-[#141888] shadow-xs'
                  : 'bg-white text-slate-800 border-slate-300 hover:border-[#141888]'
              }`}
            >
              <Palette className="w-4 h-4 shrink-0" />
              <span>Submenu Warna &amp; Jenis Huruf Sistem</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  appearanceSubmenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {appearanceSubmenuOpen && (
              <div
                role="menu"
                aria-label="Submenu Warna dan Jenis Huruf Sistem"
                className="absolute left-0 top-full mt-2 w-72 rounded-2xl bg-white border border-slate-200 shadow-2xl p-2 z-40 space-y-1"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelectTab('warna');
                    setAppearanceSubmenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                    activeTab === 'warna'
                      ? 'bg-[#141888]/10 text-[#141888]'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <Palette className="w-4 h-4 text-[#C59B27] shrink-0" />
                  <div>
                    <span className="block">Pilihan Warna Sistem</span>
                    <span className="block text-[11px] font-normal text-slate-500">
                      Palet kuratorial &amp; penyesuaian warna kustom
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelectTab('huruf');
                    setAppearanceSubmenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                    activeTab === 'huruf'
                      ? 'bg-[#141888]/10 text-[#141888]'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <Type className="w-4 h-4 text-[#5B21B6] shrink-0" />
                  <div>
                    <span className="block">Submenu Jenis Huruf Sistem</span>
                    <span className="block text-[11px] font-normal text-slate-500">
                      Pilih huruf judul, teks bacaan &amp; skala seluler
                    </span>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Submenu Dropdown 2: Pengelolaan Tambah & Hapus Seluruh Konten */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={contentSubmenuOpen}
              aria-haspopup="menu"
              onClick={() => {
                setContentSubmenuOpen((prev) => !prev);
                setAppearanceSubmenuOpen(false);
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-2 transition cursor-pointer ${
                activeTab === 'kelola-semua'
                  ? 'bg-[#141888] text-amber-300 border-[#141888] shadow-xs'
                  : 'bg-white text-slate-800 border-slate-300 hover:border-[#141888]'
              }`}
            >
              <FolderKanban className="w-4 h-4 shrink-0" />
              <span>Submenu Kelola Semua Konten (Tambah &amp; Hapus)</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  contentSubmenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {contentSubmenuOpen && (
              <div
                role="menu"
                aria-label="Submenu Pengelolaan Seluruh Konten"
                className="absolute left-0 top-full mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl bg-white border border-slate-200 shadow-2xl p-2 z-40 space-y-1"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelectTab('kelola-semua');
                    setContentSubmenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                    activeTab === 'kelola-semua'
                      ? 'bg-[#141888]/10 text-[#141888]'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <PlusCircle className="w-4 h-4 text-[#C59B27] shrink-0" />
                  <div>
                    <span className="block">Pusat Tambah &amp; Hapus Semua Konten</span>
                    <span className="block text-[11px] font-normal text-slate-500">
                      Kelola 12 kategori konten dari satu tempat
                    </span>
                  </div>
                </button>
                <div className="border-t border-slate-100 my-1 pt-1">
                  {(
                    [
                      { id: 'beranda', label: 'Beranda, Artikel & Katalog Buku' },
                      { id: 'codex', label: 'Orbit Codex (Codex 01–06 & Rak Blog)' },
                      { id: 'kapsul', label: 'Kapsul Waktu (Galeri Seni & Sephirot)' },
                      { id: 'golden-dawn', label: 'Golden Dawn (Video 1–100+ & Energi Emas)' },
                      { id: 'donatur', label: 'Donatur Abadi (Profil & Naskah)' },
                    ] as { id: FounderAdminTab; label: string }[]
                  ).map((mod) => (
                    <button
                      key={mod.id}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onSelectTab(mod.id);
                        setContentSubmenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#141888] transition cursor-pointer"
                    >
                      {mod.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Connected Module & Customization Tabs */}
        <div
          role="tablist"
          aria-label="Navigasi Modul Dasbor Pendiri"
          className="flex flex-wrap items-center gap-2 p-2 rounded-2xl bg-slate-100 border border-slate-200"
        >
          {(
            [
              {
                id: 'keterhubungan' as FounderAdminTab,
                label: 'Peta Keterhubungan',
                icon: Network,
              },
              {
                id: 'warna' as FounderAdminTab,
                label: 'Pilihan Warna',
                icon: Palette,
              },
              {
                id: 'huruf' as FounderAdminTab,
                label: 'Jenis Huruf Sistem',
                icon: Type,
              },
              {
                id: 'kelola-semua' as FounderAdminTab,
                label: 'Kelola Konten',
                icon: FolderKanban,
              },
              {
                id: 'beranda' as FounderAdminTab,
                label: 'Beranda & Katalog',
                icon: Landmark,
              },
              {
                id: 'codex' as FounderAdminTab,
                label: 'Orbit Codex',
                icon: Layers,
              },
              {
                id: 'kapsul' as FounderAdminTab,
                label: 'Kapsul Waktu',
                icon: KeyRound,
              },
              {
                id: 'golden-dawn' as FounderAdminTab,
                label: 'Golden Dawn',
                icon: Sun,
              },
              {
                id: 'donatur' as FounderAdminTab,
                label: 'Donatur Abadi',
                icon: Crown,
              },
              {
                id: 'member-invite' as FounderAdminTab,
                label: 'Undangan & Direktori Member',
                icon: Mail,
              },
            ]
          ).map((tabItem) => {
            const Icon = tabItem.icon;
            const isActive = activeTab === tabItem.id;
            return (
              <button
                key={tabItem.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  onSelectTab(tabItem.id);
                  setAppearanceSubmenuOpen(false);
                  setContentSubmenuOpen(false);
                }}
                className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition cursor-pointer ${
                  isActive
                    ? 'bg-[#141888] text-amber-300 shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/80'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tabItem.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === 'member-invite' && <FounderMemberInvitePanel />}

      {(activeTab === 'warna' || activeTab === 'huruf') && (
        <FounderAppearancePanel
          mode={activeTab === 'huruf' ? 'huruf' : 'warna'}
          onSwitchMode={(m) => onSelectTab(m)}
          appearance={appearance}
          onChangeAppearance={onChangeAppearance}
        />
      )}

      {activeTab === 'kelola-semua' && (
        <FounderContentManagerPanel
          onlineBlogs={onlineBlogs}
          libraryBooks={libraryBooks}
          codexBlogs={codexBlogs}
          kapsulFeatures={kapsulFeatures}
          galeriArtworks={galeriArtworks}
          sephirotBlogs={sephirotBlogs}
          goldenDawnItems={goldenDawnItems}
          videoRegistry={videoRegistry}
          energiEmasPillars={energiEmasPillars}
          endowmentDonors={endowmentDonors}
          manuscriptDonors={manuscriptDonors}
          onPublishOrUpdateBlog={(p) =>
            onPublishOrUpdateBlog({
              editId: p.editId,
              program: p.program || 'online',
              pdfTotalPages: p.pdfTotalPages || 100,
              title: p.title,
              image: p.image,
              author: p.author,
              blog: p.blog,
              nextPages:
                p.nextPages && p.nextPages.length > 0
                  ? p.nextPages
                  : [...DEFAULT_TWO_NEXT_PAGES],
              formatting: { ...DEFAULT_TEXT_FORMATTING },
            })
          }
          onDeleteBlog={onDeleteBlog}
          onReorderOnlineBlog={onReorderOnlineBlog}
          onUpsertLibraryBook={onUpsertLibraryBook}
          onDeleteLibraryBook={onDeleteLibraryBook}
          onReorderLibraryBook={onReorderLibraryBook}
          onUpsertCodexBlog={onUpsertCodexBlog}
          onDeleteCodexBlog={onDeleteCodexBlog}
          onReorderCodexBlog={onReorderCodexBlog}
          onUpsertKapsulFeature={onUpsertKapsulFeature}
          onDeleteKapsulFeature={onDeleteKapsulFeature}
          onReorderKapsulFeature={onReorderKapsulFeature}
          onUpsertGaleriArtwork={onUpsertGaleriArtwork}
          onDeleteGaleriArtwork={onDeleteGaleriArtwork}
          onReorderGaleriArtwork={onReorderGaleriArtwork}
          onUpsertSephirotBlog={onUpsertSephirotBlog}
          onDeleteSephirotBlog={onDeleteSephirotBlog}
          onReorderSephirotBlog={onReorderSephirotBlog}
          onUpsertGoldenDawnItem={onUpsertGoldenDawnItem}
          onDeleteGoldenDawnItem={onDeleteGoldenDawnItem}
          onReorderGoldenDawnItem={onReorderGoldenDawnItem}
          onUpsertVideoItem={onUpsertVideoItem}
          onDeleteVideoEpisode={onDeleteVideoEpisode}
          onReorderVideoEpisode={onReorderVideoEpisode}
          onUpsertEnergiEmasPillar={onUpsertEnergiEmasPillar}
          onDeleteEnergiEmasPillar={onDeleteEnergiEmasPillar}
          onReorderEnergiEmasPillar={onReorderEnergiEmasPillar}
          onUpsertEndowmentDonor={onUpsertEndowmentDonor}
          onDeleteEndowmentDonor={onDeleteEndowmentDonor}
          onReorderEndowmentDonor={onReorderEndowmentDonor}
          onUpsertManuscriptDonor={onUpsertManuscriptDonor}
          onDeleteManuscriptDonor={onDeleteManuscriptDonor}
          onReorderManuscriptDonor={onReorderManuscriptDonor}
          onOpenModuleTab={onSelectTab}
        />
      )}

      {activeTab === 'keterhubungan' && (
        <FounderEcosystemPanel
          snapshot={{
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
          }}
          onSelectAdminTab={onSelectTab}
          onNavigatePublicTarget={onNavigatePublicTarget}
        />
      )}

      {activeTab === 'codex' && (
        <FounderCodexPanel
          codexVolumes={codexVolumes}
          codexBlogs={codexBlogs}
          onUpdateCodexVolume={onUpdateCodexVolume}
          onReorderCodexVolume={onReorderCodexVolume}
          onUpsertCodexBlog={onUpsertCodexBlog}
          onDeleteCodexBlog={onDeleteCodexBlog}
          onReorderCodexBlog={onReorderCodexBlog}
          onOpenPublicCodex={(sec) => onNavigatePublicTarget('codex', sec)}
        />
      )}

      {activeTab === 'kapsul' && (
        <FounderKapsulPanel
          kapsulFeatures={kapsulFeatures}
          galeriArtworks={galeriArtworks}
          sephirotBlogs={sephirotBlogs}
          webRefleksiItems={webRefleksiItems}
          healingSanctumItems={healingSanctumItems}
          onUpsertKapsulFeature={onUpsertKapsulFeature}
          onDeleteKapsulFeature={onDeleteKapsulFeature}
          onReorderKapsulFeature={onReorderKapsulFeature}
          onUpsertGaleriArtwork={onUpsertGaleriArtwork}
          onDeleteGaleriArtwork={onDeleteGaleriArtwork}
          onReorderGaleriArtwork={onReorderGaleriArtwork}
          onUpsertSephirotBlog={onUpsertSephirotBlog}
          onDeleteSephirotBlog={onDeleteSephirotBlog}
          onReorderSephirotBlog={onReorderSephirotBlog}
          onUpsertWebRefleksiArticle={onUpsertWebRefleksiArticle}
          onDeleteWebRefleksiArticle={onDeleteWebRefleksiArticle}
          onReorderWebRefleksiArticle={onReorderWebRefleksiArticle}
          onUpsertHealingSanctumItem={onUpsertHealingSanctumItem}
          onDeleteHealingSanctumItem={onDeleteHealingSanctumItem}
          onReorderHealingSanctumItem={onReorderHealingSanctumItem}
          onOpenPublicKapsul={(sub: KapsulWaktuSubmenuId) =>
            onNavigatePublicTarget('kapsul-waktu', sub)
          }
        />
      )}

      {activeTab === 'golden-dawn' && (
        <FounderGoldenDawnPanel
          goldenDawnItems={goldenDawnItems}
          videoRegistry={videoRegistry}
          energiEmasPillars={energiEmasPillars}
          onUpsertGoldenDawnItem={onUpsertGoldenDawnItem}
          onDeleteGoldenDawnItem={onDeleteGoldenDawnItem}
          onReorderGoldenDawnItem={onReorderGoldenDawnItem}
          onUpsertVideoItem={onUpsertVideoItem}
          onDeleteVideoEpisode={onDeleteVideoEpisode}
          onReorderVideoEpisode={onReorderVideoEpisode}
          onUpsertEnergiEmasPillar={onUpsertEnergiEmasPillar}
          onDeleteEnergiEmasPillar={onDeleteEnergiEmasPillar}
          onReorderEnergiEmasPillar={onReorderEnergiEmasPillar}
          onOpenPublicGoldenDawn={(sub: GoldenDawnSubmenuId) =>
            onNavigatePublicTarget('golden-dawn', sub)
          }
        />
      )}

      {activeTab === 'donatur' && (
        <FounderDonaturPanel
          endowmentDonors={endowmentDonors}
          manuscriptDonors={manuscriptDonors}
          libraryBooks={libraryBooks}
          closingTribute={closingTribute}
          onUpsertEndowmentDonor={onUpsertEndowmentDonor}
          onDeleteEndowmentDonor={onDeleteEndowmentDonor}
          onReorderEndowmentDonor={onReorderEndowmentDonor}
          onUpsertManuscriptDonor={onUpsertManuscriptDonor}
          onDeleteManuscriptDonor={onDeleteManuscriptDonor}
          onReorderManuscriptDonor={onReorderManuscriptDonor}
          onUpsertLibraryBook={onUpsertLibraryBook}
          onDeleteLibraryBook={onDeleteLibraryBook}
          onReorderLibraryBook={onReorderLibraryBook}
          onUpdateClosingTribute={onUpdateClosingTribute}
          onOpenPublicDonatur={(sub: DonaturAbadiSubmenuId) =>
            onNavigatePublicTarget('donatur-abadi', sub)
          }
        />
      )}

      {activeTab === 'beranda' && (
        <>
      {/* ===================================================================== */}
      {/* TOOLBAR FORMAT TIPOGRAFI & GAYA TEKS (TOMBOL 1, 2, 3, 4)              */}
      {/* ===================================================================== */}
      <div className="luxury-card rounded-3xl p-5 sm:p-7 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#141888]/10 text-[#141888] flex items-center justify-center shrink-0">
              <Type className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-base sm:text-lg font-bold text-slate-950">
                Instrumen Format Tipografi &amp; Gaya Teks (Kontrol Admin)
              </h2>
              <p className="text-xs text-slate-500">
                Atur ukuran huruf, gaya teks cepat (Styles), perataan paragraf
                (Alignment), serta karakter tebal, miring, dan garis bawah.
              </p>
            </div>
          </div>

          {/* Target Editor Selector */}
          <div
            role="tablist"
            aria-label="Target Editor Format Teks"
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0 self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={formatTarget === 'pilar'}
              onClick={() => setFormatTarget('pilar')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                formatTarget === 'pilar'
                  ? 'bg-white text-[#141888] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Target: Editor Pilar ({selectedPillar.toUpperCase()})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={formatTarget === 'blog'}
              onClick={() => setFormatTarget('blog')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                formatTarget === 'blog'
                  ? 'bg-white text-[#5B21B6] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Target: Editor Blog Bacaan
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* TOMBOL 1, TOMBOL 3, DAN TOMBOL 4 */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4 bg-slate-50/90 p-5 rounded-2xl border border-slate-200/90">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              {/* TOMBOL 1: Font Size (11), Grow Font (A↑), Shrink Font (A↓), Change Case (Aa) */}
              <div className="sm:col-span-7 space-y-2">
                <span className="block text-[11px] font-serif font-bold uppercase tracking-wider text-[#141888]">
                  Tombol 1 · Ukuran &amp; Kapitalisasi
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {/* Kotak angka (11): Font Size (Ukuran Huruf) */}
                  <label htmlFor="adminFontSizeSelect" className="sr-only">
                    Font Size (Ukuran Huruf)
                  </label>
                  <select
                    id="adminFontSizeSelect"
                    aria-label="Font Size (Ukuran Huruf)"
                    value={activeFmt.fontSize}
                    onChange={(e) =>
                      updateActiveFmt((prev) => ({
                        ...prev,
                        fontSize: Number(e.target.value),
                      }))
                    }
                    className="h-9 px-2.5 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#141888] tabular-nums cursor-pointer"
                  >
                    {FONT_SIZE_STEPS.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>

                  {/* Tombol A↑ : Grow Font */}
                  <button
                    type="button"
                    onClick={() =>
                      updateActiveFmt((prev) => ({
                        ...prev,
                        fontSize: growFontSize(prev.fontSize),
                      }))
                    }
                    aria-label="Grow Font (Memperbesar ukuran huruf)"
                    title="Grow Font (Memperbesar ukuran huruf)"
                    className="h-9 px-2.5 rounded-lg bg-white hover:bg-[#141888] hover:text-white border border-slate-300 text-xs font-bold text-slate-800 transition flex items-center justify-center cursor-pointer"
                  >
                    <span>A</span>
                    <span className="text-[10px] -mt-1.5 ml-0.5">↑</span>
                  </button>

                  {/* Tombol A↓ : Shrink Font */}
                  <button
                    type="button"
                    onClick={() =>
                      updateActiveFmt((prev) => ({
                        ...prev,
                        fontSize: shrinkFontSize(prev.fontSize),
                      }))
                    }
                    aria-label="Shrink Font (Memperkecil ukuran huruf)"
                    title="Shrink Font (Memperkecil ukuran huruf)"
                    className="h-9 px-2.5 rounded-lg bg-white hover:bg-[#141888] hover:text-white border border-slate-300 text-xs font-bold text-slate-800 transition flex items-center justify-center cursor-pointer"
                  >
                    <span>A</span>
                    <span className="text-[10px] -mt-1.5 ml-0.5">↓</span>
                  </button>

                  {/* Kotak Aa : Change Case */}
                  <div className="relative">
                    <button
                      type="button"
                      aria-expanded={caseMenuOpen}
                      aria-label="Change Case (Mengubah format huruf kapital/kecil)"
                      title="Change Case (Mengubah format huruf kapital/kecil)"
                      onClick={() => setCaseMenuOpen((prev) => !prev)}
                      className="h-9 px-2.5 rounded-lg bg-white hover:bg-[#141888] hover:text-white border border-slate-300 text-xs font-bold text-slate-800 transition flex items-center gap-1 cursor-pointer"
                    >
                      <span>Aa</span>
                      <ChevronDown className="w-3 h-3 opacity-70" />
                    </button>

                    {caseMenuOpen && (
                      <div className="absolute left-0 top-full mt-1.5 w-52 rounded-xl bg-white border border-slate-200 shadow-xl p-1.5 z-40">
                        <p className="px-2.5 py-1 text-[10px] font-serif font-bold uppercase tracking-wider text-slate-400">
                          Change Case (Aa)
                        </p>
                        <button
                          type="button"
                          onClick={() => handleApplyCase('sentence')}
                          className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-100 text-xs text-slate-800 cursor-pointer"
                        >
                          Sentence case (Awal kalimat)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyCase('lowercase')}
                          className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-100 text-xs text-slate-800 cursor-pointer"
                        >
                          lowercase (huruf kecil)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyCase('uppercase')}
                          className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-100 text-xs text-slate-800 cursor-pointer"
                        >
                          UPPERCASE (HURUF KAPITAL)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyCase('capitalize')}
                          className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-100 text-xs text-slate-800 cursor-pointer"
                        >
                          Capitalize Each Word
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyCase('toggle')}
                          className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-100 text-xs text-slate-800 cursor-pointer"
                        >
                          tOGGLE cASE
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* TOMBOL 4: B (Bold), I (Italic), U (Underline) */}
              <div className="sm:col-span-5 space-y-2">
                <span className="block text-[11px] font-serif font-bold uppercase tracking-wider text-[#141888]">
                  Tombol 4 · Format Karakter
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-pressed={activeFmt.bold}
                    aria-label="Bold (Tebal)"
                    title="Bold (Tebal)"
                    onClick={() =>
                      updateActiveFmt((prev) => ({ ...prev, bold: !prev.bold }))
                    }
                    className={`h-9 w-10 rounded-lg border text-xs font-extrabold transition flex items-center justify-center cursor-pointer ${
                      activeFmt.bold
                        ? 'bg-[#141888] text-white border-[#141888]'
                        : 'bg-white text-slate-800 border-slate-300 hover:border-[#141888]'
                    }`}
                  >
                    B
                  </button>
                  <button
                    type="button"
                    aria-pressed={activeFmt.italic}
                    aria-label="Italic (Miring)"
                    title="Italic (Miring)"
                    onClick={() =>
                      updateActiveFmt((prev) => ({
                        ...prev,
                        italic: !prev.italic,
                      }))
                    }
                    className={`h-9 w-10 rounded-lg border text-xs font-serif italic font-semibold transition flex items-center justify-center cursor-pointer ${
                      activeFmt.italic
                        ? 'bg-[#141888] text-white border-[#141888]'
                        : 'bg-white text-slate-800 border-slate-300 hover:border-[#141888]'
                    }`}
                  >
                    I
                  </button>
                  <button
                    type="button"
                    aria-pressed={activeFmt.underline}
                    aria-label="Underline (Garis Bawah)"
                    title="Underline (Garis Bawah)"
                    onClick={() =>
                      updateActiveFmt((prev) => ({
                        ...prev,
                        underline: !prev.underline,
                      }))
                    }
                    className={`h-9 w-10 rounded-lg border text-xs underline font-semibold transition flex items-center justify-center cursor-pointer ${
                      activeFmt.underline
                        ? 'bg-[#141888] text-white border-[#141888]'
                        : 'bg-white text-slate-800 border-slate-300 hover:border-[#141888]'
                    }`}
                  >
                    U
                  </button>
                </div>
              </div>
            </div>

            {/* TOMBOL 3: Alignment (Perataan Teks: Rata Kiri, Rata Tengah, Rata Kanan, Rata Kiri-Kanan) */}
            <div className="pt-3 border-t border-slate-200/80 space-y-2">
              <span className="block text-[11px] font-serif font-bold uppercase tracking-wider text-[#141888]">
                Tombol 3 · Alignment (Perataan Teks)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(
                  [
                    {
                      value: 'left',
                      label: 'Rata Kiri (Align Left)',
                      short: 'Rata Kiri',
                      Icon: AlignLeft,
                    },
                    {
                      value: 'center',
                      label: 'Rata Tengah (Center)',
                      short: 'Rata Tengah',
                      Icon: AlignCenter,
                    },
                    {
                      value: 'right',
                      label: 'Rata Kanan (Align Right)',
                      short: 'Rata Kanan',
                      Icon: AlignRight,
                    },
                    {
                      value: 'justify',
                      label: 'Rata Kiri-Kanan (Justify)',
                      short: 'Rata Kiri-Kanan',
                      Icon: AlignJustify,
                    },
                  ] as {
                    value: TextAlignOption;
                    label: string;
                    short: string;
                    Icon: React.FC<{ className?: string }>;
                  }[]
                ).map(({ value, label, short, Icon }) => {
                  const isSelected = activeFmt.align === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={label}
                      title={label}
                      onClick={() =>
                        updateActiveFmt((prev) => ({ ...prev, align: value }))
                      }
                      className={`h-9 px-2.5 rounded-lg border text-xs font-semibold transition flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                        isSelected
                          ? 'bg-[#141888] text-white border-[#141888]'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-[#141888]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{short}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* TOMBOL 2: Menu Pratinjau Teks: Styles (Normal, No Spacing, Heading 1, Heading 2, Heading 3, Title) */}
          <div className="lg:col-span-6 bg-slate-50/90 p-5 rounded-2xl border border-slate-200/90 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-serif font-bold uppercase tracking-wider text-[#141888]">
                Tombol 2 · Menu Pratinjau Teks: Styles (Gaya Teks Cepat)
              </span>
              <span className="text-xs text-slate-500">
                Aktif: <strong className="text-slate-900">{activeFmt.stylePreset}</strong> ·{' '}
                {activeFmt.fontSize}pt
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Styles (Gaya Teks Cepat)"
              className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
            >
              {QUICK_STYLE_OPTIONS.map((styleOpt) => {
                const isSelected = activeFmt.stylePreset === styleOpt.name;
                return (
                  <button
                    key={styleOpt.name}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={`Style ${styleOpt.label}`}
                    onClick={() =>
                      updateActiveFmt((prev) =>
                        applyQuickStylePreset(prev, styleOpt.name as QuickStyleName)
                      )
                    }
                    className={`p-2.5 rounded-xl border text-left transition flex flex-col justify-between h-16 cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#141888] ring-2 ring-[#141888]/20 shadow-xs'
                        : 'bg-white/90 border-slate-200 hover:border-[#C59B27]'
                    }`}
                  >
                    <span className={`block leading-none ${styleOpt.sampleClass}`}>
                      AaBbCcDd
                    </span>
                    <div className="pt-1 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-slate-700">
                        {styleOpt.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2 MAIN EDITORS (PILAR BERANDA & BLOG BACAAN + 2 HALAMAN BERIKUTNYA)   */}
      {/* ===================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 6 Cols: CMS Editor for Beranda Sections */}
        <div className="lg:col-span-5 space-y-6">
          <div
            onClick={() => setFormatTarget('pilar')}
            className={`luxury-card rounded-3xl p-6 sm:p-8 transition ${
              formatTarget === 'pilar' ? 'ring-2 ring-[#141888]/20' : ''
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-slate-200 gap-3">
              <div>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-950 flex items-center gap-2">
                  <FileEdit className="w-5 h-5 text-[#141888]" />
                  Editor Pilar Beranda
                </h2>
                <p className="text-xs text-slate-500">
                  Ubah Gambar, Judul, dan Deskripsi bagian Beranda.
                </p>
              </div>
              <label htmlFor="cmsSectionSelector" className="sr-only">
                Pilih Bagian Beranda
              </label>
              <select
                id="cmsSectionSelector"
                value={selectedPillar}
                onChange={(e) => onSelectPillar(e.target.value as PillarKey)}
                className="bg-slate-50 border border-[#141888]/30 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#141888] focus:outline-none"
              >
                <option value="profil">
                  1. Profil Perpustakaan (Gambar, Judul, Deskripsi)
                </option>
                <option value="online">
                  2. Program Online (Gambar, Judul, Deskripsi)
                </option>
                <option value="kesadaran">
                  3. Program Kesadaran (Gambar, Judul, Deskripsi)
                </option>
                <option value="visimisi">
                  4. Visi dan Misi (Gambar, Judul, Deskripsi)
                </option>
              </select>
            </div>

            <form onSubmit={handleSectionSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="cmsTitleInput"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Judul Bagian
                </label>
                <input
                  id="cmsTitleInput"
                  type="text"
                  required
                  value={cmsTitle}
                  onFocus={() => setFormatTarget('pilar')}
                  onChange={(e) => setCmsTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 focus:border-[#141888] rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cmsImageInput"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  URL Gambar Visual
                </label>
                <div className="flex gap-2">
                  <input
                    id="cmsImageInput"
                    type="text"
                    value={cmsImage}
                    onFocus={() => setFormatTarget('pilar')}
                    onChange={(e) => setCmsImage(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#141888] rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setCmsPreviewUrl(cmsImage.trim())}
                    className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-xs font-semibold text-slate-800 shrink-0 cursor-pointer"
                  >
                    Pratinjau
                  </button>
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-40 relative mt-3">
                  <ResilientImage
                    src={cmsPreviewUrl}
                    alt="Pratinjau Gambar Pilar"
                    fallbackLabel="Pratinjau TBI"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Tipografi Aktif Pilar
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Format: {cmsFormatting.stylePreset} · {cmsFormatting.fontSize}pt ·{' '}
                    {cmsFormatting.align}
                  </span>
                </div>
                <MultiPageEditor
                  textareaId="cmsDescInput"
                  label="Deskripsi Lengkap Pilar (Multi-Halaman)"
                  helperText="Gunakan + Tambah Halaman Selanjutnya untuk menambah halaman bacaan pada pilar Beranda."
                  pages={cmsPages}
                  onChange={setCmsPages}
                  rows={5}
                  placeholder="Tuliskan deskripsi pilar Beranda..."
                  textareaStyle={getFormattingInlineStyle(cmsFormatting)}
                  onTextareaFocus={() => setFormatTarget('pilar')}
                  required
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#141888] hover:bg-[#0B0F4C] text-white font-bold text-xs sm:text-sm transition flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <Save className="w-4 h-4 text-amber-300" /> Simpan Perubahan
                  Pilar
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right 7 Cols: Publisher Blog Bacaan (Tambah/Hapus Blog & 2 Halaman Berikutnya) */}
        <div className="lg:col-span-7 space-y-6">
          <div
            onClick={() => setFormatTarget('blog')}
            className={`luxury-card rounded-3xl p-6 sm:p-8 transition ${
              formatTarget === 'blog' ? 'ring-2 ring-[#5B21B6]/20' : ''
            }`}
          >
            <div className="pb-4 mb-5 border-b border-slate-200">
              <span className="text-xs font-serif font-bold uppercase tracking-widest text-[#5B21B6]">
                Manajemen Artikel Blog Anggota (Program Online &amp; Program Kesadaran · Multi-Halaman)
              </span>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-950 flex items-center gap-2 mt-0.5">
                <PenTool className="w-5 h-5 text-[#5B21B6]" />
                {editingBlogId !== null
                  ? 'Perbarui Artikel Blog Anggota'
                  : 'Tambahkan Artikel Blog Baru (Multi-Halaman)'}
              </h2>
              <p className="text-xs text-slate-500">
                Kelola artikel kajian editorial untuk{' '}
                <strong>Program Online</strong> maupun{' '}
                <strong>Program Kesadaran</strong> (dengan dukungan
                multi-halaman) secara pribadi dari Dasbor Pendiri ini.
              </p>
            </div>

            <form
              id="blogPublishForm"
              onSubmit={handleBlogSubmit}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="blogProgramSelect"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
                  >
                    Kategori Program Beranda
                  </label>
                  <select
                    id="blogProgramSelect"
                    value={blogProgram}
                    onChange={(e) =>
                      setBlogProgram(e.target.value as ProgramCategory)
                    }
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#141888] rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:outline-none"
                  >
                    <option value="online">
                      Program Online (Artikel Editorial)
                    </option>
                    <option value="kesadaran">
                      Program Kesadaran (Artikel Editorial)
                    </option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="blogPdfPagesInput"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
                  >
                    Total Halaman Artikel (Misal: 100)
                  </label>
                  <input
                    id="blogPdfPagesInput"
                    type="number"
                    min={1}
                    max={500}
                    required
                    value={blogPdfTotalPages}
                    onChange={(e) =>
                      setBlogPdfTotalPages(
                        Math.max(1, Number(e.target.value) || 100)
                      )
                    }
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#141888] rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="blogTitleInput"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
                >
                  Judul Artikel Blog Anggota
                </label>
                <input
                  id="blogTitleInput"
                  type="text"
                  required
                  value={blogTitle}
                  onFocus={() => setFormatTarget('blog')}
                  onChange={(e) => setBlogTitle(e.target.value)}
                  placeholder="Contoh: Hermeneutika Cahaya dalam Literatur Klasik"
                  className="w-full bg-slate-50 border border-slate-300 focus:border-[#141888] rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="blogImageInput"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
                  >
                    URL Gambar Blog
                  </label>
                  <input
                    id="blogImageInput"
                    type="text"
                    required
                    value={blogImage}
                    onFocus={() => setFormatTarget('blog')}
                    onChange={(e) => setBlogImage(e.target.value)}
                    placeholder="/src/assets/images/..."
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#141888] rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="blogAuthorInput"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
                  >
                    Penulis / Kurator
                  </label>
                  <input
                    id="blogAuthorInput"
                    type="text"
                    required
                    value={blogAuthor}
                    onFocus={() => setFormatTarget('blog')}
                    onChange={(e) => setBlogAuthor(e.target.value)}
                    placeholder="Contoh: Dewan Riset TBI"
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#141888] rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none"
                  />
                </div>
              </div>

              {/* Preset Gambar Cepat untuk Blog */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-slate-500">Gambar Cepat:</span>
                <button
                  type="button"
                  onClick={() => setBlogImage(ASSET_IMAGES.blogManuscript)}
                  className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#141888] hover:text-white text-slate-700 transition cursor-pointer"
                >
                  Naskah Klasik
                </button>
                <button
                  type="button"
                  onClick={() => setBlogImage(ASSET_IMAGES.blogCosmos)}
                  className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#141888] hover:text-white text-slate-700 transition cursor-pointer"
                >
                  Kosmos Esoteris
                </button>
                <button
                  type="button"
                  onClick={() => setBlogImage(ASSET_IMAGES.blogReadingHall)}
                  className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#141888] hover:text-white text-slate-700 transition cursor-pointer"
                >
                  Ruang Pustaka
                </button>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor="blogContentInput"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Halaman 01 (Isi Utama Blog Bacaan)
                  </label>
                  <span className="text-[11px] text-slate-500">
                    Format: {blogFormatting.stylePreset} · {blogFormatting.fontSize}pt ·{' '}
                    {blogFormatting.align}
                  </span>
                </div>
                <textarea
                  id="blogContentInput"
                  rows={4}
                  required
                  value={blogContent}
                  onFocus={() => setFormatTarget('blog')}
                  onChange={(e) => setBlogContent(e.target.value)}
                  style={getFormattingInlineStyle(blogFormatting)}
                  placeholder="Tuliskan isi Halaman 01 (Utama) Blog Bacaan di sini..."
                  className="w-full bg-slate-50 border border-slate-300 focus:border-[#141888] rounded-xl px-4 py-2.5 text-slate-900 focus:outline-none"
                />
              </div>

              {/* Editor Halaman Selanjutnya (Dapat ditambah/dihapus dari Dasbor Pendiri) */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-serif font-bold uppercase tracking-wider text-[#5B21B6]">
                      Kontrol Halaman-Halaman Selanjutnya ({blogNextPages.length}{' '}
                      Halaman Selanjutnya)
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Tambahkan atau hapus halaman selanjutnya untuk blog bacaan
                      anggota ini.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddNextPage}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#141888] text-white text-xs font-bold hover:bg-[#0B0F4C] transition cursor-pointer"
                  >
                    <span>+ Tambah Halaman Selanjutnya</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {blogNextPages.map((pageText, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white border border-slate-200 space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor={`blogNextPageInput-${idx}`}
                          className="text-xs font-bold text-[#141888]"
                        >
                          Halaman Selanjutnya 0{idx + 2}
                        </label>
                        <button
                          type="button"
                          onClick={() => handleRemoveNextPage(idx)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Hapus Halaman Selanjutnya</span>
                        </button>
                      </div>
                      <textarea
                        id={`blogNextPageInput-${idx}`}
                        rows={2}
                        value={pageText}
                        onChange={(e) =>
                          handleUpdateNextPage(idx, e.target.value)
                        }
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#141888]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                {editingBlogId !== null && (
                  <button
                    type="button"
                    onClick={onCancelEditBlog}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    Batal Edit
                  </button>
                )}
                <button
                  type="submit"
                  className="ml-auto px-6 py-3 rounded-xl bg-gradient-to-r from-[#141888] to-[#5B21B6] text-white font-bold text-xs sm:text-sm hover:opacity-95 transition flex items-center gap-2 shadow-md cursor-pointer"
                >
                  {editingBlogId !== null ? (
                    <>
                      <Save className="w-4 h-4 text-amber-300" />
                      <span>Perbarui Blog Bacaan</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-amber-300" />
                      <span>Tambahkan ke Blog Bacaan</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Daftar Artikel Blog Anggota (Program Online & Program Kesadaran) */}
            <div className="mt-7 pt-5 border-t border-slate-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Daftar Artikel Blog Saat Ini ({onlineBlogs.length} Artikel ·
                Program Online &amp; Program Kesadaran)
              </h3>
              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {onlineBlogs.map((item, idx) => {
                  const pagesCount = getBlogPagesList(item).length;
                  const articleDisplayCount = getOnlineBlogArticlePages(item).length;
                  const isKesadaran = item.program === 'kesadaran';
                  return (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-slate-200">
                          <ResilientImage
                            src={item.image}
                            alt={item.title}
                            fallbackLabel="TBI"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {item.title}
                          </p>
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                            <span
                              className={`font-bold ${
                                isKesadaran
                                  ? 'text-[#5B21B6]'
                                  : 'text-[#141888]'
                              }`}
                            >
                              {isKesadaran
                                ? 'Program Kesadaran'
                                : 'Program Online'}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{articleDisplayCount} Halaman Artikel</span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={`inline-flex items-center gap-0.5 font-semibold ${
                                item.readByMember
                                  ? 'text-emerald-600'
                                  : 'text-amber-700'
                              }`}
                            >
                              <CheckCircle2 className="w-3 h-3" />
                              {item.readByMember
                                ? 'Dibaca Anggota'
                                : 'Wajib Baca'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        <ReorderOrderControls
                          itemLabel={item.title}
                          canMoveUp={idx > 0}
                          canMoveDown={idx < onlineBlogs.length - 1}
                          onMoveUp={() => onReorderOnlineBlog(item.id, 'up')}
                          onMoveDown={() => onReorderOnlineBlog(item.id, 'down')}
                        />
                        <button
                          type="button"
                          onClick={() => onAppendNextPage(item.id)}
                          aria-label={`Tambah halaman selanjutnya untuk ${item.title}`}
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#5B21B6] text-xs font-semibold text-[#5B21B6] flex items-center gap-1 cursor-pointer"
                        >
                          <PlusCircle className="w-3.5 h-3.5" />
                          <span>+Halaman</span>
                        </button>
                        {pagesCount > 2 && (
                          <button
                            type="button"
                            onClick={() => onRemoveNextPage(item.id)}
                            aria-label={`Hapus halaman selanjutnya dari ${item.title}`}
                            className="px-2 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-amber-600 text-xs font-semibold text-amber-700 cursor-pointer"
                          >
                            -Halaman
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onStartEditBlog(item.id)}
                          aria-label={`Edit blog ${item.title}`}
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#141888] text-xs font-semibold text-[#141888] flex items-center gap-1 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteBlog(item.id)}
                          aria-label={`Hapus blog ${item.title}`}
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-red-500 text-xs font-semibold text-red-600 flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Katalog Literatur CRUD Section inside Beranda & Katalog Tab */}
      <div className="luxury-card rounded-3xl p-6 sm:p-8 mt-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2.5">
            <Library className="w-5 h-5 text-[#141888]" />
            <div>
              <h2 className="font-serif text-lg font-bold text-slate-950">
                Manajemen Katalog Literatur TBI (Tambah, Edit &amp; Hapus Buku)
              </h2>
              <p className="text-xs text-slate-500">
                Sinkron langsung dengan Katalog Literatur di Beranda Utama dan Donatur Naskah.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-[#141888]">
            {libraryBooks.length} Koleksi Literatur
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onUpsertLibraryBook({
                editId: editBookId,
                title: bookTitle,
                author: bookAuthor,
                category: bookCategory,
                year: bookYear,
              });
              if (bookTitle.trim() && bookAuthor.trim()) {
                setEditBookId(null);
                setBookTitle('');
                setBookAuthor('');
              }
            }}
            className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3"
          >
            <h3 className="font-serif text-sm font-bold text-slate-900">
              {editBookId !== null ? 'Edit Data Buku Katalog' : 'Tambah Buku Baru ke Katalog'}
            </h3>
            <div>
              <label htmlFor="cat-book-title" className="block text-xs font-bold text-slate-700 mb-1">
                Judul Buku / Manuskrip
              </label>
              <input
                id="cat-book-title"
                type="text"
                required
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                placeholder="Judul literatur..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="cat-book-author" className="block text-xs font-bold text-slate-700 mb-1">
                Penulis
              </label>
              <input
                id="cat-book-author"
                type="text"
                required
                value={bookAuthor}
                onChange={(e) => setBookAuthor(e.target.value)}
                placeholder="Nama penulis..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="cat-book-cat" className="block text-xs font-bold text-slate-700 mb-1">
                  Kategori
                </label>
                <select
                  id="cat-book-cat"
                  value={bookCategory}
                  onChange={(e) => setBookCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                >
                  <option value="Filsafat & Kesadaran">Filsafat &amp; Kesadaran</option>
                  <option value="Sains & Esoteris">Sains &amp; Esoteris</option>
                  <option value="Sejarah Peradaban">Sejarah Peradaban</option>
                </select>
              </div>
              <div>
                <label htmlFor="cat-book-year" className="block text-xs font-bold text-slate-700 mb-1">
                  Tahun
                </label>
                <input
                  id="cat-book-year"
                  type="text"
                  value={bookYear}
                  onChange={(e) => setBookYear(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              {editBookId !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setEditBookId(null);
                    setBookTitle('');
                    setBookAuthor('');
                  }}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
              )}
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#141888] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-amber-300" />
                <span>{editBookId !== null ? 'Perbarui Buku' : 'Tambahkan Buku'}</span>
              </button>
            </div>
          </form>

          <div className="lg:col-span-7 space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {libraryBooks.map((book, idx) => (
              <div
                key={book.id}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-mono font-bold text-[#141888]">
                    {book.accession} · {book.category} · {book.year}
                  </p>
                  <p className="text-xs font-bold text-slate-900 truncate">{book.title}</p>
                  <p className="text-[11px] text-slate-600 truncate">Oleh: {book.author}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <ReorderOrderControls
                    itemLabel={book.title}
                    canMoveUp={idx > 0}
                    canMoveDown={idx < libraryBooks.length - 1}
                    onMoveUp={() => onReorderLibraryBook(book.id, 'up')}
                    onMoveDown={() => onReorderLibraryBook(book.id, 'down')}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setEditBookId(book.id);
                      setBookTitle(book.title);
                      setBookAuthor(book.author);
                      setBookCategory(book.category);
                      setBookYear(book.year);
                    }}
                    aria-label={`Edit buku ${book.title}`}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#141888] flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteLibraryBook(book.id)}
                    aria-label={`Hapus buku ${book.title}`}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-red-600 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
        </>
      )}
    </section>
  );
};
