import React, { useState } from 'react';
import {
  FolderKanban,
  PlusCircle,
  Trash2,
  ExternalLink,
  Sliders,
  Search,
} from 'lucide-react';
import {
  ASSET_IMAGES,
  CodexBlogEntry,
  DonorEndowmentTier,
  EternalEndowmentDonor,
  FOUNDER_CONTENT_SUBMENU_ITEMS,
  FounderAdminTab,
  FounderContentCategoryKey,
  GaleriSeniArtwork,
  GoldenDawnConceptBlogItem,
  GoldenDawnEnergiEmasPillar,
  GoldenDawnVideoRegistry,
  KapsulWaktuFeatureDoc,
  LibraryBook,
  ManuscriptArchiveCategory,
  ManuscriptDonorEntry,
  OnlineBlog,
  ProgramCategory,
  SephirotBlogEntry,
  getOnlineBlogArticlePages,
  getVisibleGoldenDawnVideoEpisodes,
  ReorderDirection,
} from '../../utils/sanctumLogic';
import { MultiPageEditor } from './MultiPageEditor';
import { ReorderOrderControls } from './ReorderOrderControls';

interface FounderContentManagerPanelProps {
  onlineBlogs: OnlineBlog[];
  libraryBooks: LibraryBook[];
  codexBlogs: CodexBlogEntry[];
  kapsulFeatures: KapsulWaktuFeatureDoc[];
  galeriArtworks: GaleriSeniArtwork[];
  sephirotBlogs: SephirotBlogEntry[];
  goldenDawnItems: GoldenDawnConceptBlogItem[];
  videoRegistry: GoldenDawnVideoRegistry;
  energiEmasPillars: GoldenDawnEnergiEmasPillar[];
  endowmentDonors: EternalEndowmentDonor[];
  manuscriptDonors: ManuscriptDonorEntry[];
  onPublishOrUpdateBlog: (payload: {
    editId: number | null;
    program?: ProgramCategory;
    pdfTotalPages?: number;
    title: string;
    image: string;
    author: string;
    blog: string;
    nextPages?: string[];
  }) => void;
  onDeleteBlog: (id: number) => void;
  onReorderOnlineBlog: (blogId: number, direction: ReorderDirection, visibleIds?: number[]) => void;
  onUpsertLibraryBook: (payload: {
    editId?: number | null;
    title: string;
    author: string;
    category: string;
    year: string;
  }) => void;
  onDeleteLibraryBook: (id: number) => void;
  onReorderLibraryBook: (bookId: number, direction: ReorderDirection, visibleIds?: number[]) => void;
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
  onReorderCodexBlog: (entryId: number, direction: ReorderDirection, visibleIds?: number[]) => void;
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
    pages?: string[];
    duration: string;
    category: string;
    thumbnail: string;
    keyTakeaways: string[];
  }) => void;
  onDeleteVideoEpisode: (ep: number) => void;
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
    blogAuthor: string;
    blogPages?: string[];
  }) => void;
  onDeleteEnergiEmasPillar: (id: string) => void;
  onReorderEnergiEmasPillar: (pillarId: string, direction: ReorderDirection, visibleIds?: string[]) => void;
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
  onOpenModuleTab: (tab: FounderAdminTab) => void;
}

export const FounderContentManagerPanel: React.FC<
  FounderContentManagerPanelProps
> = (props) => {
  const [selectedCategory, setSelectedCategory] =
    useState<FounderContentCategoryKey>('blog-online');
  const [searchTerm, setSearchTerm] = useState('');

  // Quick Add shared inputs
  const [titleInput, setTitleInput] = useState('');
  const [authorOrSubInput, setAuthorOrSubInput] = useState('');
  const [codeOrExtraInput, setCodeOrExtraInput] = useState('');
  const [descPages, setDescPages] = useState<string[]>(['']);
  const [imageInput, setImageInput] = useState('');

  const activeCategoryMeta =
    FOUNDER_CONTENT_SUBMENU_ITEMS.find((c) => c.key === selectedCategory) ||
    FOUNDER_CONTENT_SUBMENU_ITEMS[0];

  const resetForm = () => {
    setTitleInput('');
    setAuthorOrSubInput('');
    setCodeOrExtraInput('');
    setDescPages(['']);
    setImageInput('');
  };

  const handleCategoryChange = (key: FounderContentCategoryKey) => {
    setSelectedCategory(key);
    setSearchTerm('');
    resetForm();
  };

  const getCountForCategory = (key: FounderContentCategoryKey): number => {
    switch (key) {
      case 'blog-online':
        return props.onlineBlogs.filter((b) => (b.program ?? 'online') === 'online').length;
      case 'blog-kesadaran':
        return props.onlineBlogs.filter((b) => b.program === 'kesadaran').length;
      case 'katalog-buku':
        return props.libraryBooks.length;
      case 'codex-blog':
        return props.codexBlogs.length;
      case 'kapsul-fitur':
        return props.kapsulFeatures.length;
      case 'galeri-seni':
        return props.galeriArtworks.length;
      case 'peta-sephirot':
        return props.sephirotBlogs.length;
      case 'golden-dawn-item':
        return props.goldenDawnItems.length;
      case 'golden-dawn-video':
        return getVisibleGoldenDawnVideoEpisodes(props.videoRegistry).length;
      case 'energi-emas':
        return props.energiEmasPillars.length;
      case 'donatur-profil':
        return props.endowmentDonors.length;
      case 'donatur-naskah':
        return props.manuscriptDonors.length;
    }
  };

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const title = titleInput.trim();
    const secondary = authorOrSubInput.trim();
    const extra = codeOrExtraInput.trim();
    const cleanedPages = descPages.map((p) => p.trim()).filter(Boolean);
    const desc = cleanedPages[0] || '';
    const img = imageInput.trim() || ASSET_IMAGES.blogManuscript;

    if (!title || !desc) return;

    switch (selectedCategory) {
      case 'blog-online':
        props.onPublishOrUpdateBlog({
          editId: null,
          program: 'online',
          pdfTotalPages: Math.max(100, cleanedPages.length),
          title,
          author: secondary || 'Pendiri TBI',
          image: img,
          blog: desc,
          nextPages: cleanedPages.slice(1),
        });
        break;
      case 'blog-kesadaran':
        props.onPublishOrUpdateBlog({
          editId: null,
          program: 'kesadaran',
          pdfTotalPages: Math.max(100, cleanedPages.length),
          title,
          author: secondary || 'Pendiri TBI',
          image: img,
          blog: desc,
          nextPages: cleanedPages.slice(1),
        });
        break;
      case 'katalog-buku':
        props.onUpsertLibraryBook({
          editId: null,
          title,
          author: secondary || 'Pendiri TBI',
          category: extra || 'Filsafat & Kesadaran',
          year: '2026',
        });
        break;
      case 'codex-blog':
        props.onUpsertCodexBlog({
          editId: null,
          codexCode: extra || 'Codex 01',
          title,
          author: secondary || 'Pendiri TBI',
          image: img,
          content: desc,
          pages: cleanedPages,
        });
        break;
      case 'kapsul-fitur':
        props.onUpsertKapsulFeature({
          editId: null,
          label: extra || 'Materi Baru',
          standardKey: 'STD-KW-TBI',
          title,
          subtitle: secondary || 'Arsip Kapsul Waktu TBI',
          image: img,
          description: desc,
          keyPoints: [desc.slice(0, 110)],
          pdfDocumentCode: 'PDF-KW-NEW.TBI',
          pdfTotalPages: Math.max(100, cleanedPages.length),
          pdfOpeningPages: cleanedPages,
          pages: cleanedPages,
          isConceptualBlog: true,
        });
        break;
      case 'galeri-seni':
        props.onUpsertGaleriArtwork({
          editId: null,
          title,
          image: img,
          description: desc,
          medium: extra || 'Kurasi Digital Sakral',
          archiveCode: 'ART-GS-NEW.TBI',
          author: secondary || 'Kurator TBI',
          pages: cleanedPages,
          pdfTotalPages: Math.max(100, cleanedPages.length),
        });
        break;
      case 'peta-sephirot':
        props.onUpsertSephirotBlog({
          editId: null,
          code: extra || 'BLOG-SEP-NEW.TBI',
          sephirotScope: 'Kajian Sephirot',
          pillar: 'Pilar Tengah',
          esotericMeaning: 'Penyelarasan kesadaran dan arsip Sephirot.',
          title,
          author: secondary || 'Pendiri TBI',
          image: img,
          summary: desc,
          pages: cleanedPages,
          pdfTotalPages: Math.max(100, cleanedPages.length),
        });
        break;
      case 'golden-dawn-item':
        props.onUpsertGoldenDawnItem({
          editId: null,
          code: extra || 'GD-NEW',
          category: 'Golden Dawn · Materi Konsep Blog',
          image: img,
          title,
          description: desc,
          author: secondary || 'Pendiri TBI',
          pages: cleanedPages,
          pdfTotalPages: Math.max(100, cleanedPages.length),
        });
        break;
      case 'golden-dawn-video':
        props.onUpsertVideoItem({
          episodeNumber: null,
          title,
          description: desc,
          pages: cleanedPages,
          duration: extra || '18:00',
          category: secondary || 'Seri Golden Dawn',
          thumbnail: img,
          keyTakeaways: [desc.slice(0, 100)],
        });
        break;
      case 'energi-emas':
        props.onUpsertEnergiEmasPillar({
          editId: null,
          title,
          subtitle: secondary || 'Pilar Energi Emas TBI',
          image: img,
          description: desc,
          pages: cleanedPages,
          corePrinciples: [desc.slice(0, 100)],
          blogTitle: title,
          blogDescription: desc,
          blogAuthor: 'Pendiri TBI',
          blogPages: cleanedPages,
        });
        break;
      case 'donatur-profil':
        props.onUpsertEndowmentDonor({
          editId: null,
          name: title,
          titleRole: 'Pelindung Lentera Abadi',
          tier: 'Wali Dana Abadi',
          endowmentFund: secondary || 'Dana Abadi Pengetahuan TBI',
          endowmentYear: extra || '2026 – Abadi',
          legacyContribution: desc,
          biography: desc,
          pages: cleanedPages,
          motto: 'Menyalakan lentera pengetahuan lintas generasi.',
          milestones: ['2026: Pendaftaran piagam dana abadi.'],
          portrait: img,
        });
        break;
      case 'donatur-naskah':
        props.onUpsertManuscriptDonor({
          editId: null,
          manuscriptTitle: title,
          donorName: secondary || 'Kolektor Naskah TBI',
          originEra: extra || 'Koleksi Arsip 2026',
          donatedDate: '2026',
          category: 'Naskah Filsafat & Kosmologi',
          conditionStatus: 'Terkonservasi Penuh',
          provenanceSummary: desc,
          restorationHistory: ['2026: Digitalisasi dan konservasi arsip.'],
          coverImage: img,
          pages: cleanedPages,
          pdfTotalPages: Math.max(100, cleanedPages.length),
        });
        break;
    }

    resetForm();
  };

  type UnifiedItemRow = {
    idKey: string;
    rawId: string | number;
    title: string;
    meta: string;
    onDelete: () => void;
    onReorder: (direction: ReorderDirection, visibleIds: Array<string | number>) => void;
  };

  const getActiveItemsList = (): UnifiedItemRow[] => {
    const q = searchTerm.trim().toLowerCase();
    let rows: UnifiedItemRow[] = [];

    switch (selectedCategory) {
      case 'blog-online':
        rows = props.onlineBlogs
          .filter((b) => (b.program ?? 'online') === 'online')
          .map((b) => ({
            idKey: `bo-${b.id}`,
            rawId: b.id,
            title: b.title,
            meta: `${b.author} · ${b.date} · ${getOnlineBlogArticlePages(b).length} Halaman Artikel`,
            onDelete: () => props.onDeleteBlog(b.id),
            onReorder: (dir, vis) =>
              props.onReorderOnlineBlog(b.id, dir, vis as number[]),
          }));
        break;
      case 'blog-kesadaran':
        rows = props.onlineBlogs
          .filter((b) => b.program === 'kesadaran')
          .map((b) => ({
            idKey: `bk-${b.id}`,
            rawId: b.id,
            title: b.title,
            meta: `${b.author} · ${b.date} · ${getOnlineBlogArticlePages(b).length} Halaman Artikel`,
            onDelete: () => props.onDeleteBlog(b.id),
            onReorder: (dir, vis) =>
              props.onReorderOnlineBlog(b.id, dir, vis as number[]),
          }));
        break;
      case 'katalog-buku':
        rows = props.libraryBooks.map((b) => ({
          idKey: `book-${b.id}`,
          rawId: b.id,
          title: b.title,
          meta: `${b.accession} · ${b.author} · ${b.category}`,
          onDelete: () => props.onDeleteLibraryBook(b.id),
          onReorder: (dir, vis) =>
            props.onReorderLibraryBook(b.id, dir, vis as number[]),
        }));
        break;
      case 'codex-blog':
        rows = props.codexBlogs.map((b) => ({
          idKey: `cb-${b.id}`,
          rawId: b.id,
          title: b.title,
          meta: `${b.codexCode} · ${b.author} · ${b.date}`,
          onDelete: () => props.onDeleteCodexBlog(b.id),
          onReorder: (dir, vis) =>
            props.onReorderCodexBlog(b.id, dir, vis as number[]),
        }));
        break;
      case 'kapsul-fitur':
        rows = props.kapsulFeatures.map((f) => ({
          idKey: `kf-${f.id}`,
          rawId: f.id,
          title: `${f.label}: ${f.title}`,
          meta: `${f.standardKey} · ${f.pdfDocumentCode}`,
          onDelete: () => props.onDeleteKapsulFeature(f.id),
          onReorder: (dir, vis) =>
            props.onReorderKapsulFeature(f.id, dir, vis as string[]),
        }));
        break;
      case 'galeri-seni':
        rows = props.galeriArtworks.map((g) => ({
          idKey: `gs-${g.id}`,
          rawId: g.id,
          title: g.title,
          meta: `${g.blogNumberLabel} · ${g.archiveCode} · ${g.author}`,
          onDelete: () => props.onDeleteGaleriArtwork(g.id),
          onReorder: (dir, vis) =>
            props.onReorderGaleriArtwork(g.id, dir, vis as number[]),
        }));
        break;
      case 'peta-sephirot':
        rows = props.sephirotBlogs.map((s) => ({
          idKey: `sep-${s.id}`,
          rawId: s.id,
          title: s.title,
          meta: `${s.blogNumberLabel} · ${s.code} · ${s.sephirotScope}`,
          onDelete: () => props.onDeleteSephirotBlog(s.id),
          onReorder: (dir, vis) =>
            props.onReorderSephirotBlog(s.id, dir, vis as number[]),
        }));
        break;
      case 'golden-dawn-item':
        rows = props.goldenDawnItems.map((gd) => ({
          idKey: `gd-${gd.id}`,
          rawId: gd.id,
          title: gd.title,
          meta: `${gd.code} · ${gd.category} · ${gd.author}`,
          onDelete: () => props.onDeleteGoldenDawnItem(gd.id),
          onReorder: (dir, vis) =>
            props.onReorderGoldenDawnItem(gd.id, dir, vis as number[]),
        }));
        break;
      case 'golden-dawn-video':
        rows = getVisibleGoldenDawnVideoEpisodes(props.videoRegistry).map((v) => ({
          idKey: `gdv-${v.episodeNumber}`,
          rawId: v.episodeNumber,
          title: v.title,
          meta: `Episode #${v.episodeNumber} · ${v.duration} · ${v.category}`,
          onDelete: () => props.onDeleteVideoEpisode(v.episodeNumber),
          onReorder: (dir, vis) =>
            props.onReorderVideoEpisode(v.episodeNumber, dir, vis as number[]),
        }));
        break;
      case 'energi-emas':
        rows = props.energiEmasPillars.map((ee) => ({
          idKey: `ee-${ee.id}`,
          rawId: ee.id,
          title: ee.title,
          meta: `${ee.code} · ${ee.orderLabel} · ${ee.subtitle}`,
          onDelete: () => props.onDeleteEnergiEmasPillar(ee.id),
          onReorder: (dir, vis) =>
            props.onReorderEnergiEmasPillar(ee.id, dir, vis as string[]),
        }));
        break;
      case 'donatur-profil':
        rows = props.endowmentDonors.map((d) => ({
          idKey: `dp-${d.id}`,
          rawId: d.id,
          title: d.name,
          meta: `${d.code} · ${d.endowmentFund} · ${d.tier}`,
          onDelete: () => props.onDeleteEndowmentDonor(d.id),
          onReorder: (dir, vis) =>
            props.onReorderEndowmentDonor(d.id, dir, vis as number[]),
        }));
        break;
      case 'donatur-naskah':
        rows = props.manuscriptDonors.map((m) => ({
          idKey: `dn-${m.id}`,
          rawId: m.id,
          title: m.manuscriptTitle,
          meta: `${m.accessionCode} · Donatur: ${m.donorName}`,
          onDelete: () => props.onDeleteManuscriptDonor(m.id),
          onReorder: (dir, vis) =>
            props.onReorderManuscriptDonor(m.id, dir, vis as number[]),
        }));
        break;
    }

    if (!q) return rows;
    return rows.filter(
      (r) =>
        r.title.toLowerCase().includes(q) || r.meta.toLowerCase().includes(q)
    );
  };

  const activeRows = getActiveItemsList();
  const visibleRawIds = activeRows.map((r) => r.rawId);

  return (
    <div className="space-y-6">
      <div className="luxury-card rounded-3xl p-5 sm:p-7 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#141888]/10 text-[#141888] flex items-center justify-center shrink-0">
              <FolderKanban className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-serif font-bold uppercase tracking-widest text-[#141888]">
                Submenu Pengelola Seluruh Konten · Tambah &amp; Hapus
              </p>
              <h2 className="font-serif text-lg sm:text-2xl font-bold text-slate-950">
                Pusat Penambahan &amp; Penghapusan Seluruh Konten Sistem
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Pilih jenis konten pada submenu di bawah untuk menambah materi baru atau menghapus konten yang ada di seluruh situs web.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => props.onOpenModuleTab(activeCategoryMeta.targetAdminTab)}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5 text-[#141888]" />
            <span>Buka Editor Detail ({activeCategoryMeta.moduleName})</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Submenu Selector Grid */}
        <div
          role="tablist"
          aria-label="Submenu Kategori Konten Seluruh Sistem"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5"
        >
          {FOUNDER_CONTENT_SUBMENU_ITEMS.map((cat) => {
            const active = selectedCategory === cat.key;
            const count = getCountForCategory(cat.key);
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`submenu-cat-${cat.key}`}
                onClick={() => handleCategoryChange(cat.key)}
                className={`text-left p-3 rounded-2xl border transition flex items-start justify-between gap-2 cursor-pointer min-h-[56px] ${
                  active
                    ? 'bg-[#141888] text-white border-[#141888] shadow-sm'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-white hover:border-[#141888]/40'
                }`}
              >
                <div className="min-w-0">
                  <span
                    className={`block text-[10px] font-serif font-bold uppercase tracking-wider ${
                      active ? 'text-amber-300' : 'text-[#5B21B6]'
                    }`}
                  >
                    {cat.moduleName}
                  </span>
                  <span className="block text-xs sm:text-sm font-bold leading-snug">
                    {cat.label}
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-lg text-[11px] font-mono font-bold tabular-nums shrink-0 ${
                    active
                      ? 'bg-white/15 text-amber-200'
                      : 'bg-white text-[#141888] border border-slate-200'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Workspace: Quick Add + Full Delete List for Active Category */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          {/* Quick Add Form */}
          <form
            onSubmit={handleQuickAdd}
            className="lg:col-span-5 rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3.5"
          >
            <div className="border-b border-slate-200 pb-3">
              <p className="text-[11px] font-serif font-bold uppercase tracking-wider text-[#141888]">
                Tambah Konten Baru
              </p>
              <h3 className="font-serif text-base font-bold text-slate-950">
                {activeCategoryMeta.label}
              </h3>
              <p className="text-xs text-slate-600">
                {activeCategoryMeta.description}
              </p>
            </div>

            <div>
              <label
                htmlFor="quick-content-title"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                {selectedCategory === 'donatur-profil'
                  ? 'Nama Donatur Abadi'
                  : 'Judul / Nama Materi'}
              </label>
              <input
                id="quick-content-title"
                type="text"
                required
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                placeholder={`Masukkan judul ${activeCategoryMeta.label.toLowerCase()}...`}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="quick-content-secondary"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  {selectedCategory === 'donatur-profil'
                    ? 'Nama Dana Abadi'
                    : selectedCategory === 'golden-dawn-video'
                    ? 'Kategori Seri'
                    : 'Penulis / Subjudul'}
                </label>
                <input
                  id="quick-content-secondary"
                  type="text"
                  value={authorOrSubInput}
                  onChange={(e) => setAuthorOrSubInput(e.target.value)}
                  placeholder="Contoh: Pendiri TBI"
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                />
              </div>
              <div>
                <label
                  htmlFor="quick-content-extra"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  {selectedCategory === 'codex-blog'
                    ? 'Kode Codex'
                    : selectedCategory === 'golden-dawn-video'
                    ? 'Durasi Video'
                    : 'Kode Arsip / Label'}
                </label>
                <input
                  id="quick-content-extra"
                  type="text"
                  value={codeOrExtraInput}
                  onChange={(e) => setCodeOrExtraInput(e.target.value)}
                  placeholder={
                    selectedCategory === 'codex-blog' ? 'Codex 01' : 'Opsional'
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="quick-content-image"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                URL Gambar Sampul (Opsional)
              </label>
              <input
                id="quick-content-image"
                type="text"
                value={imageInput}
                onChange={(e) => setImageInput(e.target.value)}
                placeholder="Kosongkan untuk sampul bawaan TBI"
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
              />
            </div>

            <MultiPageEditor
              textareaId="quick-content-desc"
              label="Isi / Deskripsi Konten (Multi-Halaman)"
              pages={descPages}
              onChange={setDescPages}
              rows={4}
              placeholder="Tulis isi materi, ringkasan, atau paragraf pembuka..."
              required
            />

            <button
              type="submit"
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#141888] hover:bg-[#0B0F4C] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 text-amber-300" />
              <span>Tambahkan ke {activeCategoryMeta.label}</span>
            </button>
          </form>

          {/* Existing Items & Delete Control */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <h3 className="font-serif text-sm sm:text-base font-bold text-slate-950">
                Daftar {activeCategoryMeta.label} ({activeRows.length} Entri)
              </h3>
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <label htmlFor="quick-content-filter" className="sr-only">
                  Filter daftar konten
                </label>
                <input
                  id="quick-content-filter"
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Cari judul dalam kategori..."
                  className="w-full min-h-[38px] pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900"
                />
              </div>
            </div>

            {activeRows.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-xs text-slate-600">
                Tidak ada konten pada kategori ini yang cocok dengan pencarian Anda.
              </div>
            ) : (
              <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
                {activeRows.map((row, idx) => (
                  <div
                    key={row.idKey}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-950 leading-snug break-words">
                        {row.title}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5 break-words">
                        {row.meta}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <ReorderOrderControls
                        itemLabel={row.title}
                        canMoveUp={idx > 0}
                        canMoveDown={idx < activeRows.length - 1}
                        onMoveUp={() => row.onReorder('up', visibleRawIds)}
                        onMoveDown={() => row.onReorder('down', visibleRawIds)}
                      />
                      <button
                        type="button"
                        onClick={row.onDelete}
                        aria-label={`Hapus konten ${row.title}`}
                        className="min-h-[38px] lg:min-h-[34px] px-3.5 py-2 lg:py-1.5 rounded-xl bg-white border border-red-200 hover:bg-red-50 hover:border-red-400 text-red-700 text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
