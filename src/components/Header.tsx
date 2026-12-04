/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Compass,
  ChevronDown,
  Landmark,
  BookOpenCheck,
  Eye,
  Flame,
  Library,
  Menu,
  X,
  Orbit,
  ScrollText,
  Sparkles,
  BookOpen,
  Layers,
  KeyRound,
  Image as ImageIcon,
  Network,
  Sun,
  Video,
  Crown,
  Award,
  LogOut,
  UserCheck,
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import {
  SiteLanguage,
  OrbitCodexSectionId,
  KapsulWaktuSubmenuId,
  GoldenDawnSubmenuId,
  DonaturAbadiSubmenuId,
  ORBIT_CODEX_SUBMENU,
  KAPSUL_WAKTU_SUBMENU,
  GOLDEN_DAWN_SUBMENU,
  DONATUR_ABADI_SUBMENU,
} from '../utils/sanctumLogic';

interface HeaderProps {
  activeLanguage: SiteLanguage;
  onNavigateBeranda?: () => void;
  onNavigateOrbitCodexFront?: () => void;
  onNavigateCodexSection?: (sectionId: OrbitCodexSectionId) => void;
  onNavigateKapsulWaktu?: (submenuId: KapsulWaktuSubmenuId) => void;
  onNavigateGoldenDawn?: (submenuId: GoldenDawnSubmenuId) => void;
  onNavigateDonaturAbadi?: (submenuId: DonaturAbadiSubmenuId) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeLanguage,
  onNavigateBeranda,
  onNavigateOrbitCodexFront,
  onNavigateCodexSection,
  onNavigateKapsulWaktu,
  onNavigateGoldenDawn,
  onNavigateDonaturAbadi,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [berandaDropdownOpen, setBerandaDropdownOpen] = useState(false);
  const [codexDropdownOpen, setCodexDropdownOpen] = useState(false);
  const [kapsulDropdownOpen, setKapsulDropdownOpen] = useState(false);
  const [goldenDawnDropdownOpen, setGoldenDawnDropdownOpen] = useState(false);
  const [donaturDropdownOpen, setDonaturDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [memberUser, setMemberUser] = useState<any>(null);

  const berandaRef = useRef<HTMLDivElement>(null);
  const codexRef = useRef<HTMLDivElement>(null);
  const kapsulRef = useRef<HTMLDivElement>(null);
  const goldenDawnRef = useRef<HTMLDivElement>(null);
  const donaturRef = useRef<HTMLDivElement>(null);

  type DropdownKey = 'beranda' | 'codex' | 'kapsul' | 'golden-dawn' | 'donatur';
  const lastHoverOpenRef = useRef<{ key: DropdownKey | null; at: number }>({
    key: null,
    at: 0,
  });

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data: { session } }) => {
      setMemberUser(session?.user || null);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, s) => {
      setMemberUser(s?.user || null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    navigate('/');
  };

  const openDropdown = (target: DropdownKey | null) => {
    setBerandaDropdownOpen(target === 'beranda');
    setCodexDropdownOpen(target === 'codex');
    setKapsulDropdownOpen(target === 'kapsul');
    setGoldenDawnDropdownOpen(target === 'golden-dawn');
    setDonaturDropdownOpen(target === 'donatur');
  };

  const handleMouseEnterDropdown = (key: DropdownKey, isOpen: boolean) => {
    if (!isOpen) {
      lastHoverOpenRef.current = { key, at: Date.now() };
      openDropdown(key);
    }
  };

  const handleTriggerToggle = (key: DropdownKey, isOpen: boolean) => {
    const justHoveredOpen =
      lastHoverOpenRef.current.key === key &&
      Date.now() - lastHoverOpenRef.current.at < 350;
    if (isOpen && justHoveredOpen) {
      openDropdown(key);
      return;
    }
    openDropdown(isOpen ? null : key);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (berandaRef.current && !berandaRef.current.contains(e.target as Node)) {
        setBerandaDropdownOpen(false);
      }
      if (codexRef.current && !codexRef.current.contains(e.target as Node)) {
        setCodexDropdownOpen(false);
      }
      if (kapsulRef.current && !kapsulRef.current.contains(e.target as Node)) {
        setKapsulDropdownOpen(false);
      }
      if (
        goldenDawnRef.current &&
        !goldenDawnRef.current.contains(e.target as Node)
      ) {
        setGoldenDawnDropdownOpen(false);
      }
      if (donaturRef.current && !donaturRef.current.contains(e.target as Node)) {
        setDonaturDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        openDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleBerandaClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    setBerandaDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigateBeranda?.();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  const isPublicActive = location.pathname === '/';
  const isCodexActive = location.pathname.startsWith('/member/orbit-codex');
  const isKapsulActive = location.pathname.startsWith('/member/kapsul-waktu');
  const isGoldenDawnActive = location.pathname.startsWith('/member/golden-dawn');
  const isDonaturActive = location.pathname.startsWith('/member/donatur-abadi');

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 2xl:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-3 h-16 sm:h-20">
          {/* Zone 1: Horizontal TBI Brand Logo */}
          <Link
            to="/"
            onClick={() => {
              onNavigateBeranda?.();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none min-w-0 shrink sm:shrink-0"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-[6px] bg-[#0B1942] flex items-center justify-center shadow-[0_6px_18px_rgba(11,25,66,0.22)] group-hover:bg-[#141888] transition-colors shrink-0 border border-[#D4AF37]/30">
              <span className="text-white font-sans font-extrabold text-xs sm:text-base tracking-wider">
                TBI
              </span>
            </div>
            <span className="font-sans font-extrabold text-[13px] sm:text-sm 2xl:text-[17px] tracking-tight text-slate-950 truncate sm:whitespace-nowrap group-hover:text-[#0B1942] transition-colors">
              The Brothers Influence
            </span>
          </Link>

          {/* Zone 2: Desktop Navigation with Beranda & Orbit Codex Dropdowns */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden xl:flex items-center gap-2 2xl:gap-4"
          >
            {/* 1. Menu Beranda */}
            <div
              ref={berandaRef}
              className="relative"
              onMouseEnter={() =>
                handleMouseEnterDropdown('beranda', berandaDropdownOpen)
              }
              onMouseLeave={() => setBerandaDropdownOpen(false)}
            >
              <button
                type="button"
                aria-expanded={berandaDropdownOpen}
                onClick={() => {
                  onNavigateBeranda?.();
                  navigate('/');
                  handleTriggerToggle('beranda', berandaDropdownOpen);
                }}
                className={`py-2 text-[13px] 2xl:text-sm font-semibold flex items-center gap-1 2xl:gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isPublicActive
                    ? 'text-[#141888]'
                    : 'text-[#0B0F4C] hover:text-[#141888]'
                }`}
              >
                <Compass className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 text-[#141888]" />
                <span>Beranda</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 2xl:w-4 2xl:h-4 text-[#C59B27] transition-transform duration-150 ${
                    berandaDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`absolute left-0 top-full pt-2 w-96 z-50 transition-all duration-150 ${
                  berandaDropdownOpen
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible translate-y-2 pointer-events-none'
                }`}
              >
                <div className="rounded-2xl bg-white border border-slate-200 shadow-[0_20px_50px_rgba(11,15,76,0.14)] p-2.5 max-h-[84vh] overflow-y-auto">
                  <div className="px-3 py-2 border-b border-slate-100 mb-1.5 flex items-center justify-between text-xs text-slate-500">
                    <span className="font-serif font-bold uppercase tracking-widest text-[#141888]">
                      Submenu Navigasi Beranda
                    </span>
                    <span>{activeLanguage.code}</span>
                  </div>

                  <a
                    href="#profil-perpustakaan"
                    onClick={(e) =>
                      handleBerandaClick(e, 'profil-perpustakaan')
                    }
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group"
                  >
                    <div className="p-2 rounded-lg bg-[#141888]/10 text-[#141888] group-hover:bg-[#141888] group-hover:text-white transition shrink-0">
                      <Landmark className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-[#141888]">
                        Profil Perpustakaan
                      </p>
                      <p className="text-xs text-slate-500">
                        Arsitektur Literasi &amp; Sanctum TBI
                      </p>
                    </div>
                  </a>

                  <a
                    href="#program-online"
                    onClick={(e) => handleBerandaClick(e, 'program-online')}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group"
                  >
                    <div className="p-2 rounded-lg bg-[#141888]/10 text-[#141888] group-hover:bg-[#141888] group-hover:text-white transition shrink-0">
                      <BookOpenCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-[#141888]">
                        Program Online
                      </p>
                      <p className="text-xs text-slate-500">
                        Artikel Kajian &amp; Kurikulum Digital
                      </p>
                    </div>
                  </a>

                  <a
                    href="#program-kesadaran"
                    onClick={(e) => handleBerandaClick(e, 'program-kesadaran')}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group"
                  >
                    <div className="p-2 rounded-lg bg-purple-100 text-[#5B21B6] group-hover:bg-[#5B21B6] group-hover:text-white transition shrink-0">
                      <Eye className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-[#5B21B6]">
                        Program Kesadaran
                      </p>
                      <p className="text-xs text-slate-500">
                        Artikel Kontemplasi &amp; Kesadaran Batin
                      </p>
                    </div>
                  </a>

                  <a
                    href="#visi-misi"
                    onClick={(e) => handleBerandaClick(e, 'visi-misi')}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group"
                  >
                    <div className="p-2 rounded-lg bg-amber-50 text-[#C59B27] group-hover:bg-[#C59B27] group-hover:text-white transition shrink-0">
                      <Flame className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-[#C59B27]">
                        Visi dan Misi
                      </p>
                      <p className="text-xs text-slate-500">
                        Kompas &amp; Arah Peradaban TBI
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* 2. Orbit Codex */}
            <div
              ref={codexRef}
              className="relative"
              onMouseEnter={() =>
                handleMouseEnterDropdown('codex', codexDropdownOpen)
              }
              onMouseLeave={() => setCodexDropdownOpen(false)}
            >
              <Link
                to="/member/orbit-codex"
                onClick={() => {
                  onNavigateOrbitCodexFront?.();
                  handleTriggerToggle('codex', codexDropdownOpen);
                }}
                className={`py-2 text-[13px] 2xl:text-sm font-semibold flex items-center gap-1 2xl:gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCodexActive
                    ? 'text-[#5B21B6]'
                    : 'text-[#0B0F4C] hover:text-[#5B21B6]'
                }`}
              >
                <Orbit className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 text-[#5B21B6]" />
                <span>Orbit Codex</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 2xl:w-4 2xl:h-4 text-[#C59B27] transition-transform duration-150 ${
                    codexDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </Link>

              <div
                className={`absolute left-0 top-full pt-2 w-88 z-50 transition-all duration-150 ${
                  codexDropdownOpen
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible translate-y-2 pointer-events-none'
                }`}
              >
                <div className="rounded-2xl bg-white border border-slate-200 shadow-[0_20px_50px_rgba(11,15,76,0.14)] p-2.5">
                  <div className="px-3 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between text-xs text-slate-500">
                    <span className="font-serif font-bold uppercase tracking-widest text-[#5B21B6]">
                      Submenu Orbit Codex
                    </span>
                    <span className="font-semibold text-[#141888]">
                      Halaman Depan &amp; Codex 01–06
                    </span>
                  </div>

                  <div className="space-y-0.5 max-h-[76vh] overflow-y-auto pr-0.5">
                    {ORBIT_CODEX_SUBMENU.map((item, idx) => {
                      const isBlogShelf = item.id === 'rak-blog-codex';
                      const isFrontSection = !item.isDedicatedPage;
                      return (
                        <React.Fragment key={item.id}>
                          {idx === 4 && (
                            <div className="px-3 pt-2 pb-1 border-t border-slate-100 mt-1 flex items-center justify-between text-[11px] text-slate-400">
                              <span className="font-serif font-bold uppercase tracking-wider text-[#141888]">
                                Halaman Mandiri Member (Codex 01–06)
                              </span>
                            </div>
                          )}
                          <Link
                            to="/member/orbit-codex"
                            onClick={() => {
                              setCodexDropdownOpen(false);
                              onNavigateCodexSection?.(item.id);
                            }}
                            className="flex items-start gap-3 p-2 rounded-xl transition hover:bg-slate-50 group"
                          >
                            <div
                              className={`p-2 rounded-lg transition shrink-0 ${
                                isBlogShelf
                                  ? 'bg-purple-100 text-[#5B21B6] group-hover:bg-[#5B21B6] group-hover:text-white'
                                  : isFrontSection
                                  ? 'bg-[#141888]/10 text-[#141888] group-hover:bg-[#141888] group-hover:text-white'
                                  : 'bg-amber-50 text-[#C59B27] group-hover:bg-[#141888] group-hover:text-white'
                              }`}
                            >
                              {isBlogShelf ? (
                                <ScrollText className="w-4 h-4" />
                              ) : isFrontSection ? (
                                <Sparkles className="w-4 h-4" />
                              ) : (
                                <BookOpen className="w-4 h-4" />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <p className="text-sm font-bold text-slate-900 group-hover:text-[#141888]">
                                  {item.label}
                                </p>
                                {item.isDedicatedPage && (
                                  <span className="text-[10px] font-semibold text-[#5B21B6]">
                                    Halaman Sendiri
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-500 line-clamp-1">
                                {item.subtitle}
                              </p>
                            </div>
                          </Link>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Kapsul Waktu */}
            <div
              ref={kapsulRef}
              className="relative"
              onMouseEnter={() =>
                handleMouseEnterDropdown('kapsul', kapsulDropdownOpen)
              }
              onMouseLeave={() => setKapsulDropdownOpen(false)}
            >
              <Link
                to="/member/kapsul-waktu"
                onClick={() => {
                  handleTriggerToggle('kapsul', kapsulDropdownOpen);
                  onNavigateKapsulWaktu?.('apa-itu-kapsul-waktu');
                }}
                className={`py-2 text-[13px] 2xl:text-sm font-semibold flex items-center gap-1 2xl:gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isKapsulActive
                    ? 'text-[#141888]'
                    : 'text-[#0B0F4C] hover:text-[#141888]'
                }`}
              >
                <KeyRound className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 text-[#C59B27]" />
                <span>Kapsul Waktu</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 2xl:w-4 2xl:h-4 text-[#C59B27] transition-transform duration-150 ${
                    kapsulDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </Link>

              <div
                className={`absolute left-0 top-full pt-2 w-92 z-50 transition-all duration-150 ${
                  kapsulDropdownOpen
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible translate-y-2 pointer-events-none'
                }`}
              >
                <div className="rounded-2xl bg-white border border-slate-200 shadow-[0_20px_50px_rgba(11,15,76,0.14)] p-2.5">
                  <div className="px-3 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between text-xs text-slate-500">
                    <span className="font-serif font-bold uppercase tracking-widest text-[#141888]">
                      Kapsul Waktu · Kunci Standardisasi
                    </span>
                    <span className="font-semibold text-[#5B21B6]">
                      Kajian Multi-Halaman
                    </span>
                  </div>

                  <div className="space-y-0.5 max-h-[76vh] overflow-y-auto pr-0.5">
                    {KAPSUL_WAKTU_SUBMENU.map((item, idx) => {
                      const isGaleri = item.id === 'galeri-seni';
                      const isSephirot = item.id === 'peta-sephirot';

                      return (
                        <React.Fragment key={item.id}>
                          {idx === 7 && (
                            <div className="px-3 pt-2 pb-1 border-t border-slate-100 mt-1 flex items-center justify-between text-[11px] text-slate-400">
                              <span className="font-serif font-bold uppercase tracking-wider text-[#5B21B6]">
                                Halaman Fitur Khusus (Kuratorial &amp; Sephirot)
                              </span>
                            </div>
                          )}
                          <Link
                            to="/member/kapsul-waktu"
                            onClick={() => {
                              setKapsulDropdownOpen(false);
                              onNavigateKapsulWaktu?.(item.id);
                            }}
                            className="flex items-start gap-3 p-2 rounded-xl transition hover:bg-slate-50 group"
                          >
                            <div
                              className={`p-2 rounded-lg transition shrink-0 ${
                                isGaleri
                                  ? 'bg-amber-50 text-[#C59B27] group-hover:bg-[#141888] group-hover:text-white'
                                  : isSephirot
                                  ? 'bg-purple-100 text-[#5B21B6] group-hover:bg-[#5B21B6] group-hover:text-white'
                                  : 'bg-[#141888]/10 text-[#141888] group-hover:bg-[#141888] group-hover:text-white'
                              }`}
                            >
                              {isGaleri ? (
                                <ImageIcon className="w-4 h-4" />
                              ) : isSephirot ? (
                                <Network className="w-4 h-4" />
                              ) : idx === 0 ? (
                                <KeyRound className="w-4 h-4" />
                              ) : (
                                <BookOpen className="w-4 h-4" />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <p className="text-sm font-bold text-slate-900 group-hover:text-[#141888]">
                                  {item.label}
                                </p>
                                <span className="text-[10px] font-semibold text-slate-500">
                                  {item.standardKey}
                                </span>
                              </div>
                              <p className="text-xs text-slate-500 line-clamp-1">
                                {item.subtitle}
                              </p>
                            </div>
                          </Link>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Golden Dawn */}
            <div
              ref={goldenDawnRef}
              className="relative"
              onMouseEnter={() =>
                handleMouseEnterDropdown('golden-dawn', goldenDawnDropdownOpen)
              }
              onMouseLeave={() => setGoldenDawnDropdownOpen(false)}
            >
              <Link
                to="/member/golden-dawn"
                onClick={() =>
                  handleTriggerToggle('golden-dawn', goldenDawnDropdownOpen)
                }
                className={`py-2 text-[13px] 2xl:text-sm font-semibold transition-colors flex items-center gap-1 2xl:gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  isGoldenDawnActive
                    ? 'text-[#141888] font-bold'
                    : 'text-slate-700 hover:text-[#141888]'
                }`}
              >
                <Sun className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 text-[#C59B27]" />
                <span>Golden Dawn</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 2xl:w-4 2xl:h-4 text-[#C59B27] transition-transform duration-200 ${
                    goldenDawnDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </Link>

              <div
                className={`absolute left-0 top-full pt-2 w-[430px] max-w-[calc(100vw-2rem)] transition-all duration-200 origin-top-left ${
                  goldenDawnDropdownOpen
                    ? 'opacity-100 scale-100 pointer-events-auto'
                    : 'opacity-0 scale-95 pointer-events-none'
                }`}
              >
                <div className="bg-white rounded-2xl border border-slate-200/95 shadow-[0_24px_54px_rgba(11,15,76,0.16)] overflow-hidden">
                  <div className="bg-gradient-to-r from-[#0B0F4C] via-[#1E1B4B] to-[#5B21B6] px-5 py-3.5 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-serif uppercase tracking-[0.2em] text-amber-300 font-semibold block">
                        Submenu Navigasi · Golden Dawn
                      </span>
                      <span className="text-[11px] text-indigo-200">
                        Materi Konsep Blog · Halaman Web Terpisah
                      </span>
                    </div>
                    <Link
                      to="/member/golden-dawn"
                      onClick={() => {
                        setGoldenDawnDropdownOpen(false);
                        onNavigateGoldenDawn?.('apa-itu-golden-dawn');
                      }}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
                    >
                      Buka Beranda Golden Dawn
                    </Link>
                  </div>

                  <div className="p-3 space-y-1 max-h-[75vh] overflow-y-auto">
                    {GOLDEN_DAWN_SUBMENU.map((item, idx) => {
                      const IconComponent =
                        item.id === 'apa-itu-golden-dawn'
                          ? BookOpen
                          : item.id === 'golden-dawn'
                          ? ImageIcon
                          : item.id === 'media-video'
                          ? Video
                          : Sparkles;

                      return (
                        <React.Fragment key={item.id}>
                          {idx === 1 && (
                            <div className="pt-2 pb-1 px-3 border-t border-slate-100 mt-1 flex items-center justify-between">
                              <span className="text-[10px] font-bold uppercase tracking-widest text-[#141888]">
                                Materi Konsep Blog (Halaman Web Terpisah)
                              </span>
                              <span className="text-[10px] font-semibold text-amber-700">
                                3 Bagian Utama
                              </span>
                            </div>
                          )}
                          <Link
                            to="/member/golden-dawn"
                            onClick={() => {
                              setGoldenDawnDropdownOpen(false);
                              onNavigateGoldenDawn?.(item.id);
                            }}
                            className="flex items-start gap-3.5 p-2.5 rounded-xl transition-colors hover:bg-slate-50 group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-[#141888]/10 text-[#141888] flex items-center justify-center shrink-0 group-hover:bg-[#141888] group-hover:text-white transition-colors mt-0.5">
                              <IconComponent className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <p className="text-sm font-bold text-slate-900 group-hover:text-[#141888]">
                                  {item.label}
                                </p>
                                <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                                  {item.code}
                                </span>
                              </div>
                              <p className="text-xs text-slate-500 line-clamp-1">
                                {item.subtitle}
                              </p>
                            </div>
                          </Link>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* 5. Donatur Abadi */}
            <div
              ref={donaturRef}
              className="relative"
              onMouseEnter={() =>
                handleMouseEnterDropdown('donatur', donaturDropdownOpen)
              }
              onMouseLeave={() => setDonaturDropdownOpen(false)}
            >
              <Link
                to="/member/donatur-abadi"
                onClick={() =>
                  handleTriggerToggle('donatur', donaturDropdownOpen)
                }
                className={`py-2 text-[13px] 2xl:text-sm font-semibold transition-colors flex items-center gap-1 2xl:gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  isDonaturActive
                    ? 'text-[#141888] font-bold'
                    : 'text-slate-700 hover:text-[#141888]'
                }`}
              >
                <Crown className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 text-[#C59B27]" />
                <span>Donatur Abadi</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 2xl:w-4 2xl:h-4 text-[#C59B27] transition-transform duration-200 ${
                    donaturDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </Link>

              <div
                className={`absolute right-0 top-full pt-2 w-[460px] max-w-[calc(100vw-2rem)] transition-all duration-200 origin-top-right ${
                  donaturDropdownOpen
                    ? 'opacity-100 scale-100 pointer-events-auto'
                    : 'opacity-0 scale-95 pointer-events-none'
                }`}
              >
                <div className="bg-white rounded-2xl border border-slate-200/95 shadow-[0_24px_54px_rgba(11,15,76,0.16)] overflow-hidden">
                  <div className="bg-gradient-to-r from-[#0B0F4C] via-[#141888] to-[#1E1B4B] px-5 py-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[11px] font-serif uppercase tracking-[0.18em] text-amber-300 font-semibold block whitespace-nowrap">
                        Submenu · Donatur Abadi
                      </span>
                      <span className="text-[11px] text-indigo-200 block">
                        Eternal Donors · Penjaga Gerbang Lentera Esoteris
                      </span>
                    </div>
                    <Link
                      to="/member/donatur-abadi"
                      onClick={() => {
                        setDonaturDropdownOpen(false);
                        onNavigateDonaturAbadi?.('profil-donatur');
                      }}
                      className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Buka Profil Donatur
                    </Link>
                  </div>

                  <div className="p-3 space-y-1 max-h-[75vh] overflow-y-auto">
                    {DONATUR_ABADI_SUBMENU.map((item) => {
                      const IconComponent =
                        item.id === 'profil-donatur'
                          ? Award
                          : item.id === 'donatur-naskah'
                          ? ScrollText
                          : Flame;

                      return (
                        <Link
                          key={item.id}
                          to="/member/donatur-abadi"
                          onClick={() => {
                            setDonaturDropdownOpen(false);
                            onNavigateDonaturAbadi?.(item.id);
                          }}
                          className="flex items-start gap-3.5 p-2.5 rounded-xl transition-colors hover:bg-slate-50 group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#141888]/10 text-[#141888] flex items-center justify-center shrink-0 group-hover:bg-[#141888] group-hover:text-white transition-colors mt-0.5">
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-sm font-bold text-slate-900 group-hover:text-[#141888]">
                                {item.label}{' '}
                                <span className="text-xs font-medium text-slate-500">
                                  ({item.englishLabel})
                                </span>
                              </p>
                              <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 shrink-0">
                                {item.code}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                              {item.subtitle}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* 6. Katalog Literatur */}
            <a
              href="#katalog-literatur"
              onClick={(e) => handleBerandaClick(e, 'katalog-literatur')}
              className="py-2 text-[13px] 2xl:text-sm font-semibold text-[#141888] hover:text-[#0B0F4C] transition-colors flex items-center gap-1 2xl:gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Library className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 text-[#C59B27]" />
              <span>
                Katalog<span className="hidden 2xl:inline"> Literatur</span>
              </span>
            </a>
          </nav>

          {/* Zone 3: Member Session / "Masuk Ruang Member" / Mobile Menu */}
          <div className="flex items-center gap-1.5 2xl:gap-2 shrink-0">
            {/* If member is logged in, show user info & Logout across both / and /member/* */}
            {memberUser && (
              <div className="hidden md:flex items-center gap-1.5 2xl:gap-2 px-2 2xl:px-2.5 py-1 rounded-xl bg-slate-100/90 border border-slate-200 text-xs">
                <div className="flex items-center gap-1 2xl:gap-1.5 text-slate-900 font-bold">
                  <UserCheck className="w-3.5 h-3.5 text-[#0B1942] shrink-0" />
                  <span className="truncate max-w-[84px] 2xl:max-w-[130px]">
                    {memberUser.user_metadata?.full_name || memberUser.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#0B1942] text-amber-300 font-semibold hover:bg-[#141888] transition cursor-pointer shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar</span>
                </button>
              </div>
            )}

            {/* If on public homepage, show "Masuk Ruang Member" button */}
            {isPublicActive && (
              <Link
                to="/member"
                className="inline-flex items-center gap-1.5 px-2.5 2xl:px-4 py-2 rounded-xl font-semibold text-xs 2xl:text-sm bg-[#0B1942] hover:bg-[#141888] text-white border border-[#D4AF37]/40 shadow-[0_8px_20px_rgba(11,25,66,0.18)] transition whitespace-nowrap shrink-0"
              >
                <KeyRound className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37]" />
                <span>
                  <span className="hidden 2xl:inline">Masuk </span>Ruang Member
                </span>
              </Link>
            )}

            <button
              type="button"
              aria-label={
                mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
              }
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden p-2 sm:p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-[#0B0F4C] shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-xl max-h-[85vh] overflow-y-auto">
          {/* Member info in mobile drawer */}
          {memberUser && (
            <div className="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-serif uppercase tracking-wider text-indigo-700 font-semibold">
                  Anggota Aktif
                </p>
                <p className="text-xs font-bold text-slate-900 truncate max-w-[180px]">
                  {memberUser.user_metadata?.full_name || memberUser.email}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-xl bg-[#0B0F4C] text-amber-300 font-semibold text-xs flex items-center gap-1.5 shadow cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Keluar
              </button>
            </div>
          )}

          {isPublicActive && (
            <div className="p-2">
              <Link
                to="/member"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#141888] to-[#5B21B6] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
              >
                <KeyRound className="w-4 h-4 text-amber-300" /> Masuk Ruang Member
              </Link>
            </div>
          )}

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <p className="text-xs font-serif font-bold uppercase tracking-wider text-[#141888] mb-2">
              Submenu Beranda
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              <a
                href="#profil-perpustakaan"
                onClick={(e) => handleBerandaClick(e, 'profil-perpustakaan')}
                className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-white text-sm font-medium text-slate-800"
              >
                <Landmark className="w-4 h-4 text-[#141888]" /> Profil
                Perpustakaan
              </a>
              <a
                href="#program-online"
                onClick={(e) => handleBerandaClick(e, 'program-online')}
                className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-white text-sm font-medium text-slate-800"
              >
                <BookOpenCheck className="w-4 h-4 text-[#141888]" /> Program
                Online (Artikel Kajian)
              </a>
              <a
                href="#program-kesadaran"
                onClick={(e) => handleBerandaClick(e, 'program-kesadaran')}
                className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-white text-sm font-medium text-slate-800"
              >
                <Eye className="w-4 h-4 text-[#5B21B6]" /> Program Kesadaran
                (Artikel Batin)
              </a>
              <a
                href="#visi-misi"
                onClick={(e) => handleBerandaClick(e, 'visi-misi')}
                className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-white text-sm font-medium text-slate-800"
              >
                <Flame className="w-4 h-4 text-[#C59B27]" /> Visi dan Misi
              </a>
              <a
                href="#katalog-literatur"
                onClick={(e) => handleBerandaClick(e, 'katalog-literatur')}
                className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-white text-sm font-semibold text-[#141888]"
              >
                <Library className="w-4 h-4 text-[#C59B27]" /> Katalog Literatur
              </a>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <p className="text-xs font-serif font-bold uppercase tracking-wider text-[#5B21B6] mb-2">
              Submenu Orbit Codex
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {ORBIT_CODEX_SUBMENU.map((item) => (
                <Link
                  key={item.id}
                  to="/member/orbit-codex"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateCodexSection?.(item.id);
                  }}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-white text-xs sm:text-sm font-semibold text-slate-800"
                >
                  <Layers className="w-3.5 h-3.5 text-[#5B21B6] shrink-0" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <p className="text-xs font-serif font-bold uppercase tracking-wider text-[#141888] mb-2">
              Submenu Kapsul Waktu (Kunci Standardisasi)
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {KAPSUL_WAKTU_SUBMENU.map((item) => (
                <Link
                  key={item.id}
                  to="/member/kapsul-waktu"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateKapsulWaktu?.(item.id);
                  }}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-white text-xs sm:text-sm font-semibold text-slate-800"
                >
                  <KeyRound className="w-3.5 h-3.5 text-[#C59B27] shrink-0" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <p className="text-xs font-serif font-bold uppercase tracking-wider text-amber-800 mb-2">
              Submenu Golden Dawn (Halaman Web Terpisah)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {GOLDEN_DAWN_SUBMENU.map((item) => (
                <Link
                  key={item.id}
                  to="/member/golden-dawn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateGoldenDawn?.(item.id);
                  }}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-white text-xs sm:text-sm font-semibold text-slate-800"
                >
                  <Sun className="w-3.5 h-3.5 text-[#C59B27] shrink-0" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <p className="text-xs font-serif font-bold uppercase tracking-wider text-[#141888] mb-2">
              Submenu Donatur Abadi (Eternal Donors)
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {DONATUR_ABADI_SUBMENU.map((item) => (
                <Link
                  key={item.id}
                  to="/member/donatur-abadi"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateDonaturAbadi?.(item.id);
                  }}
                  className="flex items-center justify-between gap-2 p-2 rounded-lg hover:bg-white text-xs sm:text-sm font-semibold text-slate-800"
                >
                  <span className="flex items-center gap-2">
                    <Crown className="w-3.5 h-3.5 text-[#C59B27] shrink-0" />
                    <span>
                      {item.label} ({item.pageTitle})
                    </span>
                  </span>
                  <span className="text-[10px] font-mono text-amber-800">
                    {item.code}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
