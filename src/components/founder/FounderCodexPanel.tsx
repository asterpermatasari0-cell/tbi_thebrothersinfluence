import React, { useEffect, useState } from 'react';
import { Layers, Save, Send, Edit3, Trash2, ExternalLink } from 'lucide-react';
import {
  ASSET_IMAGES,
  CodexBlogEntry,
  CodexVolume,
  CodexVolumeId,
  getCodexBlogPagesList,
  getCodexVolumePagesList,
  ReorderDirection,
} from '../../utils/sanctumLogic';
import { ResilientImage } from '../ResilientImage';
import { MultiPageEditor } from './MultiPageEditor';
import { ReorderOrderControls } from './ReorderOrderControls';

interface FounderCodexPanelProps {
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
  onOpenPublicCodex: (sectionId: CodexVolumeId | 'rak-blog-codex') => void;
}

const IMAGE_PRESETS = [
  { label: 'Profil', url: ASSET_IMAGES.profil },
  { label: 'Manuskrip', url: ASSET_IMAGES.blogManuscript },
  { label: 'Kosmos', url: ASSET_IMAGES.blogCosmos },
  { label: 'Kesadaran', url: ASSET_IMAGES.kesadaran },
  { label: 'Visi Misi', url: ASSET_IMAGES.visimisi },
  { label: 'Balai Baca', url: ASSET_IMAGES.blogReadingHall },
];

export const FounderCodexPanel: React.FC<FounderCodexPanelProps> = ({
  codexVolumes,
  codexBlogs,
  onUpdateCodexVolume,
  onReorderCodexVolume,
  onUpsertCodexBlog,
  onDeleteCodexBlog,
  onReorderCodexBlog,
  onOpenPublicCodex,
}) => {
  const [selectedVolId, setSelectedVolId] = useState<CodexVolumeId>('codex-01');
  const activeVol =
    codexVolumes.find((v) => v.id === selectedVolId) || codexVolumes[0];

  const [volTitle, setVolTitle] = useState(activeVol.title);
  const [volSubtitle, setVolSubtitle] = useState(activeVol.subtitle);
  const [volDomain, setVolDomain] = useState(activeVol.orbitDomain);
  const [volAccession, setVolAccession] = useState(activeVol.accession);
  const [volImage, setVolImage] = useState(activeVol.image);
  const [volSummary, setVolSummary] = useState(activeVol.summary);
  const [volPages, setVolPages] = useState<string[]>(() =>
    getCodexVolumePagesList(activeVol)
  );
  const [volAxiomsText, setVolAxiomsText] = useState(activeVol.axioms.join('\n'));
  const [volGuide, setVolGuide] = useState(activeVol.memberGuide);

  useEffect(() => {
    const v = codexVolumes.find((item) => item.id === selectedVolId);
    if (!v) return;
    setVolTitle(v.title);
    setVolSubtitle(v.subtitle);
    setVolDomain(v.orbitDomain);
    setVolAccession(v.accession);
    setVolImage(v.image);
    setVolSummary(v.summary);
    setVolPages(getCodexVolumePagesList(v));
    setVolAxiomsText(v.axioms.join('\n'));
    setVolGuide(v.memberGuide);
  }, [selectedVolId, codexVolumes]);

  const [editingBlogId, setEditingBlogId] = useState<number | null>(null);
  const [blogCodexCode, setBlogCodexCode] = useState('Codex 01');
  const [blogTitle, setBlogTitle] = useState('');
  const [blogAuthor, setBlogAuthor] = useState('');
  const [blogImage, setBlogImage] = useState<string>(ASSET_IMAGES.blogManuscript);
  const [blogPages, setBlogPages] = useState<string[]>(['']);

  const handleSaveVolume = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCodexVolume(selectedVolId, {
      title: volTitle,
      subtitle: volSubtitle,
      orbitDomain: volDomain,
      accession: volAccession,
      image: volImage,
      summary: volSummary,
      pages: volPages,
      axioms: volAxiomsText.split('\n').map((s) => s.trim()).filter(Boolean),
      chapters: activeVol.chapters,
      memberGuide: volGuide,
    });
  };

  const handleStartEditBlog = (entry: CodexBlogEntry) => {
    setEditingBlogId(entry.id);
    setBlogCodexCode(entry.codexCode);
    setBlogTitle(entry.title);
    setBlogAuthor(entry.author);
    setBlogImage(entry.image);
    setBlogPages(getCodexBlogPagesList(entry));
  };

  const resetBlogForm = () => {
    setEditingBlogId(null);
    setBlogCodexCode('Codex 01');
    setBlogTitle('');
    setBlogAuthor('');
    setBlogImage(ASSET_IMAGES.blogManuscript);
    setBlogPages(['']);
  };

  const handleSubmitBlog = (e: React.FormEvent) => {
    e.preventDefault();
    const firstPage = (blogPages[0] || '').trim();
    onUpsertCodexBlog({
      editId: editingBlogId,
      codexCode: blogCodexCode,
      title: blogTitle,
      author: blogAuthor,
      image: blogImage,
      content: firstPage,
      pages: blogPages,
    });
    if (blogTitle.trim() && blogAuthor.trim() && firstPage) {
      resetBlogForm();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left: Editor Volume Codex 01–06 */}
      <div className="lg:col-span-6 luxury-card rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-[#5B21B6]" />
            <div>
              <h2 className="font-serif text-lg font-bold text-slate-950">
                Editor 6 Volume Naskah Orbit Codex
              </h2>
              <p className="text-xs text-slate-500">
                Terhubung langsung ke katalog kartu dan ruang baca editorial Codex 01–06.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenPublicCodex(selectedVolId)}
            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#141888] flex items-center gap-1 cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Buka Publik</span>
          </button>
        </div>

        <div className="grid grid-cols-3 lg:grid-cols-6 gap-1.5">
          {codexVolumes.map((vol) => (
            <button
              key={vol.id}
              type="button"
              onClick={() => setSelectedVolId(vol.id)}
              className={`px-2.5 py-2 rounded-xl text-xs font-serif font-bold transition cursor-pointer ${
                selectedVolId === vol.id
                  ? 'bg-[#5B21B6] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {vol.code}
            </button>
          ))}
        </div>

        {/* Pengatur Urutan Tampil Volume Orbit Codex (Publik/Member) */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-serif font-bold uppercase tracking-wider text-[#0B1942]">
              Urutan Tampil Volume Orbit Codex ({codexVolumes.length} Volume)
            </p>
            <span className="text-[10px] font-semibold text-amber-800 bg-amber-50 border border-[#D4AF37]/40 px-2 py-0.5 rounded">
              Geser ^ / v
            </span>
          </div>
          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            {codexVolumes.map((vol, idx) => (
              <div
                key={`order-${vol.id}`}
                className={`px-3 py-2 rounded-xl border flex items-center justify-between gap-2 transition ${
                  selectedVolId === vol.id
                    ? 'bg-white border-[#5B21B6]/50 shadow-2xs'
                    : 'bg-white/80 border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedVolId(vol.id)}
                  className="flex items-center gap-2 min-w-0 text-left cursor-pointer"
                >
                  <span className="w-5 h-5 rounded-md bg-[#0B1942] text-[#D4AF37] text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-serif font-bold text-[#141888] shrink-0">
                    {vol.code}
                  </span>
                  <span className="text-xs text-slate-700 truncate">
                    — {vol.title}
                  </span>
                </button>
                <ReorderOrderControls
                  compact
                  itemLabel={`${vol.code} ${vol.title}`}
                  canMoveUp={idx > 0}
                  canMoveDown={idx < codexVolumes.length - 1}
                  onMoveUp={() => onReorderCodexVolume(vol.id, 'up')}
                  onMoveDown={() => onReorderCodexVolume(vol.id, 'down')}
                />
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSaveVolume} className="space-y-4">
          <div>
            <label
              htmlFor="codex-vol-title"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
            >
              Judul Volume ({activeVol.code})
            </label>
            <input
              id="codex-vol-title"
              type="text"
              required
              value={volTitle}
              onChange={(e) => setVolTitle(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="codex-vol-domain"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
              >
                Domain Orbit
              </label>
              <input
                id="codex-vol-domain"
                type="text"
                value={volDomain}
                onChange={(e) => setVolDomain(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900"
              />
            </div>
            <div>
              <label
                htmlFor="codex-vol-accession"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
              >
                Kode Aksesi
              </label>
              <input
                id="codex-vol-accession"
                type="text"
                value={volAccession}
                onChange={(e) => setVolAccession(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900 font-mono"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="codex-vol-subtitle"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
            >
              Subjudul Volume
            </label>
            <input
              id="codex-vol-subtitle"
              type="text"
              required
              value={volSubtitle}
              onChange={(e) => setVolSubtitle(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900"
            />
          </div>

          <div>
            <label
              htmlFor="codex-vol-image"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
            >
              URL Gambar Sampul
            </label>
            <input
              id="codex-vol-image"
              type="text"
              value={volImage}
              onChange={(e) => setVolImage(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800"
            />
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {IMAGE_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setVolImage(p.url)}
                  className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-[11px] font-semibold text-slate-700 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="codex-vol-summary"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
            >
              Ringkasan &amp; Hakikat Volume
            </label>
            <textarea
              id="codex-vol-summary"
              rows={3}
              required
              value={volSummary}
              onChange={(e) => setVolSummary(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900"
            />
          </div>

          <MultiPageEditor
            textareaId="codex-vol-pages"
            label="Halaman Naskah Codex (Multi-Halaman)"
            helperText="Setiap halaman pada daftar ini tersinkronisasi langsung dengan bab kajian pada ruang baca Volume Codex terkait."
            pages={volPages}
            onChange={setVolPages}
            rows={4}
            theme="purple"
            placeholder="Tuliskan isi halaman naskah Codex..."
            required
          />

          <div>
            <label
              htmlFor="codex-vol-axioms"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
            >
              Aksioma Inti (1 baris = 1 aksioma)
            </label>
            <textarea
              id="codex-vol-axioms"
              rows={3}
              value={volAxiomsText}
              onChange={(e) => setVolAxiomsText(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
            />
          </div>

          <div>
            <label
              htmlFor="codex-vol-guide"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
            >
              Panduan Membaca Anggota
            </label>
            <textarea
              id="codex-vol-guide"
              rows={2}
              value={volGuide}
              onChange={(e) => setVolGuide(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-[#5B21B6] hover:bg-[#141888] text-white text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Save className="w-4 h-4 text-amber-300" />
            <span>Simpan Perubahan {activeVol.code}</span>
          </button>
        </form>
      </div>

      {/* Right: CRUD Rak Blog Codex */}
      <div className="lg:col-span-6 luxury-card rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-lg font-bold text-slate-950">
              Rak Blog Codex (Tambah, Edit &amp; Hapus Anotasi)
            </h2>
            <p className="text-xs text-slate-500">
              Mengisi Halaman Depan Orbit Codex dan tab Kajian setiap Volume Codex.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenPublicCodex('rak-blog-codex')}
            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#141888] flex items-center gap-1 cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Lihat Rak Publik</span>
          </button>
        </div>

        <form onSubmit={handleSubmitBlog} className="space-y-3.5 bg-slate-50 border border-slate-200 rounded-2xl p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="cb-code"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
              >
                Lingkar Codex
              </label>
              <select
                id="cb-code"
                value={blogCodexCode}
                onChange={(e) => setBlogCodexCode(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-900"
              >
                {codexVolumes.map((v) => (
                  <option key={v.id} value={v.code}>
                    {v.code}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="cb-author"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
              >
                Penulis / Kurator
              </label>
              <input
                id="cb-author"
                type="text"
                required
                value={blogAuthor}
                onChange={(e) => setBlogAuthor(e.target.value)}
                placeholder="Dewan Pendiri TBI"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-900"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="cb-title"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
            >
              Judul Anotasi Codex
            </label>
            <input
              id="cb-title"
              type="text"
              required
              value={blogTitle}
              onChange={(e) => setBlogTitle(e.target.value)}
              placeholder="Tuliskan judul kajian Codex..."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-900"
            />
          </div>

          <div>
            <label
              htmlFor="cb-image"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
            >
              Gambar Sampul
            </label>
            <input
              id="cb-image"
              type="text"
              value={blogImage}
              onChange={(e) => setBlogImage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-800"
            />
          </div>

          <MultiPageEditor
            textareaId="cb-content"
            label="Halaman Naskah Artikel Codex (Multi-Halaman)"
            helperText="Gunakan + Tambah Halaman Selanjutnya untuk menambah halaman bacaan pada artikel/catatan Rak Blog Codex."
            pages={blogPages}
            onChange={setBlogPages}
            rows={4}
            placeholder="Uraian naskah dan catatan manuskrip Codex..."
            required
          />

          <div className="flex flex-wrap items-center justify-end gap-2">
            {editingBlogId !== null && (
              <button
                type="button"
                onClick={resetBlogForm}
                className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Batal Edit
              </button>
            )}
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#141888] hover:bg-[#0B0F4C] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {editingBlogId !== null
                  ? 'Perbarui Anotasi Codex'
                  : 'Tambah ke Rak Blog Codex'}
              </span>
            </button>
          </div>
        </form>

        <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Daftar Anotasi Rak Blog Codex ({codexBlogs.length})
          </p>
          {codexBlogs.map((entry, idx) => (
            <div
              key={entry.id}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-slate-200">
                  <ResilientImage
                    src={entry.image}
                    alt={entry.title}
                    fallbackLabel={entry.codexCode}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#5B21B6]">
                    {entry.codexCode} · {entry.author} · {getCodexBlogPagesList(entry).length} Halaman Naskah
                  </p>
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {entry.title}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <ReorderOrderControls
                  itemLabel={entry.title}
                  canMoveUp={idx > 0}
                  canMoveDown={idx < codexBlogs.length - 1}
                  onMoveUp={() => onReorderCodexBlog(entry.id, 'up')}
                  onMoveDown={() => onReorderCodexBlog(entry.id, 'down')}
                />
                <button
                  type="button"
                  onClick={() => handleStartEditBlog(entry)}
                  aria-label={`Edit anotasi ${entry.title}`}
                  className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#141888] flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteCodexBlog(entry.id)}
                  aria-label={`Hapus anotasi ${entry.title}`}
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
  );
};
