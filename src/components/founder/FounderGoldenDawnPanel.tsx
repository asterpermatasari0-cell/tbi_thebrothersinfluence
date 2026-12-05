import React, { useMemo, useState } from 'react';
import {
  Sun,
  Video,
  Sparkles,
  Edit3,
  Trash2,
  Send,
  ExternalLink,
} from 'lucide-react';
import {
  ASSET_IMAGES,
  GoldenDawnConceptBlogItem,
  GoldenDawnEnergiEmasPillar,
  GoldenDawnSubmenuId,
  GoldenDawnVideoRegistry,
  getEnergiEmasPagesList,
  getGoldenDawnItemPagesList,
  getGoldenDawnVideoPagesList,
  getVisibleGoldenDawnVideoEpisodes,
  ReorderDirection,
} from '../../utils/sanctumLogic';
import { ResilientImage } from '../ResilientImage';
import { MultiPageEditor } from './MultiPageEditor';
import { ReorderOrderControls } from './ReorderOrderControls';

interface FounderGoldenDawnPanelProps {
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
    pages?: string[];
    duration: string;
    category: string;
    thumbnail: string;
    keyTakeaways: string[];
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
    blogAuthor: string;
    blogPages?: string[];
  }) => void;
  onDeleteEnergiEmasPillar: (id: string) => void;
  onReorderEnergiEmasPillar: (pillarId: string, direction: ReorderDirection, visibleIds?: string[]) => void;
  onOpenPublicGoldenDawn: (submenuId: GoldenDawnSubmenuId) => void;
}

export const FounderGoldenDawnPanel: React.FC<FounderGoldenDawnPanelProps> = ({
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
  onOpenPublicGoldenDawn,
}) => {
  const [subTab, setSubTab] = useState<'items' | 'video' | 'energi'>('items');

  // 1. Golden Dawn Items state
  const [editGdId, setEditGdId] = useState<number | null>(null);
  const [gdCode, setGdCode] = useState('GD-BLOG-NEW.TBI.MMXXVI');
  const [gdCategory, setGdCategory] = useState('Golden Dawn · Materi Konsep Blog');
  const [gdImage, setGdImage] = useState<string>(ASSET_IMAGES.profil);
  const [gdTitle, setGdTitle] = useState('');
  const [gdAuthor, setGdAuthor] = useState('Dewan Pendiri TBI');
  const [gdDesc, setGdDesc] = useState('');
  const [gdPages, setGdPages] = useState<string[]>(['']);

  // 2. Media Video state
  const visibleVideos = useMemo(
    () => getVisibleGoldenDawnVideoEpisodes(videoRegistry),
    [videoRegistry]
  );
  const [videoSearchEp, setVideoSearchEp] = useState('');
  const [editEpNumber, setEditEpNumber] = useState<number | null>(null);
  const [vidTitle, setVidTitle] = useState('');
  const [vidCategory, setVidCategory] = useState('Seri I · Fondasi Apa Itu Golden Dawn');
  const [vidDuration, setVidDuration] = useState('16:00');
  const [vidThumb, setVidThumb] = useState<string>(ASSET_IMAGES.kesadaran);
  const [vidPages, setVidPages] = useState<string[]>(['']);
  const [vidTakeawaysText, setVidTakeawaysText] = useState('');

  // 3. Energi Emas state
  const [editEnergiId, setEditEnergiId] = useState<string | null>(null);
  const [eeTitle, setEeTitle] = useState('');
  const [eeSubtitle, setEeSubtitle] = useState('');
  const [eeImage, setEeImage] = useState<string>(ASSET_IMAGES.blogCosmos);
  const [eePages, setEePages] = useState<string[]>(['']);
  const [eePrinciplesText, setEePrinciplesText] = useState('');
  const [eeBlogTitle, setEeBlogTitle] = useState('');
  const [eeBlogPages, setEeBlogPages] = useState<string[]>(['']);
  const [eeBlogAuthor, setEeBlogAuthor] = useState('Dewan Pendiri TBI');

  const handleSaveGd = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPages = gdPages.map((p) => p.trim()).filter(Boolean);
    onUpsertGoldenDawnItem({
      editId: editGdId,
      code: gdCode,
      category: gdCategory,
      image: gdImage,
      title: gdTitle,
      description: gdDesc,
      author: gdAuthor,
      pages: cleanedPages,
      pdfTotalPages: Math.max(100, cleanedPages.length),
    });
    if (gdTitle.trim() && gdDesc.trim()) {
      setEditGdId(null);
      setGdTitle('');
      setGdDesc('');
      setGdPages(['']);
    }
  };

  const handleSaveVideo = (e: React.FormEvent) => {
    e.preventDefault();
    const firstDesc = (vidPages[0] || '').trim();
    onUpsertVideoItem({
      episodeNumber: editEpNumber,
      title: vidTitle,
      description: firstDesc,
      pages: vidPages,
      duration: vidDuration,
      category: vidCategory,
      thumbnail: vidThumb,
      keyTakeaways: vidTakeawaysText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    if (vidTitle.trim() && firstDesc) {
      setEditEpNumber(null);
      setVidTitle('');
      setVidPages(['']);
      setVidTakeawaysText('');
    }
  };

  const handleSaveEnergi = (e: React.FormEvent) => {
    e.preventDefault();
    const firstDesc = (eePages[0] || '').trim();
    const firstBlogDesc = (eeBlogPages[0] || '').trim();
    onUpsertEnergiEmasPillar({
      editId: editEnergiId,
      title: eeTitle,
      subtitle: eeSubtitle,
      image: eeImage,
      description: firstDesc,
      pages: eePages,
      corePrinciples: eePrinciplesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      blogTitle: eeBlogTitle,
      blogDescription: firstBlogDesc,
      blogAuthor: eeBlogAuthor,
      blogPages: eeBlogPages,
    });
    if (eeTitle.trim() && firstDesc) {
      setEditEnergiId(null);
      setEeTitle('');
      setEeSubtitle('');
      setEePages(['']);
      setEePrinciplesText('');
      setEeBlogTitle('');
      setEeBlogPages(['']);
    }
  };

  const filteredVideos = useMemo(() => {
    const q = videoSearchEp.trim().toLowerCase();
    if (!q) return visibleVideos.slice(0, 20);
    return visibleVideos
      .filter(
        (v) =>
          String(v.episodeNumber) === q ||
          v.title.toLowerCase().includes(q) ||
          v.category.toLowerCase().includes(q)
      )
      .slice(0, 24);
  }, [visibleVideos, videoSearchEp]);

  return (
    <div className="luxury-card rounded-3xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <Sun className="w-5 h-5 text-amber-600 shrink-0" />
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-950">
              Manajemen Golden Dawn (Konsep Blog, Media Video 1–100+ &amp; Energi Emas)
            </h2>
            <p className="text-xs text-slate-600">
              Kendali penuh Pendiri atas gambar, judul, deskripsi, episode Media Video, dan pilar Energi Emas.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            onOpenPublicGoldenDawn(
              subTab === 'video'
                ? 'media-video'
                : subTab === 'energi'
                ? 'energi-emas'
                : 'golden-dawn'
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
          onClick={() => setSubTab('items')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
            subTab === 'items'
              ? 'bg-[#141888] text-amber-300'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Sun className="w-3.5 h-3.5" />
          <span>Materi Konsep Blog ({goldenDawnItems.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('video')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
            subTab === 'video'
              ? 'bg-[#141888] text-amber-300'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Video className="w-3.5 h-3.5" />
          <span>Media Video ({visibleVideos.length} Aktif)</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('energi')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
            subTab === 'energi'
              ? 'bg-[#141888] text-amber-300'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Energi Emas ({energiEmasPillars.length} Pilar)</span>
        </button>
      </div>

      {/* SUBTAB 1: MATERI KONSEP BLOG GOLDEN DAWN */}
      {subTab === 'items' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveGd}
            className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3"
          >
            <h3 className="font-serif text-base font-bold text-slate-900">
              {editGdId !== null
                ? 'Edit Materi Golden Dawn'
                : 'Tambah Materi Konsep Blog Golden Dawn'}
            </h3>
            <div>
              <label htmlFor="gd-item-title" className="block text-xs font-bold text-slate-700 mb-1">
                Judul Materi Golden Dawn
              </label>
              <input
                id="gd-item-title"
                type="text"
                required
                value={gdTitle}
                onChange={(e) => setGdTitle(e.target.value)}
                placeholder="Mis. Golden Dawn VII — Cahaya Kedaulatan"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="gd-item-code" className="block text-xs font-bold text-slate-700 mb-1">
                  Kode Arsip
                </label>
                <input
                  id="gd-item-code"
                  type="text"
                  value={gdCode}
                  onChange={(e) => setGdCode(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono"
                />
              </div>
              <div>
                <label htmlFor="gd-item-author" className="block text-xs font-bold text-slate-700 mb-1">
                  Penulis
                </label>
                <input
                  id="gd-item-author"
                  type="text"
                  value={gdAuthor}
                  onChange={(e) => setGdAuthor(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                />
              </div>
            </div>
            <div>
              <label htmlFor="gd-item-cat" className="block text-xs font-bold text-slate-700 mb-1">
                Kategori Konsep Blog
              </label>
              <input
                id="gd-item-cat"
                type="text"
                value={gdCategory}
                onChange={(e) => setGdCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>
            <div>
              <label htmlFor="gd-item-img" className="block text-xs font-bold text-slate-700 mb-1">
                URL Gambar
              </label>
              <input
                id="gd-item-img"
                type="text"
                value={gdImage}
                onChange={(e) => setGdImage(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>
            <div>
              <label htmlFor="gd-item-desc" className="block text-xs font-bold text-slate-700 mb-1">
                Deskripsi Lengkap
              </label>
              <textarea
                id="gd-item-desc"
                rows={3}
                required
                value={gdDesc}
                onChange={(e) => setGdDesc(e.target.value)}
                placeholder="Tuliskan deskripsi konsep blog Golden Dawn..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <MultiPageEditor
              textareaId="gd-item-p1"
              theme="amber"
              label="Isi Halaman Kajian Materi Konsep Blog (Multi-Halaman)"
              pages={gdPages}
              onChange={setGdPages}
              rows={4}
              placeholder="Tuliskan isi halaman kajian Materi Konsep Blog..."
            />
            <div className="flex items-center justify-end gap-2">
              {editGdId !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setEditGdId(null);
                    setGdTitle('');
                    setGdDesc('');
                    setGdPages(['']);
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
                <span>{editGdId !== null ? 'Perbarui Materi' : 'Tambah Materi Golden Dawn'}</span>
              </button>
            </div>
          </form>

          <div className="lg:col-span-7 space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
            {goldenDawnItems.map((item, idx) => (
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
                    <p className="text-[11px] font-mono font-bold text-amber-800">
                      {item.code} · {item.author} · Total Halaman Kajian:{' '}
                      {getGoldenDawnItemPagesList(item).length}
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
                    canMoveDown={idx < goldenDawnItems.length - 1}
                    onMoveUp={() => onReorderGoldenDawnItem(item.id, 'up')}
                    onMoveDown={() => onReorderGoldenDawnItem(item.id, 'down')}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setEditGdId(item.id);
                      setGdCode(item.code);
                      setGdCategory(item.category);
                      setGdImage(item.image);
                      setGdTitle(item.title);
                      setGdAuthor(item.author);
                      setGdDesc(item.description);
                      setGdPages(getGoldenDawnItemPagesList(item));
                    }}
                    aria-label={`Edit golden dawn ${item.title}`}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#141888] flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteGoldenDawnItem(item.id)}
                    aria-label={`Hapus golden dawn ${item.title}`}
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

      {/* SUBTAB 2: MEDIA VIDEO 1-100+ */}
      {subTab === 'video' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveVideo}
            className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3"
          >
            <h3 className="font-serif text-base font-bold text-slate-900">
              {editEpNumber !== null
                ? `Edit Episode Media Video #${editEpNumber}`
                : 'Tambah Episode Media Video Baru'}
            </h3>
            <div>
              <label htmlFor="vid-title" className="block text-xs font-bold text-slate-700 mb-1">
                Judul Media Video
              </label>
              <input
                id="vid-title"
                type="text"
                required
                value={vidTitle}
                onChange={(e) => setVidTitle(e.target.value)}
                placeholder="Judul episode video..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="vid-cat" className="block text-xs font-bold text-slate-700 mb-1">
                  Seri / Kategori
                </label>
                <input
                  id="vid-cat"
                  type="text"
                  value={vidCategory}
                  onChange={(e) => setVidCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                />
              </div>
              <div>
                <label htmlFor="vid-dur" className="block text-xs font-bold text-slate-700 mb-1">
                  Durasi
                </label>
                <input
                  id="vid-dur"
                  type="text"
                  value={vidDuration}
                  onChange={(e) => setVidDuration(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono"
                />
              </div>
            </div>
            <div>
              <label htmlFor="vid-thumb" className="block text-xs font-bold text-slate-700 mb-1">
                URL Poster Thumbnail
              </label>
              <input
                id="vid-thumb"
                type="text"
                value={vidThumb}
                onChange={(e) => setVidThumb(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>
            <MultiPageEditor
              textareaId="vid-desc"
              theme="amber"
              label="Deskripsi & Catatan Episode Video (Multi-Halaman)"
              pages={vidPages}
              onChange={setVidPages}
              rows={4}
              placeholder="Uraian episode Media Video dan catatan pendalaman..."
              required
            />
            <div>
              <label htmlFor="vid-takeaways" className="block text-xs font-bold text-slate-700 mb-1">
                Poin Inti (1 baris = 1 poin)
              </label>
              <textarea
                id="vid-takeaways"
                rows={2}
                value={vidTakeawaysText}
                onChange={(e) => setVidTakeawaysText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>
            <div className="flex items-center justify-end gap-2">
              {editEpNumber !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setEditEpNumber(null);
                    setVidTitle('');
                    setVidPages(['']);
                    setVidTakeawaysText('');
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
                <span>{editEpNumber !== null ? 'Perbarui Episode' : 'Tambah Episode Video'}</span>
              </button>
            </div>
          </form>

          <div className="lg:col-span-7 space-y-3">
            <div>
              <label htmlFor="vid-search" className="sr-only">
                Cari nomor episode atau judul video
              </label>
              <input
                id="vid-search"
                type="search"
                value={videoSearchEp}
                onChange={(e) => setVideoSearchEp(e.target.value)}
                placeholder="Cari nomor episode (1–101) atau kata kunci judul..."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm"
              />
            </div>
            <div className="space-y-2 max-h-[440px] overflow-y-auto pr-1">
              {filteredVideos.map((vid, idx) => {
                const isSearchActive = Boolean(videoSearchEp.trim());
                const visibleEpSubset = isSearchActive
                  ? filteredVideos.map((v) => v.episodeNumber)
                  : undefined;
                const canMoveUp = isSearchActive
                  ? idx > 0
                  : vid.episodeNumber !== visibleVideos[0]?.episodeNumber;
                const canMoveDown = isSearchActive
                  ? idx < filteredVideos.length - 1
                  : vid.episodeNumber !==
                    visibleVideos[visibleVideos.length - 1]?.episodeNumber;

                return (
                  <div
                    key={vid.episodeNumber}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono font-bold text-amber-800">
                        Episode #{vid.episodeNumber} · {vid.duration} · {vid.category}
                      </p>
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {vid.title}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <ReorderOrderControls
                        itemLabel={`Episode #${vid.episodeNumber} ${vid.title}`}
                        canMoveUp={canMoveUp}
                        canMoveDown={canMoveDown}
                        onMoveUp={() =>
                          onReorderVideoEpisode(
                            vid.episodeNumber,
                            'up',
                            visibleEpSubset
                          )
                        }
                        onMoveDown={() =>
                          onReorderVideoEpisode(
                            vid.episodeNumber,
                            'down',
                            visibleEpSubset
                          )
                        }
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setEditEpNumber(vid.episodeNumber);
                          setVidTitle(vid.title);
                          setVidCategory(vid.category);
                          setVidDuration(vid.duration);
                          setVidThumb(vid.thumbnail);
                          setVidPages(getGoldenDawnVideoPagesList(vid));
                          setVidTakeawaysText(vid.keyTakeaways.join('\n'));
                        }}
                        aria-label={`Edit video episode ${vid.episodeNumber}`}
                        className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#141888] flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteVideoEpisode(vid.episodeNumber)}
                        aria-label={`Hapus video episode ${vid.episodeNumber}`}
                        className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-red-600 flex items-center gap-1 cursor-pointer"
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
      )}

      {/* SUBTAB 3: ENERGI EMAS */}
      {subTab === 'energi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveEnergi}
            className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3"
          >
            <h3 className="font-serif text-base font-bold text-slate-900">
              {editEnergiId ? 'Edit Pilar Energi Emas' : 'Tambah Pilar Energi Emas'}
            </h3>
            <div>
              <label htmlFor="ee-title" className="block text-xs font-bold text-slate-700 mb-1">
                Judul Pilar Energi Emas
              </label>
              <input
                id="ee-title"
                type="text"
                required
                value={eeTitle}
                onChange={(e) => setEeTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="ee-subtitle" className="block text-xs font-bold text-slate-700 mb-1">
                Subjudul Pilar
              </label>
              <input
                id="ee-subtitle"
                type="text"
                value={eeSubtitle}
                onChange={(e) => setEeSubtitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>
            <div>
              <label htmlFor="ee-image" className="block text-xs font-bold text-slate-700 mb-1">
                URL Gambar
              </label>
              <input
                id="ee-image"
                type="text"
                value={eeImage}
                onChange={(e) => setEeImage(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>
            <MultiPageEditor
              textareaId="ee-desc"
              theme="amber"
              label="Uraian Pilar Energi Emas (Multi-Halaman)"
              pages={eePages}
              onChange={setEePages}
              rows={4}
              placeholder="Uraian mendalam pilar Energi Emas..."
              required
            />
            <div>
              <label htmlFor="ee-principles" className="block text-xs font-bold text-slate-700 mb-1">
                Prinsip Inti (1 baris = 1 poin)
              </label>
              <textarea
                id="ee-principles"
                rows={2}
                value={eePrinciplesText}
                onChange={(e) => setEePrinciplesText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="ee-blog-title" className="block text-xs font-bold text-slate-700 mb-1">
                  Judul Konsep Blog Pilar
                </label>
                <input
                  id="ee-blog-title"
                  type="text"
                  value={eeBlogTitle}
                  onChange={(e) => setEeBlogTitle(e.target.value)}
                  placeholder="Opsional..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                />
              </div>
              <div>
                <label htmlFor="ee-blog-author" className="block text-xs font-bold text-slate-700 mb-1">
                  Penulis Konsep Blog
                </label>
                <input
                  id="ee-blog-author"
                  type="text"
                  value={eeBlogAuthor}
                  onChange={(e) => setEeBlogAuthor(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                />
              </div>
            </div>
            <MultiPageEditor
              textareaId="ee-blog-pages"
              theme="amber"
              label="Halaman Esai Kajian Pilar Energi Emas (Multi-Halaman)"
              pages={eeBlogPages}
              onChange={setEeBlogPages}
              rows={3}
              placeholder="Isi halaman kajian esai pilar Energi Emas ini..."
            />
            <div className="flex items-center justify-end gap-2">
              {editEnergiId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditEnergiId(null);
                    setEeTitle('');
                    setEeSubtitle('');
                    setEePages(['']);
                    setEePrinciplesText('');
                    setEeBlogTitle('');
                    setEeBlogPages(['']);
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
                <span>{editEnergiId ? 'Perbarui Pilar' : 'Tambah Pilar Energi Emas'}</span>
              </button>
            </div>
          </form>

          <div className="lg:col-span-7 space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
            {energiEmasPillars.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-mono font-bold text-amber-800">
                    {pillar.orderLabel} · {pillar.code} · Total Halaman Kajian:{' '}
                    {getEnergiEmasPagesList(pillar).length}
                  </p>
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {pillar.title}
                  </p>
                  <p className="text-[11px] text-slate-600 truncate">
                    {pillar.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <ReorderOrderControls
                    itemLabel={pillar.title}
                    canMoveUp={idx > 0}
                    canMoveDown={idx < energiEmasPillars.length - 1}
                    onMoveUp={() => onReorderEnergiEmasPillar(pillar.id, 'up')}
                    onMoveDown={() => onReorderEnergiEmasPillar(pillar.id, 'down')}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setEditEnergiId(pillar.id);
                      setEeTitle(pillar.title);
                      setEeSubtitle(pillar.subtitle);
                      setEeImage(pillar.image);
                      setEePages(getEnergiEmasPagesList(pillar));
                      setEePrinciplesText(pillar.corePrinciples.join('\n'));
                      setEeBlogTitle(pillar.blogItem.title);
                      setEeBlogPages(getGoldenDawnItemPagesList(pillar.blogItem));
                      setEeBlogAuthor(pillar.blogItem.author);
                    }}
                    aria-label={`Edit energi emas ${pillar.title}`}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#141888] flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteEnergiEmasPillar(pillar.id)}
                    aria-label={`Hapus energi emas ${pillar.title}`}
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
