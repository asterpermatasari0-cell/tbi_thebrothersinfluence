import React, { useMemo, useState } from 'react';
import {
  Network,
  Search,
  ExternalLink,
  Sliders,
  ArrowRight,
  Layers,
  KeyRound,
  Sun,
  Crown,
  Landmark,
  Library,
} from 'lucide-react';
import {
  FounderAdminTab,
  MainViewMode,
  UnifiedContentModule,
  UnifiedEcosystemSnapshot,
  buildUnifiedContentIndex,
  filterUnifiedContent,
} from '../../utils/sanctumLogic';

interface FounderEcosystemPanelProps {
  snapshot: UnifiedEcosystemSnapshot;
  onSelectAdminTab: (tab: FounderAdminTab) => void;
  onNavigatePublicTarget: (view: MainViewMode, subTarget?: string) => void;
}

const MODULE_FILTERS: {
  id: 'semua' | UnifiedContentModule;
  label: string;
}[] = [
  { id: 'semua', label: 'Semua Modul' },
  { id: 'beranda', label: 'Beranda & Artikel' },
  { id: 'katalog', label: 'Katalog Literatur' },
  { id: 'codex', label: 'Orbit Codex' },
  { id: 'kapsul', label: 'Kapsul Waktu' },
  { id: 'golden-dawn', label: 'Golden Dawn' },
  { id: 'donatur', label: 'Donatur Abadi' },
];

export const FounderEcosystemPanel: React.FC<FounderEcosystemPanelProps> = ({
  snapshot,
  onSelectAdminTab,
  onNavigatePublicTarget,
}) => {
  const [moduleFilter, setModuleFilter] = useState<'semua' | UnifiedContentModule>('semua');
  const [query, setQuery] = useState('');

  const allRecords = useMemo(() => buildUnifiedContentIndex(snapshot), [snapshot]);
  const filtered = useMemo(
    () => filterUnifiedContent(allRecords, moduleFilter, query),
    [allRecords, moduleFilter, query]
  );

  const moduleBadgeStyle = (mod: UnifiedContentModule) => {
    switch (mod) {
      case 'beranda':
        return 'bg-indigo-50 text-[#141888] border-indigo-200';
      case 'katalog':
        return 'bg-sky-50 text-sky-900 border-sky-200';
      case 'codex':
        return 'bg-violet-50 text-[#5B21B6] border-violet-200';
      case 'kapsul':
        return 'bg-amber-50 text-amber-900 border-amber-200';
      case 'golden-dawn':
        return 'bg-yellow-50 text-amber-950 border-amber-300';
      case 'donatur':
        return 'bg-emerald-50 text-emerald-900 border-emerald-200';
    }
  };

  const moduleCards: {
    tab: FounderAdminTab;
    title: string;
    desc: string;
    countLabel: string;
    icon: React.ReactNode;
    publicView: MainViewMode;
  }[] = [
    {
      tab: 'beranda',
      title: 'Beranda & Katalog Literatur',
      desc: '4 Pilar Beranda, Artikel Blog Editorial & Katalog Buku',
      countLabel: `${snapshot.onlineBlogs.length} Blog · ${snapshot.libraryBooks.length} Buku`,
      icon: <Landmark className="w-4 h-4 text-[#141888]" />,
      publicView: 'public',
    },
    {
      tab: 'codex',
      title: 'Orbit Codex',
      desc: 'Codex 01–06 & Rak Blog Codex',
      countLabel: `${snapshot.codexVolumes.length} Volume · ${snapshot.codexBlogs.length} Anotasi`,
      icon: <Layers className="w-4 h-4 text-[#5B21B6]" />,
      publicView: 'codex',
    },
    {
      tab: 'kapsul',
      title: 'Kapsul Waktu',
      desc: 'Konseptual Blog, 10 Galeri Seni & 13 Peta Sephirot',
      countLabel: `${snapshot.kapsulFeatures.length} Fitur · ${snapshot.galeriArtworks.length} Galeri · ${snapshot.sephirotBlogs.length} Sephirot`,
      icon: <KeyRound className="w-4 h-4 text-amber-700" />,
      publicView: 'kapsul-waktu',
    },
    {
      tab: 'golden-dawn',
      title: 'Golden Dawn',
      desc: 'Konsep Blog, Media Video 1–100+ & Energi Emas',
      countLabel: `${snapshot.goldenDawnItems.length} Materi · ${snapshot.energiEmasPillars.length} Pilar Emas`,
      icon: <Sun className="w-4 h-4 text-amber-600" />,
      publicView: 'golden-dawn',
    },
    {
      tab: 'donatur',
      title: 'Donatur Abadi',
      desc: 'Profil Donatur, Donatur Naskah & Penutup Gerbang',
      countLabel: `${snapshot.endowmentDonors.length} Profil · ${snapshot.manuscriptDonors.length} Naskah`,
      icon: <Crown className="w-4 h-4 text-emerald-700" />,
      publicView: 'donatur-abadi',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Cross-Module Visual Flow */}
      <div className="luxury-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#141888]/10 text-[#141888] flex items-center justify-center shrink-0">
              <Network className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-950">
                Peta Keterhubungan &amp; Ekosistem Konten Sanctum TBI
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Dasbor ini terbuka untuk publik sebagai pusat transparansi arsip, sekaligus memberi Pendiri kendali penuh untuk menambah, mengubah, dan menghapus setiap materi di seluruh modul yang saling terhubung.
              </p>
            </div>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-xs font-mono font-bold text-[#141888] shrink-0">
            Total Terindeks: {allRecords.length} Entri Lintas Modul
          </div>
        </div>

        {/* 5 Connected Module Jump Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {moduleCards.map((card) => (
            <div
              key={card.tab}
              className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 flex flex-col justify-between gap-3 hover:border-[#141888]/40 transition"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    {card.icon}
                  </div>
                  <Library className="w-3.5 h-3.5 text-slate-300" />
                </div>
                <h3 className="font-serif text-sm font-bold text-slate-950">
                  {card.title}
                </h3>
                <p className="text-[11px] text-slate-600 leading-snug">{card.desc}</p>
                <p className="text-[11px] font-mono font-semibold text-[#141888]">
                  {card.countLabel}
                </p>
              </div>
              <div className="flex flex-col gap-1.5 pt-2 border-t border-slate-200/80">
                <button
                  type="button"
                  onClick={() => onSelectAdminTab(card.tab)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-[#141888] hover:bg-[#0B0F4C] text-white text-[11px] font-bold flex items-center justify-center gap-1 transition cursor-pointer"
                >
                  <Sliders className="w-3 h-3 text-amber-300" />
                  <span>Kelola Materi</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePublicTarget(card.publicView)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Halaman Publik</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Global Search & Cross-Link Explorer */}
      <div className="luxury-card rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-slate-950">
              Indeks Keterhubungan Seluruh Konten Situs Web
            </h3>
            <p className="text-xs text-slate-600">
              Telusuri kode arsip, judul kajian, naskah, atau keterkaitan antarmodul, lalu lompat langsung ke tampilan publik maupun panel editor Pendiri.
            </p>
          </div>
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <label htmlFor="ecosystem-search" className="sr-only">
              Cari konten lintas modul
            </label>
            <input
              id="ecosystem-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari judul, kode arsip, atau relasi modul..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#141888]/30"
            />
          </div>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Filter Modul Ekosistem"
        >
          {MODULE_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={moduleFilter === f.id}
              onClick={() => setModuleFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                moduleFilter === f.id
                  ? 'bg-[#141888] text-amber-300 shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center space-y-2">
            <p className="font-serif text-base font-bold text-slate-800">
              Tidak ada materi yang cocok dengan kata kunci tersebut
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setModuleFilter('semua');
              }}
              className="px-4 py-2 rounded-xl bg-[#141888] text-white text-xs font-bold cursor-pointer"
            >
              Tampilkan Semua Konten Terhubung
            </button>
          </div>
        ) : (
          <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span
                      className={`px-2 py-0.5 rounded-md border font-bold ${moduleBadgeStyle(
                        item.module
                      )}`}
                    >
                      {item.moduleLabel}
                    </span>
                    <span className="font-semibold text-slate-700">
                      {item.subLabel}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="font-mono text-slate-500">{item.code}</span>
                  </div>
                  <h4 className="font-serif text-sm sm:text-base font-bold text-slate-950 truncate">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 line-clamp-2">{item.summary}</p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[11px] text-slate-500">
                    <span className="font-semibold text-slate-700">Terhubung ke:</span>
                    {item.linkedRelations.map((rel, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700"
                      >
                        {rel}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigatePublicTarget(item.targetView, item.targetSubId)
                    }
                    className="px-3 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#141888] text-xs font-bold text-[#141888] flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Buka di Tampilan Publik</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectAdminTab(item.targetAdminTab)}
                    className="px-3 py-2 rounded-xl bg-[#141888] hover:bg-[#0B0F4C] text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <span>Kelola di Dasbor</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
