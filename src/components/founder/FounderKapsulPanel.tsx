import React, { useState } from 'react';
import {
  KeyRound,
  Image as ImageIcon,
  Network,
  Sparkles,
  Edit3,
  Trash2,
  Send,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import {
  ASSET_IMAGES,
  GaleriSeniArtwork,
  KapsulWaktuFeatureDoc,
  KapsulWaktuSubmenuId,
  SephirotBlogEntry,
  WebRefleksiArticle,
  HealingSanctumItem,
  getGaleriPagesList,
  getKapsulFeaturePagesList,
  getSephirotPagesList,
  getWebRefleksiPagesList,
  getHealingSanctumPagesList,
  ReorderDirection,
} from '../../utils/sanctumLogic';
import { ResilientImage } from '../ResilientImage';
import { MultiPageEditor } from './MultiPageEditor';
import { ReorderOrderControls } from './ReorderOrderControls';

interface FounderKapsulPanelProps {
  kapsulFeatures: KapsulWaktuFeatureDoc[];
  galeriArtworks: GaleriSeniArtwork[];
  sephirotBlogs: SephirotBlogEntry[];
  webRefleksiItems: WebRefleksiArticle[];
  healingSanctumItems: HealingSanctumItem[];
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
  onOpenPublicKapsul: (submenuId: KapsulWaktuSubmenuId) => void;
}

export const FounderKapsulPanel: React.FC<FounderKapsulPanelProps> = ({
  kapsulFeatures,
  galeriArtworks,
  sephirotBlogs,
  webRefleksiItems,
  healingSanctumItems,
  onUpsertKapsulFeature,
  onDeleteKapsulFeature,
  onReorderKapsulFeature,
  onUpsertGaleriArtwork,
  onDeleteGaleriArtwork,
  onReorderGaleriArtwork,
  onUpsertSephirotBlog,
  onDeleteSephirotBlog,
  onReorderSephirotBlog,
  onUpsertWebRefleksiArticle,
  onDeleteWebRefleksiArticle,
  onReorderWebRefleksiArticle,
  onUpsertHealingSanctumItem,
  onDeleteHealingSanctumItem,
  onReorderHealingSanctumItem,
  onOpenPublicKapsul,
}) => {
  const [subTab, setSubTab] = useState<'fitur' | 'galeri' | 'sephirot' | 'web-refleksi'>('fitur');
  const [webSubTab, setWebSubTab] = useState<'artikel' | 'healing'>('artikel');

  // 1. Kapsul Features state
  const [editFeatId, setEditFeatId] = useState<string | null>(null);
  const [featLabel, setFeatLabel] = useState('');
  const [featStdKey, setFeatStdKey] = useState('KONSEPTUAL BLOG · STD-KW');
  const [featTitle, setFeatTitle] = useState('');
  const [featSubtitle, setFeatSubtitle] = useState('Konseptual Blog · Arsip & Kajian Multi-Halaman');
  const [featImage, setFeatImage] = useState<string>(ASSET_IMAGES.visimisi);
  const [featDesc, setFeatDesc] = useState('');
  const [featPdfCode, setFeatPdfCode] = useState('PDF-KW-NEW.TBI.MMXXVI');
  const [featPages, setFeatPages] = useState<string[]>(['']);

  // 2. Galeri Seni state
  const [editGalId, setEditGalId] = useState<number | null>(null);
  const [galTitle, setGalTitle] = useState('');
  const [galImage, setGalImage] = useState<string>(ASSET_IMAGES.blogCosmos);
  const [galMedium, setGalMedium] = useState('Kuratorial Digital & Safir');
  const [galArchiveCode, setGalArchiveCode] = useState('ART-GS-NEW.TBI');
  const [galAuthor, setGalAuthor] = useState('Kurator Galeri TBI');
  const [galDesc, setGalDesc] = useState('');
  const [galPages, setGalPages] = useState<string[]>(['']);

  // 3. Sephirot Blogs state
  const [editSepId, setEditSepId] = useState<number | null>(null);
  const [sepCode, setSepCode] = useState('BLOG-SEP-NEW.TBI.MMXXVI');
  const [sepScope, setSepScope] = useState('Kajian Sephirot Lanjutan');
  const [sepPillar, setSepPillar] = useState('Pilar Tengah (Keseimbangan)');
  const [sepMeaning, setSepMeaning] = useState('');
  const [sepTitle, setSepTitle] = useState('');
  const [sepAuthor, setSepAuthor] = useState('Dewan Esoteris TBI');
  const [sepImage, setSepImage] = useState<string>(ASSET_IMAGES.blogCosmos);
  const [sepSummary, setSepSummary] = useState('');
  const [sepPages, setSepPages] = useState<string[]>(['']);

  // 4. Web Refleksi state
  const [editRefId, setEditRefId] = useState<number | null>(null);
  const [refCode, setRefCode] = useState('REF-TBI-NEW.MMXXVI');
  const [refTitle, setRefTitle] = useState('');
  const [refSubtitle, setRefSubtitle] = useState('Kuratorial Reflektif TBI');
  const [refAuthor, setRefAuthor] = useState('Dewan Pendiri TBI');
  const [refImage, setRefImage] = useState<string>(ASSET_IMAGES.blogCosmos);
  const [refSummary, setRefSummary] = useState('');
  const [refPages, setRefPages] = useState<string[]>(['']);

  // 5. Healing Sanctuary state
  const [editHealId, setEditHealId] = useState<number | null>(null);
  const [healCode, setHealCode] = useState('HEAL-TBI-NEW.MMXXVI');
  const [healTitle, setHealTitle] = useState('');
  const [healSubtitle, setHealSubtitle] = useState('Ruang Pemulihan Batin');
  const [healAuthor, setHealAuthor] = useState('Dewan Pemulihan Batin TBI');
  const [healImage, setHealImage] = useState<string>(ASSET_IMAGES.blogReadingHall);
  const [healAffirmation, setHealAffirmation] = useState('Ketenangan batin membawa kejernihan pikiran.');
  const [healSummary, setHealSummary] = useState('');
  const [healPages, setHealPages] = useState<string[]>(['']);

  const handleSaveFeature = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPages = featPages.map((p) => p.trim()).filter(Boolean);
    onUpsertKapsulFeature({
      editId: editFeatId,
      label: featLabel,
      standardKey: featStdKey,
      title: featTitle,
      subtitle: featSubtitle,
      image: featImage,
      description: featDesc,
      keyPoints: ['Dikelola langsung melalui Dasbor Pendiri Terpadu TBI.'],
      pdfDocumentCode: featPdfCode,
      pdfTotalPages: Math.max(100, cleanedPages.length),
      pdfOpeningPages: cleanedPages,
      pages: cleanedPages,
      isConceptualBlog: true,
    });
    if (featLabel.trim() && featTitle.trim() && featDesc.trim()) {
      setEditFeatId(null);
      setFeatLabel('');
      setFeatTitle('');
      setFeatDesc('');
      setFeatPages(['']);
    }
  };

  const handleSaveGaleri = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPages = galPages.map((p) => p.trim()).filter(Boolean);
    onUpsertGaleriArtwork({
      editId: editGalId,
      title: galTitle,
      image: galImage,
      description: galDesc,
      medium: galMedium,
      archiveCode: galArchiveCode,
      author: galAuthor,
      pages: cleanedPages,
      pdfTotalPages: Math.max(100, cleanedPages.length),
    });
    if (galTitle.trim() && galDesc.trim()) {
      setEditGalId(null);
      setGalTitle('');
      setGalDesc('');
      setGalPages(['']);
    }
  };

  const handleSaveSephirot = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPages = sepPages.map((p) => p.trim()).filter(Boolean);
    onUpsertSephirotBlog({
      editId: editSepId,
      code: sepCode,
      sephirotScope: sepScope,
      pillar: sepPillar,
      esotericMeaning: sepMeaning,
      title: sepTitle,
      author: sepAuthor,
      image: sepImage,
      summary: sepSummary,
      pages: cleanedPages,
      pdfTotalPages: Math.max(100, cleanedPages.length),
    });
    if (sepTitle.trim() && sepSummary.trim()) {
      setEditSepId(null);
      setSepTitle('');
      setSepSummary('');
      setSepMeaning('');
      setSepPages(['']);
    }
  };

  const handleSaveWebRefleksi = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPages = refPages.map((p) => p.trim()).filter(Boolean);
    onUpsertWebRefleksiArticle({
      editId: editRefId,
      code: refCode,
      title: refTitle,
      subtitle: refSubtitle,
      author: refAuthor,
      image: refImage,
      summary: refSummary,
      pages: cleanedPages,
      pdfTotalPages: Math.max(100, cleanedPages.length),
    });
    if (refTitle.trim() && refSummary.trim()) {
      setEditRefId(null);
      setRefTitle('');
      setRefSummary('');
      setRefPages(['']);
    }
  };

  const handleSaveHealing = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPages = healPages.map((p) => p.trim()).filter(Boolean);
    onUpsertHealingSanctumItem({
      editId: editHealId,
      code: healCode,
      title: healTitle,
      subtitle: healSubtitle,
      author: healAuthor,
      image: healImage,
      affirmation: healAffirmation,
      summary: healSummary,
      pages: cleanedPages,
      pdfTotalPages: Math.max(100, cleanedPages.length),
    });
    if (healTitle.trim() && healSummary.trim()) {
      setEditHealId(null);
      setHealTitle('');
      setHealSummary('');
      setHealPages(['']);
    }
  };

  return (
    <div className="luxury-card rounded-3xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <KeyRound className="w-5 h-5 text-amber-700 shrink-0" />
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-950">
              Manajemen Kapsul Waktu &amp; Web Refleksi TBI
            </h2>
            <p className="text-xs text-slate-600">
              Tambah, edit, atau hapus materi Kapsul Waktu, Galeri Seni, Peta Sephirot, dan Web Refleksi TBI.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            onOpenPublicKapsul(
              subTab === 'galeri'
                ? 'galeri-seni'
                : subTab === 'sephirot'
                ? 'peta-sephirot'
                : subTab === 'web-refleksi'
                ? 'web-refleksi'
                : 'apa-itu-kapsul-waktu'
            )
          }
          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#141888] flex items-center gap-1.5 self-start cursor-pointer"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Buka Halaman Publik</span>
        </button>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSubTab('fitur')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
            subTab === 'fitur'
              ? 'bg-[#141888] text-amber-300'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <KeyRound className="w-3.5 h-3.5" />
          <span>Fitur &amp; Codex 1–6 ({kapsulFeatures.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('galeri')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
            subTab === 'galeri'
              ? 'bg-[#141888] text-amber-300'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Galeri Seni ({galeriArtworks.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('sephirot')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
            subTab === 'sephirot'
              ? 'bg-[#141888] text-amber-300'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Network className="w-3.5 h-3.5" />
          <span>Blog Peta Sephirot ({sephirotBlogs.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('web-refleksi')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
            subTab === 'web-refleksi'
              ? 'bg-[#141888] text-amber-300'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Web Refleksi &amp; Healing ({webRefleksiItems.length + healingSanctumItems.length})</span>
        </button>
      </div>

      {/* SUBTAB 1: FITUR KAPSUL WAKTU */}
      {subTab === 'fitur' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveFeature}
            className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3"
          >
            <h3 className="font-serif text-base font-bold text-slate-900">
              {editFeatId ? 'Edit Dokumen Kapsul Waktu' : 'Tambah Konseptual Blog Kapsul Waktu'}
            </h3>
            <div>
              <label htmlFor="kw-feat-label" className="block text-xs font-bold text-slate-700 mb-1">
                Label Bagian (mis. Codex 7 / Ekstra)
              </label>
              <input
                id="kw-feat-label"
                type="text"
                required
                value={featLabel}
                onChange={(e) => setFeatLabel(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="kw-feat-title" className="block text-xs font-bold text-slate-700 mb-1">
                Judul Dokumen / Konseptual Blog
              </label>
              <input
                id="kw-feat-title"
                type="text"
                required
                value={featTitle}
                onChange={(e) => setFeatTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="kw-feat-std" className="block text-xs font-bold text-slate-700 mb-1">
                  Kode Standardisasi
                </label>
                <input
                  id="kw-feat-std"
                  type="text"
                  value={featStdKey}
                  onChange={(e) => setFeatStdKey(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono"
                />
              </div>
              <div>
                <label htmlFor="kw-feat-pdf" className="block text-xs font-bold text-slate-700 mb-1">
                  Kode Arsip Dokumen
                </label>
                <input
                  id="kw-feat-pdf"
                  type="text"
                  value={featPdfCode}
                  onChange={(e) => setFeatPdfCode(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono"
                />
              </div>
            </div>
            <div>
              <label htmlFor="kw-feat-image" className="block text-xs font-bold text-slate-700 mb-1">
                Gambar
              </label>
              <input
                id="kw-feat-image"
                type="text"
                value={featImage}
                onChange={(e) => setFeatImage(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>
            <div>
              <label htmlFor="kw-feat-desc" className="block text-xs font-bold text-slate-700 mb-1">
                Deskripsi Utama
              </label>
              <textarea
                id="kw-feat-desc"
                rows={3}
                required
                value={featDesc}
                onChange={(e) => setFeatDesc(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <MultiPageEditor
              textareaId="kw-feat-p1"
              label="Halaman Arsip / Kajian Kapsul (Multi-Halaman)"
              pages={featPages}
              onChange={setFeatPages}
              rows={4}
              placeholder="Tuliskan isi halaman kajian arsip Kapsul Waktu..."
            />
            <div className="flex items-center justify-end gap-2">
              {editFeatId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditFeatId(null);
                    setFeatLabel('');
                    setFeatTitle('');
                    setFeatDesc('');
                    setFeatPages(['']);
                  }}
                  className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
              )}
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#141888] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-amber-300" />
                <span>{editFeatId ? 'Simpan Perubahan' : 'Tambahkan Fitur'}</span>
              </button>
            </div>
          </form>

          <div className="lg:col-span-7 space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
            {kapsulFeatures.map((feat, idx) => (
              <div
                key={feat.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-slate-200">
                    <ResilientImage
                      src={feat.image}
                      alt={feat.title}
                      fallbackLabel={feat.label}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono font-bold text-[#141888]">
                      {feat.label} · {feat.pdfDocumentCode} · {getKapsulFeaturePagesList(feat).length} Halaman
                    </p>
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {feat.title}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <ReorderOrderControls
                    itemLabel={feat.title}
                    canMoveUp={idx > 0}
                    canMoveDown={idx < kapsulFeatures.length - 1}
                    onMoveUp={() => onReorderKapsulFeature(feat.id, 'up')}
                    onMoveDown={() => onReorderKapsulFeature(feat.id, 'down')}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setEditFeatId(feat.id);
                      setFeatLabel(feat.label);
                      setFeatStdKey(feat.standardKey);
                      setFeatTitle(feat.title);
                      setFeatSubtitle(feat.subtitle);
                      setFeatImage(feat.image);
                      setFeatDesc(feat.description);
                      setFeatPdfCode(feat.pdfDocumentCode);
                      setFeatPages(getKapsulFeaturePagesList(feat));
                    }}
                    aria-label={`Edit kapsul ${feat.title}`}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#141888] flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteKapsulFeature(feat.id)}
                    aria-label={`Hapus kapsul ${feat.title}`}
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
      )}

      {/* SUBTAB 2: GALERI SENI */}
      {subTab === 'galeri' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveGaleri}
            className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3"
          >
            <h3 className="font-serif text-base font-bold text-slate-900">
              {editGalId !== null ? 'Edit Karya Galeri Seni' : 'Tambah Karya Galeri Seni'}
            </h3>
            <div>
              <label htmlFor="gal-title" className="block text-xs font-bold text-slate-700 mb-1">
                Judul Karya &amp; Konsep Blog
              </label>
              <input
                id="gal-title"
                type="text"
                required
                value={galTitle}
                onChange={(e) => setGalTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="gal-code" className="block text-xs font-bold text-slate-700 mb-1">
                  Kode Arsip
                </label>
                <input
                  id="gal-code"
                  type="text"
                  value={galArchiveCode}
                  onChange={(e) => setGalArchiveCode(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono"
                />
              </div>
              <div>
                <label htmlFor="gal-author" className="block text-xs font-bold text-slate-700 mb-1">
                  Kurator
                </label>
                <input
                  id="gal-author"
                  type="text"
                  value={galAuthor}
                  onChange={(e) => setGalAuthor(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                />
              </div>
            </div>
            <div>
              <label htmlFor="gal-medium" className="block text-xs font-bold text-slate-700 mb-1">
                Medium Karya
              </label>
              <input
                id="gal-medium"
                type="text"
                value={galMedium}
                onChange={(e) => setGalMedium(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>
            <div>
              <label htmlFor="gal-image" className="block text-xs font-bold text-slate-700 mb-1">
                URL Gambar
              </label>
              <input
                id="gal-image"
                type="text"
                value={galImage}
                onChange={(e) => setGalImage(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>
            <div>
              <label htmlFor="gal-desc" className="block text-xs font-bold text-slate-700 mb-1">
                Deskripsi Karya
              </label>
              <textarea
                id="gal-desc"
                rows={3}
                required
                value={galDesc}
                onChange={(e) => setGalDesc(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <MultiPageEditor
              textareaId="gal-p1"
              label="Halaman Uraian Kuratorial Galeri Seni (Multi-Halaman)"
              pages={galPages}
              onChange={setGalPages}
              rows={4}
              placeholder="Tuliskan isi halaman uraian kuratorial Galeri Seni..."
            />
            <div className="flex items-center justify-end gap-2">
              {editGalId !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setEditGalId(null);
                    setGalTitle('');
                    setGalDesc('');
                    setGalPages(['']);
                  }}
                  className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
              )}
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#141888] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-amber-300" />
                <span>{editGalId !== null ? 'Perbarui Karya' : 'Tambah Karya Galeri'}</span>
              </button>
            </div>
          </form>

          <div className="lg:col-span-7 space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
            {galeriArtworks.map((art, idx) => (
              <div
                key={art.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-slate-200">
                    <ResilientImage
                      src={art.image}
                      alt={art.title}
                      fallbackLabel={art.archiveCode}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono font-bold text-[#141888]">
                      {art.blogNumberLabel} · {art.archiveCode} · {getGaleriPagesList(art).length} Halaman
                    </p>
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {art.title}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <ReorderOrderControls
                    itemLabel={art.title}
                    canMoveUp={idx > 0}
                    canMoveDown={idx < galeriArtworks.length - 1}
                    onMoveUp={() => onReorderGaleriArtwork(art.id, 'up')}
                    onMoveDown={() => onReorderGaleriArtwork(art.id, 'down')}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setEditGalId(art.id);
                      setGalTitle(art.title);
                      setGalImage(art.image);
                      setGalMedium(art.medium);
                      setGalArchiveCode(art.archiveCode);
                      setGalAuthor(art.author);
                      setGalDesc(art.description);
                      setGalPages(getGaleriPagesList(art));
                    }}
                    aria-label={`Edit galeri ${art.title}`}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#141888] flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteGaleriArtwork(art.id)}
                    aria-label={`Hapus galeri ${art.title}`}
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
      )}

      {/* SUBTAB 3: PETA SEPHIROT BLOGS */}
      {subTab === 'sephirot' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveSephirot}
            className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3"
          >
            <h3 className="font-serif text-base font-bold text-slate-900">
              {editSepId !== null ? 'Edit Blog Peta Sephirot' : 'Tambah Blog Peta Sephirot'}
            </h3>
            <div>
              <label htmlFor="sep-title" className="block text-xs font-bold text-slate-700 mb-1">
                Judul Konsep Blog Sephirot
              </label>
              <input
                id="sep-title"
                type="text"
                required
                value={sepTitle}
                onChange={(e) => setSepTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="sep-code" className="block text-xs font-bold text-slate-700 mb-1">
                  Kode Blog
                </label>
                <input
                  id="sep-code"
                  type="text"
                  value={sepCode}
                  onChange={(e) => setSepCode(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono"
                />
              </div>
              <div>
                <label htmlFor="sep-scope" className="block text-xs font-bold text-slate-700 mb-1">
                  Cakupan Sephirot
                </label>
                <input
                  id="sep-scope"
                  type="text"
                  value={sepScope}
                  onChange={(e) => setSepScope(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="sep-pillar" className="block text-xs font-bold text-slate-700 mb-1">
                  Pilar
                </label>
                <input
                  id="sep-pillar"
                  type="text"
                  value={sepPillar}
                  onChange={(e) => setSepPillar(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                />
              </div>
              <div>
                <label htmlFor="sep-author" className="block text-xs font-bold text-slate-700 mb-1">
                  Penulis
                </label>
                <input
                  id="sep-author"
                  type="text"
                  value={sepAuthor}
                  onChange={(e) => setSepAuthor(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                />
              </div>
            </div>
            <div>
              <label htmlFor="sep-image" className="block text-xs font-bold text-slate-700 mb-1">
                URL Gambar
              </label>
              <input
                id="sep-image"
                type="text"
                value={sepImage}
                onChange={(e) => setSepImage(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>
            <div>
              <label htmlFor="sep-meaning" className="block text-xs font-bold text-slate-700 mb-1">
                Makna Esoteris Inti
              </label>
              <input
                id="sep-meaning"
                type="text"
                value={sepMeaning}
                onChange={(e) => setSepMeaning(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>
            <div>
              <label htmlFor="sep-summary" className="block text-xs font-bold text-slate-700 mb-1">
                Ringkasan Blog
              </label>
              <textarea
                id="sep-summary"
                rows={3}
                required
                value={sepSummary}
                onChange={(e) => setSepSummary(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <MultiPageEditor
              textareaId="sep-p1"
              theme="purple"
              label="Isi Halaman Kajian Peta Sephirot (Multi-Halaman)"
              pages={sepPages}
              onChange={setSepPages}
              rows={4}
              placeholder="Tuliskan isi halaman kajian Peta Sephirot..."
            />
            <div className="flex items-center justify-end gap-2">
              {editSepId !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setEditSepId(null);
                    setSepTitle('');
                    setSepSummary('');
                    setSepMeaning('');
                    setSepPages(['']);
                  }}
                  className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
              )}
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#5B21B6] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-amber-300" />
                <span>{editSepId !== null ? 'Perbarui Blog Sephirot' : 'Tambah Blog Sephirot'}</span>
              </button>
            </div>
          </form>

          <div className="lg:col-span-7 space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
            {sephirotBlogs.map((blog, idx) => (
              <div
                key={blog.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-slate-200">
                    <ResilientImage
                      src={blog.image}
                      alt={blog.title}
                      fallbackLabel={blog.code}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono font-bold text-[#5B21B6]">
                      {blog.blogNumberLabel} · {blog.sephirotScope} · {getSephirotPagesList(blog).length} Halaman
                    </p>
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {blog.title}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <ReorderOrderControls
                    itemLabel={blog.title}
                    canMoveUp={idx > 0}
                    canMoveDown={idx < sephirotBlogs.length - 1}
                    onMoveUp={() => onReorderSephirotBlog(blog.id, 'up')}
                    onMoveDown={() => onReorderSephirotBlog(blog.id, 'down')}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setEditSepId(blog.id);
                      setSepCode(blog.code);
                      setSepScope(blog.sephirotScope);
                      setSepPillar(blog.pillar || '');
                      setSepMeaning(blog.esotericMeaning || '');
                      setSepTitle(blog.title);
                      setSepAuthor(blog.author);
                      setSepImage(blog.image);
                      setSepSummary(blog.summary);
                      setSepPages(getSephirotPagesList(blog));
                    }}
                    aria-label={`Edit sephirot ${blog.title}`}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#141888] flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteSephirotBlog(blog.id)}
                    aria-label={`Hapus sephirot ${blog.title}`}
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
      )}

      {/* SUBTAB 4: WEB REFLEKSI & HEALING SANCTUM */}
      {subTab === 'web-refleksi' && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <button
              type="button"
              onClick={() => setWebSubTab('artikel')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                webSubTab === 'artikel'
                  ? 'bg-[#0B1942] text-amber-200'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Artikel Web Refleksi ({webRefleksiItems.length})
            </button>
            <button
              type="button"
              onClick={() => setWebSubTab('healing')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                webSubTab === 'healing'
                  ? 'bg-[#0B1942] text-amber-200'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Healing Sanctuary / Pemulihan Batin ({healingSanctumItems.length})
            </button>
          </div>

          {webSubTab === 'artikel' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleSaveWebRefleksi}
                className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3"
              >
                <h3 className="font-serif text-base font-bold text-slate-900">
                  {editRefId !== null ? 'Edit Artikel Web Refleksi' : 'Tambah Artikel Web Refleksi'}
                </h3>
                <div>
                  <label htmlFor="ref-title" className="block text-xs font-bold text-slate-700 mb-1">
                    Judul Artikel Refleksi
                  </label>
                  <input
                    id="ref-title"
                    type="text"
                    required
                    value={refTitle}
                    onChange={(e) => setRefTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label htmlFor="ref-code" className="block text-xs font-bold text-slate-700 mb-1">
                      Kode Arsip
                    </label>
                    <input
                      id="ref-code"
                      type="text"
                      value={refCode}
                      onChange={(e) => setRefCode(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label htmlFor="ref-author" className="block text-xs font-bold text-slate-700 mb-1">
                      Penulis
                    </label>
                    <input
                      id="ref-author"
                      type="text"
                      value={refAuthor}
                      onChange={(e) => setRefAuthor(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="ref-sub" className="block text-xs font-bold text-slate-700 mb-1">
                    Subjudul / Narasi Singkat
                  </label>
                  <input
                    id="ref-sub"
                    type="text"
                    value={refSubtitle}
                    onChange={(e) => setRefSubtitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                </div>
                <div>
                  <label htmlFor="ref-img" className="block text-xs font-bold text-slate-700 mb-1">
                    URL Gambar Sampul
                  </label>
                  <input
                    id="ref-img"
                    type="text"
                    value={refImage}
                    onChange={(e) => setRefImage(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                </div>
                <div>
                  <label htmlFor="ref-sum" className="block text-xs font-bold text-slate-700 mb-1">
                    Ringkasan / Kutipan Pembuka
                  </label>
                  <textarea
                    id="ref-sum"
                    rows={3}
                    required
                    value={refSummary}
                    onChange={(e) => setRefSummary(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                  />
                </div>
                <MultiPageEditor
                  textareaId="ref-p1"
                  label="Isi Halaman Refleksi (Multi-Halaman)"
                  pages={refPages}
                  onChange={setRefPages}
                  rows={4}
                  placeholder="Tuliskan isi halaman refleksi..."
                />
                <div className="flex items-center justify-end gap-2">
                  {editRefId !== null && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditRefId(null);
                        setRefTitle('');
                        setRefSummary('');
                        setRefPages(['']);
                      }}
                      className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold cursor-pointer"
                    >
                      Batal
                    </button>
                  )}
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#141888] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-amber-300" />
                    <span>{editRefId !== null ? 'Perbarui Artikel' : 'Tambah Artikel Refleksi'}</span>
                  </button>
                </div>
              </form>

              <div className="lg:col-span-7 space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                {webRefleksiItems.map((art, idx) => (
                  <div
                    key={art.id}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-slate-200">
                        <ResilientImage
                          src={art.image}
                          alt={art.title}
                          fallbackLabel={art.code}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono font-bold text-[#141888]">
                          {art.blogNumberLabel} · {art.code} · {getWebRefleksiPagesList(art).length} Halaman
                        </p>
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {art.title}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <ReorderOrderControls
                        itemLabel={art.title}
                        canMoveUp={idx > 0}
                        canMoveDown={idx < webRefleksiItems.length - 1}
                        onMoveUp={() => onReorderWebRefleksiArticle(art.id, 'up')}
                        onMoveDown={() => onReorderWebRefleksiArticle(art.id, 'down')}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setEditRefId(art.id);
                          setRefCode(art.code);
                          setRefTitle(art.title);
                          setRefSubtitle(art.subtitle);
                          setRefAuthor(art.author);
                          setRefImage(art.image);
                          setRefSummary(art.summary);
                          setRefPages(getWebRefleksiPagesList(art));
                        }}
                        aria-label={`Edit artikel refleksi ${art.title}`}
                        className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#141888] flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteWebRefleksiArticle(art.id)}
                        aria-label={`Hapus artikel refleksi ${art.title}`}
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
          )}

          {webSubTab === 'healing' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleSaveHealing}
                className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3"
              >
                <h3 className="font-serif text-base font-bold text-slate-900">
                  {editHealId !== null ? 'Edit Healing Sanctuary' : 'Tambah Healing Sanctuary'}
                </h3>
                <div>
                  <label htmlFor="heal-title" className="block text-xs font-bold text-slate-700 mb-1">
                    Judul Panduan Pemulihan
                  </label>
                  <input
                    id="heal-title"
                    type="text"
                    required
                    value={healTitle}
                    onChange={(e) => setHealTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label htmlFor="heal-code" className="block text-xs font-bold text-slate-700 mb-1">
                      Kode Arsip
                    </label>
                    <input
                      id="heal-code"
                      type="text"
                      value={healCode}
                      onChange={(e) => setHealCode(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label htmlFor="heal-author" className="block text-xs font-bold text-slate-700 mb-1">
                      Pembimbing
                    </label>
                    <input
                      id="heal-author"
                      type="text"
                      value={healAuthor}
                      onChange={(e) => setHealAuthor(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="heal-sub" className="block text-xs font-bold text-slate-700 mb-1">
                    Subjudul
                  </label>
                  <input
                    id="heal-sub"
                    type="text"
                    value={healSubtitle}
                    onChange={(e) => setHealSubtitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                </div>
                <div>
                  <label htmlFor="heal-aff" className="block text-xs font-bold text-slate-700 mb-1">
                    Afirmasi / Kontemplasi
                  </label>
                  <input
                    id="heal-aff"
                    type="text"
                    value={healAffirmation}
                    onChange={(e) => setHealAffirmation(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                </div>
                <div>
                  <label htmlFor="heal-img" className="block text-xs font-bold text-slate-700 mb-1">
                    URL Gambar
                  </label>
                  <input
                    id="heal-img"
                    type="text"
                    value={healImage}
                    onChange={(e) => setHealImage(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                </div>
                <div>
                  <label htmlFor="heal-sum" className="block text-xs font-bold text-slate-700 mb-1">
                    Ringkasan Pemulihan
                  </label>
                  <textarea
                    id="heal-sum"
                    rows={3}
                    required
                    value={healSummary}
                    onChange={(e) => setHealSummary(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                  />
                </div>
                <MultiPageEditor
                  textareaId="heal-p1"
                  label="Isi Halaman Healing Sanctuary (Multi-Halaman)"
                  pages={healPages}
                  onChange={setHealPages}
                  rows={4}
                  placeholder="Tuliskan isi panduan pemulihan batin..."
                />
                <div className="flex items-center justify-end gap-2">
                  {editHealId !== null && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditHealId(null);
                        setHealTitle('');
                        setHealSummary('');
                        setHealPages(['']);
                      }}
                      className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold cursor-pointer"
                    >
                      Batal
                    </button>
                  )}
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#141888] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-amber-300" />
                    <span>{editHealId !== null ? 'Perbarui Sanctuary' : 'Tambah Healing Sanctuary'}</span>
                  </button>
                </div>
              </form>

              <div className="lg:col-span-7 space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                {healingSanctumItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-slate-200">
                        <ResilientImage
                          src={item.image}
                          alt={item.title}
                          fallbackLabel={item.code}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono font-bold text-[#141888]">
                          {item.healingLabel} · {item.code} · {getHealingSanctumPagesList(item).length} Halaman
                        </p>
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {item.title}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <ReorderOrderControls
                        itemLabel={item.title}
                        canMoveUp={idx > 0}
                        canMoveDown={idx < healingSanctumItems.length - 1}
                        onMoveUp={() => onReorderHealingSanctumItem(item.id, 'up')}
                        onMoveDown={() => onReorderHealingSanctumItem(item.id, 'down')}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setEditHealId(item.id);
                          setHealCode(item.code);
                          setHealTitle(item.title);
                          setHealSubtitle(item.subtitle);
                          setHealAuthor(item.author);
                          setHealImage(item.image);
                          setHealAffirmation(item.affirmation || '');
                          setHealSummary(item.summary);
                          setHealPages(getHealingSanctumPagesList(item));
                        }}
                        aria-label={`Edit healing ${item.title}`}
                        className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#141888] flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteHealingSanctumItem(item.id)}
                        aria-label={`Hapus healing ${item.title}`}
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
          )}
        </div>
      )}
    </div>
  );
};
