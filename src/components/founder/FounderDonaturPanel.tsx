import React, { useEffect, useState } from 'react';
import {
  Crown,
  ScrollText,
  Flame,
  Edit3,
  Trash2,
  Send,
  Save,
  ExternalLink,
} from 'lucide-react';
import {
  ASSET_IMAGES,
  ClosingTributeData,
  DonaturAbadiSubmenuId,
  DonorEndowmentTier,
  EternalEndowmentDonor,
  ManuscriptArchiveCategory,
  ManuscriptDonorEntry,
  getEndowmentDonorPagesList,
  getManuscriptDonorPagesList,
} from '../../utils/sanctumLogic';
import { MultiPageEditor } from './MultiPageEditor';

interface FounderDonaturPanelProps {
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
  onUpdateClosingTribute: (patch: Partial<ClosingTributeData>) => void;
  onOpenPublicDonatur: (submenuId: DonaturAbadiSubmenuId) => void;
}

const TIER_OPTIONS: DonorEndowmentTier[] = [
  'Pelindung Utama Lentera',
  'Wali Dana Abadi',
  'Penyokong Gerbang',
];

const MS_CATEGORIES: ManuscriptArchiveCategory[] = [
  'Naskah Filsafat & Kosmologi',
  'Manuskrip Hermeneutika',
  'Arsip Geometri Sakral',
  'Catatan Golden Dawn',
];

export const FounderDonaturPanel: React.FC<FounderDonaturPanelProps> = ({
  endowmentDonors,
  manuscriptDonors,
  closingTribute,
  onUpsertEndowmentDonor,
  onDeleteEndowmentDonor,
  onUpsertManuscriptDonor,
  onDeleteManuscriptDonor,
  onUpdateClosingTribute,
  onOpenPublicDonatur,
}) => {
  const [subTab, setSubTab] = useState<'profil' | 'naskah' | 'penutup'>('profil');

  // 1. Profil Donatur state
  const [editDonorId, setEditDonorId] = useState<number | null>(null);
  const [dName, setDName] = useState('');
  const [dRole, setDRole] = useState('Wali Dana Abadi Sanctum');
  const [dTier, setDTier] = useState<DonorEndowmentTier>('Wali Dana Abadi');
  const [dFund, setDFund] = useState('');
  const [dYear, setDYear] = useState('2026 – Abadi');
  const [dLegacy, setDLegacy] = useState('Dukungan Literasi & Beasiswa Abadi TBI');
  const [dPages, setDPages] = useState<string[]>(['']);
  const [dMotto, setDMotto] = useState('');
  const [dPortrait, setDPortrait] = useState<string>(ASSET_IMAGES.profil);

  // 2. Donatur Naskah state
  const [editMsId, setEditMsId] = useState<number | null>(null);
  const [mTitle, setMTitle] = useState('');
  const [mDonor, setMDonor] = useState('');
  const [mEra, setMEra] = useState('Koleksi Arsip Modern · 2026');
  const [mDate, setMDate] = useState('2026');
  const [mCategory, setMCategory] = useState<ManuscriptArchiveCategory>(
    'Naskah Filsafat & Kosmologi'
  );
  const [mCond, setMCond] = useState('Terkonservasi & Didigitalisasi Penuh');
  const [mSummary, setMSummary] = useState('');
  const [mCover, setMCover] = useState<string>(ASSET_IMAGES.blogManuscript);
  const [mPages, setMPages] = useState<string[]>(['']);

  // 3. Penutup state
  const [cTitle, setCTitle] = useState(closingTribute.title);
  const [cSubtitle, setCSubtitle] = useState(closingTribute.subtitle);
  const [cQuote, setCQuote] = useState(closingTribute.dedicationQuote);
  const [cParagraphsText, setCParagraphsText] = useState(
    closingTribute.tributeParagraphs.join('\n\n')
  );

  useEffect(() => {
    setCTitle(closingTribute.title);
    setCSubtitle(closingTribute.subtitle);
    setCQuote(closingTribute.dedicationQuote);
    setCParagraphsText(closingTribute.tributeParagraphs.join('\n\n'));
  }, [closingTribute]);

  const handleSaveDonor = (e: React.FormEvent) => {
    e.preventDefault();
    const firstBio = (dPages[0] || '').trim();
    onUpsertEndowmentDonor({
      editId: editDonorId,
      name: dName,
      titleRole: dRole,
      tier: dTier,
      endowmentFund: dFund,
      endowmentYear: dYear,
      legacyContribution: dLegacy,
      biography: firstBio,
      pages: dPages,
      motto: dMotto,
      milestones: [`${dYear}: Pendaftaran dana abadi untuk ${dFund}.`],
      portrait: dPortrait,
    });
    if (dName.trim() && dFund.trim() && firstBio) {
      setEditDonorId(null);
      setDName('');
      setDFund('');
      setDPages(['']);
      setDMotto('');
    }
  };

  const handleSaveMs = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPages = mPages.map((p) => p.trim()).filter(Boolean);
    onUpsertManuscriptDonor({
      editId: editMsId,
      manuscriptTitle: mTitle,
      donorName: mDonor,
      originEra: mEra,
      donatedDate: mDate,
      category: mCategory,
      conditionStatus: mCond,
      provenanceSummary: mSummary,
      restorationHistory: [`${mDate}: Verifikasi konservasi & katalogisasi di Sanctum TBI.`],
      coverImage: mCover,
      pages: cleanedPages,
      pdfTotalPages: Math.max(100, cleanedPages.length),
    });
    if (mTitle.trim() && mDonor.trim() && mSummary.trim()) {
      setEditMsId(null);
      setMTitle('');
      setMDonor('');
      setMSummary('');
      setMPages(['']);
    }
  };

  const handleSaveClosing = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateClosingTribute({
      title: cTitle,
      subtitle: cSubtitle,
      dedicationQuote: cQuote,
      tributeParagraphs: cParagraphsText
        .split('\n\n')
        .map((p) => p.trim())
        .filter(Boolean),
    });
  };

  return (
    <div className="luxury-card rounded-3xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <Crown className="w-5 h-5 text-emerald-700 shrink-0" />
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-950">
              Manajemen Donatur Abadi (Profil Donatur, Donatur Naskah &amp; Penutup)
            </h2>
            <p className="text-xs text-slate-600">
              Kelola riwayat dana abadi, hibah naskah langka, serta ucapan penghormatan bagi Penjaga Gerbang Lentera Esoteris.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            onOpenPublicDonatur(
              subTab === 'naskah'
                ? 'donatur-naskah'
                : subTab === 'penutup'
                ? 'penutup'
                : 'profil-donatur'
            )
          }
          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#141888] flex items-center gap-1.5 self-start cursor-pointer"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Buka Halaman Publik</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSubTab('profil')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
            subTab === 'profil'
              ? 'bg-[#141888] text-amber-300'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Crown className="w-3.5 h-3.5" />
          <span>Profil Donatur ({endowmentDonors.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('naskah')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
            subTab === 'naskah'
              ? 'bg-[#141888] text-amber-300'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <ScrollText className="w-3.5 h-3.5" />
          <span>Donatur Naskah ({manuscriptDonors.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('penutup')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
            subTab === 'penutup'
              ? 'bg-[#141888] text-amber-300'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Flame className="w-3.5 h-3.5" />
          <span>Penutup · Penjaga Gerbang</span>
        </button>
      </div>

      {/* SUBTAB 1: PROFIL DONATUR */}
      {subTab === 'profil' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveDonor}
            className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3"
          >
            <h3 className="font-serif text-base font-bold text-slate-900">
              {editDonorId !== null ? 'Edit Profil Donatur' : 'Tambah Profil Donatur Abadi'}
            </h3>
            <div>
              <label htmlFor="don-name" className="block text-xs font-bold text-slate-700 mb-1">
                Nama Donatur Abadi
              </label>
              <input
                id="don-name"
                type="text"
                required
                value={dName}
                onChange={(e) => setDName(e.target.value)}
                placeholder="Mis. Prof. R. Wijaya & Keluarga"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="don-tier" className="block text-xs font-bold text-slate-700 mb-1">
                  Tingkatan Donatur
                </label>
                <select
                  id="don-tier"
                  value={dTier}
                  onChange={(e) => setDTier(e.target.value as DonorEndowmentTier)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                >
                  {TIER_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="don-year" className="block text-xs font-bold text-slate-700 mb-1">
                  Tahun Dana Abadi
                </label>
                <input
                  id="don-year"
                  type="text"
                  value={dYear}
                  onChange={(e) => setDYear(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                />
              </div>
            </div>
            <div>
              <label htmlFor="don-role" className="block text-xs font-bold text-slate-700 mb-1">
                Jabatan Kehormatan
              </label>
              <input
                id="don-role"
                type="text"
                value={dRole}
                onChange={(e) => setDRole(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>
            <div>
              <label htmlFor="don-fund" className="block text-xs font-bold text-slate-700 mb-1">
                Nama Dana Abadi
              </label>
              <input
                id="don-fund"
                type="text"
                required
                value={dFund}
                onChange={(e) => setDFund(e.target.value)}
                placeholder="Dana Abadi Riset & Digitalisasi"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <MultiPageEditor
              textareaId="don-bio"
              label="Biografi & Kontribusi Donatur (Multi-Halaman)"
              pages={dPages}
              onChange={setDPages}
              rows={4}
              placeholder="Riwayat kontribusi dan biografi donatur abadi..."
              required
            />
            <div className="flex items-center justify-end gap-2">
              {editDonorId !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setEditDonorId(null);
                    setDName('');
                    setDFund('');
                    setDPages(['']);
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
                <span>{editDonorId !== null ? 'Perbarui Profil' : 'Tambah Profil Donatur'}</span>
              </button>
            </div>
          </form>

          <div className="lg:col-span-7 space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
            {endowmentDonors.map((d) => (
              <div
                key={d.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-mono font-bold text-amber-800">
                    {d.tier} · {d.endowmentYear} · Total Halaman Biografi:{' '}
                    {getEndowmentDonorPagesList(d).length}
                  </p>
                  <p className="text-xs font-bold text-slate-900 truncate">{d.name}</p>
                  <p className="text-[11px] text-slate-600 truncate">{d.endowmentFund}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditDonorId(d.id);
                      setDName(d.name);
                      setDRole(d.titleRole);
                      setDTier(d.tier);
                      setDFund(d.endowmentFund);
                      setDYear(d.endowmentYear);
                      setDLegacy(d.legacyContribution);
                      setDPages(getEndowmentDonorPagesList(d));
                      setDMotto(d.motto);
                      setDPortrait(d.portrait);
                    }}
                    aria-label={`Edit donatur ${d.name}`}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#141888] flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteEndowmentDonor(d.id)}
                    aria-label={`Hapus donatur ${d.name}`}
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

      {/* SUBTAB 2: DONATUR NASKAH */}
      {subTab === 'naskah' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveMs}
            className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3"
          >
            <h3 className="font-serif text-base font-bold text-slate-900">
              {editMsId !== null ? 'Edit Donatur Naskah' : 'Tambah Hibah Naskah Baru'}
            </h3>
            <div>
              <label htmlFor="ms-title" className="block text-xs font-bold text-slate-700 mb-1">
                Judul Naskah
              </label>
              <input
                id="ms-title"
                type="text"
                required
                value={mTitle}
                onChange={(e) => setMTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="ms-donor" className="block text-xs font-bold text-slate-700 mb-1">
                Nama Donatur Naskah
              </label>
              <input
                id="ms-donor"
                type="text"
                required
                value={mDonor}
                onChange={(e) => setMDonor(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="ms-cat" className="block text-xs font-bold text-slate-700 mb-1">
                  Kategori Arsip
                </label>
                <select
                  id="ms-cat"
                  value={mCategory}
                  onChange={(e) =>
                    setMCategory(e.target.value as ManuscriptArchiveCategory)
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                >
                  {MS_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="ms-era" className="block text-xs font-bold text-slate-700 mb-1">
                  Asal &amp; Masa
                </label>
                <input
                  id="ms-era"
                  type="text"
                  value={mEra}
                  onChange={(e) => setMEra(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                />
              </div>
            </div>
            <div>
              <label htmlFor="ms-summary" className="block text-xs font-bold text-slate-700 mb-1">
                Ringkasan Provenans
              </label>
              <textarea
                id="ms-summary"
                rows={3}
                required
                value={mSummary}
                onChange={(e) => setMSummary(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <MultiPageEditor
              textareaId="ms-p1"
              label="Halaman Isi Manuskrip (Multi-Halaman)"
              pages={mPages}
              onChange={setMPages}
              rows={4}
              placeholder="Tuliskan isi halaman kajian & transkrip manuskrip..."
            />
            <div className="flex items-center justify-end gap-2">
              {editMsId !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setEditMsId(null);
                    setMTitle('');
                    setMDonor('');
                    setMSummary('');
                    setMPages(['']);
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
                <span>{editMsId !== null ? 'Perbarui Naskah' : 'Tambah Donatur Naskah'}</span>
              </button>
            </div>
          </form>

          <div className="lg:col-span-7 space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
            {manuscriptDonors.map((ms) => (
              <div
                key={ms.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-mono font-bold text-[#141888]">
                    {ms.accessionCode} · Donatur: {ms.donorName} · Total Halaman Manuskrip:{' '}
                    {getManuscriptDonorPagesList(ms).length}
                  </p>
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {ms.manuscriptTitle}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditMsId(ms.id);
                      setMTitle(ms.manuscriptTitle);
                      setMDonor(ms.donorName);
                      setMEra(ms.originEra);
                      setMDate(ms.donatedDate);
                      setMCategory(ms.category);
                      setMCond(ms.conditionStatus);
                      setMSummary(ms.provenanceSummary);
                      setMCover(ms.coverImage);
                      setMPages(getManuscriptDonorPagesList(ms));
                    }}
                    aria-label={`Edit naskah ${ms.manuscriptTitle}`}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#141888] flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteManuscriptDonor(ms.id)}
                    aria-label={`Hapus naskah ${ms.manuscriptTitle}`}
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

      {/* SUBTAB 3: PENUTUP PENJAGA GERBANG */}
      {subTab === 'penutup' && (
        <form onSubmit={handleSaveClosing} className="space-y-4 max-w-3xl">
          <div>
            <label htmlFor="close-title" className="block text-xs font-bold text-slate-700 mb-1">
              Judul Utama Penutup
            </label>
            <input
              id="close-title"
              type="text"
              required
              value={cTitle}
              onChange={(e) => setCTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label htmlFor="close-sub" className="block text-xs font-bold text-slate-700 mb-1">
              Subjudul Penutup
            </label>
            <input
              id="close-sub"
              type="text"
              value={cSubtitle}
              onChange={(e) => setCSubtitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label htmlFor="close-quote" className="block text-xs font-bold text-slate-700 mb-1">
              Kutipan Dedikasi Lentera Esoteris
            </label>
            <textarea
              id="close-quote"
              rows={2}
              required
              value={cQuote}
              onChange={(e) => setCQuote(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label htmlFor="close-paras" className="block text-xs font-bold text-slate-700 mb-1">
              Paragraf Penghormatan (pisahkan dengan baris kosong)
            </label>
            <textarea
              id="close-paras"
              rows={6}
              value={cParagraphsText}
              onChange={(e) => setCParagraphsText(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#141888] hover:bg-[#0B0F4C] text-white text-sm font-bold flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4 text-amber-300" />
            <span>Simpan Perubahan Halaman Penutup</span>
          </button>
        </form>
      )}
    </div>
  );
};
