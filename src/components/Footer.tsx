/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
} from '../utils/sanctumLogic';

interface FooterProps {
  onOpenBlogPublisher: () => void;
  onOpenActionModal: (action: ActionModalKey) => void;
  onOpenLegalPolicy: (policy: LegalPolicyKey) => void;
  activeLanguage: SiteLanguage;
  onChangeLanguage: (lang: SiteLanguage) => void;
  onNavigateBeranda?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenBlogPublisher,
  onOpenActionModal,
  onOpenLegalPolicy,
  activeLanguage,
  onChangeLanguage,
  onNavigateBeranda,
}) => {
  const navigate = useNavigate();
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

  const handleBerandaHashClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    onNavigateBeranda?.();
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-14 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 pb-10 border-b border-slate-200">
          {/* 1. Pusat Bantuan */}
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

          {/* 2. Struktur Halaman & Modul */}
          <div>
            <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-[#141888] mb-4">
              Struktur Halaman &amp; Modul
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 font-medium">
              <li>
                <Link
                  to="/"
                  onClick={() => {
                    onNavigateBeranda?.();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#141888] font-bold text-slate-900 transition"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <a
                  href="#profil-perpustakaan"
                  onClick={(e) =>
                    handleBerandaHashClick(e, 'profil-perpustakaan')
                  }
                  className="hover:text-[#141888] transition"
                >
                  Profil Perpustakaan
                </a>
              </li>
              <li>
                <a
                  href="#program-online"
                  onClick={(e) => handleBerandaHashClick(e, 'program-online')}
                  className="hover:text-[#141888] transition"
                >
                  Program Online (Artikel Kajian)
                </a>
              </li>
              <li>
                <a
                  href="#program-kesadaran"
                  onClick={(e) =>
                    handleBerandaHashClick(e, 'program-kesadaran')
                  }
                  className="hover:text-[#5B21B6] transition"
                >
                  Program Kesadaran (Artikel Batin)
                </a>
              </li>
              <li>
                <a
                  href="#visi-misi"
                  onClick={(e) => handleBerandaHashClick(e, 'visi-misi')}
                  className="hover:text-[#141888] transition"
                >
                  Visi dan Misi
                </a>
              </li>
              <li className="pt-2 border-t border-slate-200/80">
                <Link
                  to="/member/orbit-codex"
                  className="hover:text-[#5B21B6] transition flex items-center gap-1.5"
                >
                  <Orbit className="w-3.5 h-3.5 text-[#5B21B6]" />
                  <span>Orbit Codex</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/member/kapsul-waktu"
                  className="hover:text-[#141888] transition flex items-center gap-1.5"
                >
                  <KeyRound className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>Kapsul Waktu</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/member/golden-dawn"
                  className="hover:text-[#141888] transition flex items-center gap-1.5"
                >
                  <Sun className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>Golden Dawn</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/member/donatur-abadi"
                  className="hover:text-[#141888] transition flex items-center gap-1.5"
                >
                  <Crown className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>Donatur Abadi</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Penglihatan */}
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
                <Link
                  to="/ruang-kendali-pendiri"
                  className="text-[#141888] hover:underline flex items-center gap-1.5 font-bold"
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Dasbor Pendiri (Admin)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bahasa Situs Web & Tatanan Dokumen Kepatuhan */}
        <div className="py-6 border-b border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-4">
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
