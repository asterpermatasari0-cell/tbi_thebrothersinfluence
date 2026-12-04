import React, { useState } from 'react';
import {
  KeyRound,
  Image as ImageIcon,
  Network,
  Edit3,
  Trash2,
  Send,
  ExternalLink,
} from 'lucide-react';
import {
  ASSET_IMAGES,
  GaleriSeniArtwork,
  KapsulWaktuFeatureDoc,
  KapsulWaktuSubmenuId,
  SephirotBlogEntry,
  getGaleriPagesList,
  getKapsulFeaturePagesList,
  getSephirotPagesList,
} from '../../utils/sanctumLogic';
import { ResilientImage } from '../ResilientImage';
import { MultiPageEditor } from './MultiPageEditor';

interface FounderKapsulPanelProps {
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
  onOpenPublicKapsul: (submenuId: KapsulWaktuSubmenuId) => void;
}

export const FounderKapsulPanel: React.FC<FounderKapsulPanelProps> = ({
  kapsulFeatures,
  galeriArtworks,
  sephirotBlogs,
  onUpsertKapsulFeature,
  onDeleteKapsulFeature,
  onUpsertGaleriArtwork,
  onDeleteGaleriArtwork,
  onUpsertSephirotBlog,
  onDeleteSephirotBlog,
  onOpenPublicKapsul,
}) => {
  const [subTab, setSubTab] = useState<'fitur' | 'galeri' | 'sephirot'>('fitur');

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

  return (
    <div className="luxury-card rounded-3xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <KeyRound className="w-5 h-5 text-amber-700 shrink-0" />
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-950">
              Manajemen Kapsul Waktu (Konseptual Blog, Galeri Seni &amp; Peta Sephirot)
            </h2>
            <p className="text-xs text-slate-600">
              Tambah, edit, atau hapus materi Kapsul Waktu. Perubahan langsung tampil pada katalog kartu dan ruang baca artikel multi-halaman.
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
            {kapsulFeatures.map((feat) => (
              <div
                key={feat.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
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
            {galeriArtworks.map((art) => (
              <div
                key={art.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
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
            {sephirotBlogs.map((blog) => (
              <div
                key={blog.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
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
    </div>
  );
};
