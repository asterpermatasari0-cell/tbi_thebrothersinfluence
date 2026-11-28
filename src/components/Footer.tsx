import React, { useState, useEffect, useRef } from 'react';
import {
  PenTool,
  BookPlus,
  ShieldCheck,
  Sparkles,
  ChevronUp,
  LifeBuoy,
  Mail,
  FilePenLine,
  Globe,
  Languages,
  Shield,
  Scale,
  Receipt,
  Orbit,
  KeyRound,
  Sun,
  Crown,
} from 'lucide-react';
import {
  SiteLanguage,
  SITE_LANGUAGES,
  LegalPolicyKey,
  ActionModalKey,
  MainViewMode,
} from '../utils/sanctumLogic';

interface FooterProps {
  onSwitchView: (view: MainViewMode) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenBlogPublisher: () => void;
  onOpenActionModal: (action: ActionModalKey) => void;
  onOpenLegalPolicy: (policy: LegalPolicyKey) => void;
  activeLanguage: SiteLanguage;
  onChangeLanguage: (lang: SiteLanguage) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSwitchView,
  onNavigateSection,
  onOpenBlogPublisher,
  onOpenActionModal,
  onOpenLegalPolicy,
  activeLanguage,
  onChangeLanguage,
}) => {
  const [openMenu, setOpenMenu] = useState<
    'penglihatan' | 'bantuan' | 'bahasa' | null
  >(null);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    onNavigateSection(sectionId);
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-14 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Footer 4-Column Grid: Pusat Bantuan (Kiri) | Struktur Halaman Utama | Submenu Penglihatan (Kanan) | Kontrol Pendiri */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 pb-10 border-b border-slate-200">
          {/* 1. Sebelah Kiri Struktur Halaman Utama: Pusat Bantuan */}
          <div>
            <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-[#5B21B6] mb-4 flex items-center gap-1.5">
              <LifeBuoy className="w-3.5 h-3.5 text-[#5B21B6]" />
              <span>Pusat Bantuan</span>
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 font-medium">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenActionModal('hubungi-kami')}
                  className="hover:text-[#141888] transition flex items-center gap-2 cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5 text-[#141888]" />
                  <span>Hubungi kami</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenActionModal('sarankan-edit')}
                  className="hover:text-[#141888] transition flex items-center gap-2 cursor-pointer"
                >
                  <FilePenLine className="w-3.5 h-3.5 text-[#5B21B6]" />
                  <span>Menyarankan Pengeditan</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenActionModal('tambah-buku')}
                  className="hover:text-[#141888] transition flex items-center gap-2 cursor-pointer"
                >
                  <BookPlus className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>Tambahkan Buku</span>
                </button>
              </li>
            </ul>
          </div>

          {/* 2. Struktur Halaman Utama & Modul Sanctum */}
          <div>
            <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-[#141888] mb-4">
              Struktur Halaman &amp; Modul
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 font-medium">
              <li>
                <a
                  href="#beranda-utama"
                  onClick={(e) => handleLinkClick(e, 'beranda-utama')}
                  className="hover:text-[#141888] font-bold text-slate-900 transition"
                >
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="#profil-perpustakaan"
                  onClick={(e) => handleLinkClick(e, 'profil-perpustakaan')}
                  className="hover:text-[#141888] transition"
                >
                  Profil Perpustakaan
                </a>
              </li>
              <li>
                <a
                  href="#program-online"
                  onClick={(e) => handleLinkClick(e, 'program-online')}
                  className="hover:text-[#141888] transition"
                >
                  Program Online (4 Blog PDF / Hal)
                </a>
              </li>
              <li>
                <a
                  href="#program-kesadaran"
                  onClick={(e) => handleLinkClick(e, 'program-kesadaran')}
                  className="hover:text-[#5B21B6] transition"
                >
                  Program Kesadaran (4 Blog PDF / Hal)
                </a>
              </li>
              <li>
                <a
                  href="#visi-misi"
                  onClick={(e) => handleLinkClick(e, 'visi-misi')}
                  className="hover:text-[#141888] transition"
                >
                  Visi dan Misi
                </a>
              </li>
              <li className="pt-2 border-t border-slate-200/80">
                <button
                  type="button"
                  onClick={() => onSwitchView('codex')}
                  className="hover:text-[#5B21B6] transition flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <Orbit className="w-3.5 h-3.5 text-[#5B21B6]" />
                  <span>Orbit Codex</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSwitchView('kapsul-waktu')}
                  className="hover:text-[#141888] transition flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>Kapsul Waktu</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSwitchView('golden-dawn')}
                  className="hover:text-[#141888] transition flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <Sun className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>Golden Dawn</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSwitchView('donatur-abadi')}
                  className="hover:text-[#141888] transition flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <Crown className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>Donatur Abadi</span>
                </button>
              </li>
            </ul>
          </div>

          {/* 3. Sebelah Kanan Struktur Halaman Utama: Submenu Penglihatan */}
          <div>
            <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-[#141888] mb-4 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
              <span>Penglihatan</span>
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 font-medium">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenActionModal('sukarelawan')}
                  className="hover:text-[#141888] transition text-left cursor-pointer"
                >
                  Sukarelawan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenActionModal('mitra')}
                  className="hover:text-[#141888] transition text-left cursor-pointer"
                >
                  Bermitra dengan Kami
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenActionModal('menyumbangkan')}
                  className="hover:text-[#141888] transition text-left cursor-pointer"
                >
                  Menyumbangkan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenActionModal('membantu')}
                  className="hover:text-[#141888] transition text-left cursor-pointer"
                >
                  Membantu
                </button>
              </li>
            </ul>
          </div>

          {/* 4. Kontrol Pendiri */}
          <div>
            <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-[#141888] mb-4">
              Kontrol Pendiri
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={onOpenBlogPublisher}
                  className="hover:text-[#141888] transition flex items-center gap-1.5 font-medium cursor-pointer"
                >
                  <PenTool className="w-3.5 h-3.5 text-[#5B21B6]" /> Kelola Blog
                  Bacaan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenActionModal('tambah-buku')}
                  className="hover:text-[#141888] transition flex items-center gap-1.5 font-medium cursor-pointer"
                >
                  <BookPlus className="w-3.5 h-3.5 text-[#C59B27]" /> Tambahkan
                  Buku Koleksi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSwitchView('admin')}
                  className="text-[#141888] hover:underline flex items-center gap-1.5 font-bold cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Dasbor Pendiri (Admin)
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bahasa Situs Web & Tatanan Horizontal Dokumen Kepatuhan Resmi */}
        <div className="py-6 border-b border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Tatanan Horizontal = Kebijakan Privasi, Syarat & Ketentuan, Kebijakan Pengembalian Dana */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-6 text-xs sm:text-sm font-semibold">
            <button
              type="button"
              onClick={() => onOpenLegalPolicy('privasi')}
              className="text-slate-700 hover:text-[#141888] flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5 text-[#141888]" />
              <span>Kebijakan Privasi The Brothers Influence</span>
            </button>
            <span aria-hidden="true" className="hidden sm:inline text-slate-300">
              ·
            </span>
            <button
              type="button"
              onClick={() => onOpenLegalPolicy('syarat')}
              className="text-slate-700 hover:text-[#5B21B6] flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Scale className="w-3.5 h-3.5 text-[#5B21B6]" />
              <span>Syarat &amp; Ketentuan</span>
            </button>
            <span aria-hidden="true" className="hidden sm:inline text-slate-300">
              ·
            </span>
            <button
              type="button"
              onClick={() => onOpenLegalPolicy('pengembalian')}
              className="text-slate-700 hover:text-[#C59B27] flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Receipt className="w-3.5 h-3.5 text-[#C59B27]" />
              <span>Kebijakan Pengembalian Dana</span>
            </button>
          </div>

          {/* Dropdown: Ubah Bahasa Situs Web */}
          <div
            ref={langMenuRef}
            className="relative"
            onMouseEnter={() => setOpenMenu('bahasa')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'bahasa'}
              onClick={() =>
                setOpenMenu((prev) => (prev === 'bahasa' ? null : 'bahasa'))
              }
              className="px-4 py-2 rounded-xl bg-white hover:bg-[#141888] hover:text-white border border-slate-200 text-xs sm:text-sm font-bold text-[#141888] flex items-center gap-2 transition whitespace-nowrap shrink-0 cursor-pointer shadow-2xs"
            >
              <Globe className="w-4 h-4" />
              <span>Ubah Bahasa Situs Web ({activeLanguage.shortName})</span>
              <ChevronUp className="w-4 h-4 opacity-70" />
            </button>

            <div
              className={`absolute right-0 bottom-full pb-2 w-64 z-50 transition-all duration-150 ${
                openMenu === 'bahasa'
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible translate-y-2 pointer-events-none'
              }`}
            >
              <div className="rounded-2xl bg-white border border-slate-200 shadow-[0_15px_40px_rgba(11,15,76,0.16)] p-2">
                <div className="px-3 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between">
                  <span className="text-xs font-serif font-bold uppercase tracking-widest text-[#141888]">
                    Pilih Bahasa Situs
                  </span>
                  <Languages className="w-3.5 h-3.5 text-[#C59B27]" />
                </div>
                <div className="grid grid-cols-1 gap-0.5 max-h-64 overflow-y-auto">
                  {SITE_LANGUAGES.map((lang) => {
                    const isActive = lang.code === activeLanguage.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onChangeLanguage(lang);
                        }}
                        className={`w-full text-left flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm transition cursor-pointer ${
                          isActive
                            ? 'bg-[#141888]/10 font-bold text-[#141888]'
                            : 'hover:bg-slate-50 font-medium text-slate-800 hover:text-[#141888]'
                        }`}
                      >
                        <span>{lang.name}</span>
                        <span className="text-xs text-slate-400">
                          {lang.nativeLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final Copyright & Palette Note */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            © 2026 The Brothers Influence (TBI). Seluruh Hak Cipta Literatur
            &amp; Kesadaran Dilindungi.
          </p>
          <div className="flex flex-wrap items-center gap-2 text-slate-600 font-medium">
            <span>Bahasa Aktif: {activeLanguage.name}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#141888] font-semibold">
              Luxury Royal Blue
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#5B21B6] font-semibold">Esoteric Depth</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-800 font-semibold">Pure White</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
