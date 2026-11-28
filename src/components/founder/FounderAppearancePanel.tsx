import React from 'react';
import { Palette, Type, RotateCcw, Check, Sparkles, Smartphone } from 'lucide-react';
import {
  COLOR_THEME_PRESETS,
  ColorThemePresetId,
  DEFAULT_SYSTEM_APPEARANCE,
  SYSTEM_BODY_FONTS,
  SYSTEM_FONT_PAIRS,
  SYSTEM_HEADING_FONTS,
  SystemAppearanceConfig,
  applyColorPreset,
  applyFontPairPreset,
  applySystemFontChoice,
  updateCustomColors,
} from '../../utils/sanctumLogic';

interface FounderAppearancePanelProps {
  mode: 'warna' | 'huruf';
  onSwitchMode: (nextMode: 'warna' | 'huruf') => void;
  appearance: SystemAppearanceConfig;
  onChangeAppearance: (next: SystemAppearanceConfig) => void;
}

export const FounderAppearancePanel: React.FC<FounderAppearancePanelProps> = ({
  mode,
  onSwitchMode,
  appearance,
  onChangeAppearance,
}) => {
  const activeHeadingFont =
    SYSTEM_HEADING_FONTS.find((f) => f.id === appearance.headingFontId) ||
    SYSTEM_HEADING_FONTS[0];
  const activeBodyFont =
    SYSTEM_BODY_FONTS.find((f) => f.id === appearance.bodyFontId) ||
    SYSTEM_BODY_FONTS[0];

  return (
    <div className="space-y-6">
      {/* Submenu Switcher: Warna Sistem vs Jenis Huruf Sistem */}
      <div className="luxury-card rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1">
            <p className="text-xs font-serif font-bold uppercase tracking-widest text-[#141888]">
              Submenu Tampilan &amp; Identitas Visual Sistem
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-950">
              {mode === 'warna'
                ? 'Pilihan Warna Sistem (Berlaku di Seluruh Situs)'
                : 'Submenu Jenis Huruf & Keterbacaan Seluler Sistem'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {mode === 'warna'
                ? 'Pilih palet warna kuratorial atau sesuaikan langsung warna primer, aksen, emas, teks, dan latar baca untuk seluruh modul.'
                : 'Pilih huruf tajuk (heading) dan huruf teks bacaan (body) yang langsung diterapkan di seluruh halaman desktop maupun perangkat seluler.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div
              role="tablist"
              aria-label="Submenu Pengaturan Tampilan"
              className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'warna'}
                onClick={() => onSwitchMode('warna')}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                  mode === 'warna'
                    ? 'bg-[#141888] text-amber-300 shadow-xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                <Palette className="w-4 h-4 shrink-0" />
                <span>Pilihan Warna</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'huruf'}
                onClick={() => onSwitchMode('huruf')}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                  mode === 'huruf'
                    ? 'bg-[#141888] text-amber-300 shadow-xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                <Type className="w-4 h-4 shrink-0" />
                <span>Jenis Huruf Sistem</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onChangeAppearance({ ...DEFAULT_SYSTEM_APPEARANCE })}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Standar TBI</span>
            </button>
          </div>
        </div>

        {mode === 'warna' ? (
          <div className="space-y-8">
            {/* Preset Palettes */}
            <div className="space-y-3">
              <h3 className="font-serif text-sm sm:text-base font-bold text-slate-900">
                1. Pilih Palet Warna Kuratorial Sistem
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {COLOR_THEME_PRESETS.map((preset) => {
                  const isActive = appearance.paletteId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      data-testid={`color-preset-${preset.id}`}
                      onClick={() =>
                        onChangeAppearance(
                          applyColorPreset(
                            appearance,
                            preset.id as Exclude<ColorThemePresetId, 'kustom'>
                          )
                        )
                      }
                      className={`text-left p-4 rounded-2xl border transition flex flex-col justify-between gap-3 cursor-pointer ${
                        isActive
                          ? 'bg-indigo-50/60 border-[#141888] ring-2 ring-[#141888]/20'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif text-sm font-bold text-slate-950">
                            {preset.name}
                          </span>
                          {isActive && (
                            <span className="w-6 h-6 rounded-full bg-[#141888] text-amber-300 flex items-center justify-center shrink-0">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {preset.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                        {[
                          { label: 'Primer', color: preset.primaryColor },
                          { label: 'Imperial', color: preset.imperialColor },
                          { label: 'Aksen', color: preset.accentColor },
                          { label: 'Emas', color: preset.goldColor },
                          { label: 'Latar', color: preset.surfaceColor },
                        ].map((sw) => (
                          <span
                            key={sw.label}
                            title={`${sw.label}: ${sw.color}`}
                            className="w-6 h-6 rounded-lg border border-slate-300/80 shrink-0"
                            style={{ backgroundColor: sw.color }}
                          />
                        ))}
                        <span className="ml-auto text-[11px] font-mono text-slate-500">
                          {preset.primaryColor}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Color Pickers */}
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-sm sm:text-base font-bold text-slate-900">
                    2. Penyesuaian Warna Kustom (Kendali Penuh Pendiri)
                  </h3>
                  <p className="text-xs text-slate-600">
                    Sesuaikan komponen warna secara presisi. Perubahan langsung diterapkan di seluruh halaman.
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-[#141888]">
                  Mode Aktif:{' '}
                  {appearance.paletteId === 'kustom'
                    ? 'Palet Kustom Pendiri'
                    : appearance.paletteId}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {(
                  [
                    {
                      key: 'primaryColor',
                      id: 'color-primary-input',
                      label: 'Warna Primer (Tombol & Tajuk)',
                      value: appearance.primaryColor,
                    },
                    {
                      key: 'imperialColor',
                      id: 'color-imperial-input',
                      label: 'Warna Imperial (Panel Utama & Header)',
                      value: appearance.imperialColor,
                    },
                    {
                      key: 'accentColor',
                      id: 'color-accent-input',
                      label: 'Warna Aksen Esoteris',
                      value: appearance.accentColor,
                    },
                    {
                      key: 'goldColor',
                      id: 'color-gold-input',
                      label: 'Warna Emas / Sorotan Kemuliaan',
                      value: appearance.goldColor,
                    },
                    {
                      key: 'surfaceColor',
                      id: 'color-surface-input',
                      label: 'Warna Latar Baca Halaman',
                      value: appearance.surfaceColor,
                    },
                    {
                      key: 'textColor',
                      id: 'color-text-input',
                      label: 'Warna Teks Bacaan Utama',
                      value: appearance.textColor,
                    },
                  ] as const
                ).map((item) => (
                  <div
                    key={item.key}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <label
                        htmlFor={item.id}
                        className="block text-xs font-bold text-slate-800"
                      >
                        {item.label}
                      </label>
                      <span className="text-xs font-mono text-slate-500">
                        {item.value.toUpperCase()}
                      </span>
                    </div>
                    <input
                      id={item.id}
                      type="color"
                      value={item.value}
                      onChange={(e) =>
                        onChangeAppearance(
                          updateCustomColors(appearance, {
                            [item.key]: e.target.value,
                          })
                        )
                      }
                      className="w-11 h-11 rounded-xl border border-slate-300 bg-white cursor-pointer shrink-0 p-0.5"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Quick Font Pairs */}
            <div className="space-y-3">
              <h3 className="font-serif text-sm sm:text-base font-bold text-slate-900">
                1. Pasangan Jenis Huruf Cepat Seluruh Sistem
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {SYSTEM_FONT_PAIRS.map((pair) => {
                  const active =
                    appearance.headingFontId === pair.headingFontId &&
                    appearance.bodyFontId === pair.bodyFontId;
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      data-testid={`font-pair-${pair.id}`}
                      onClick={() =>
                        onChangeAppearance(applyFontPairPreset(appearance, pair.id))
                      }
                      className={`text-left p-4 rounded-2xl border transition cursor-pointer space-y-1 ${
                        active
                          ? 'bg-indigo-50/60 border-[#141888] ring-2 ring-[#141888]/20'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-sm font-bold text-slate-950">
                          {pair.label}
                        </span>
                        {active && (
                          <Check className="w-4 h-4 text-[#141888] shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-slate-600">{pair.subtitle}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Individual Heading & Body Font Submenu Pickers */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
              {/* Heading Fonts */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-sm sm:text-base font-bold text-slate-900">
                    2. Huruf Judul &amp; Tajuk (Heading)
                  </h3>
                  <span className="text-xs font-mono text-[#141888]">
                    {activeHeadingFont.label}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {SYSTEM_HEADING_FONTS.map((font) => {
                    const selected = appearance.headingFontId === font.id;
                    return (
                      <button
                        key={font.id}
                        type="button"
                        data-testid={`heading-font-${font.id}`}
                        onClick={() =>
                          onChangeAppearance(
                            applySystemFontChoice(appearance, {
                              headingFontId: font.id,
                            })
                          )
                        }
                        className={`w-full text-left p-3.5 rounded-2xl border transition cursor-pointer space-y-1 ${
                          selected
                            ? 'bg-indigo-50/60 border-[#141888] ring-2 ring-[#141888]/20'
                            : 'bg-slate-50 border-slate-200 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-900">
                            {font.label}
                          </span>
                          <span className="text-[11px] font-medium text-slate-500">
                            {font.category}
                          </span>
                        </div>
                        <p
                          className="text-lg font-bold text-slate-950 leading-snug"
                          style={{ fontFamily: font.cssFamily }}
                        >
                          {font.sampleText}
                        </p>
                        <p className="text-[11px] text-slate-600">
                          {font.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Body Fonts */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-sm sm:text-base font-bold text-slate-900">
                    3. Huruf Teks Bacaan Utama (Body)
                  </h3>
                  <span className="text-xs font-mono text-[#5B21B6]">
                    {activeBodyFont.label}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {SYSTEM_BODY_FONTS.map((font) => {
                    const selected = appearance.bodyFontId === font.id;
                    return (
                      <button
                        key={font.id}
                        type="button"
                        data-testid={`body-font-${font.id}`}
                        onClick={() =>
                          onChangeAppearance(
                            applySystemFontChoice(appearance, {
                              bodyFontId: font.id,
                            })
                          )
                        }
                        className={`w-full text-left p-3.5 rounded-2xl border transition cursor-pointer space-y-1 ${
                          selected
                            ? 'bg-indigo-50/60 border-[#141888] ring-2 ring-[#141888]/20'
                            : 'bg-slate-50 border-slate-200 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-900">
                            {font.label}
                          </span>
                          <span className="text-[11px] font-medium text-slate-500">
                            {font.category}
                          </span>
                        </div>
                        <p
                          className="text-sm text-slate-800 leading-relaxed"
                          style={{ fontFamily: font.cssFamily }}
                        >
                          {font.sampleText}
                        </p>
                        <p className="text-[11px] text-slate-600">
                          {font.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Mobile Beta Reading Scale & Line Height Controls */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#141888]" />
                <h3 className="font-serif text-sm font-bold text-slate-950">
                  4. Skala Kenyamanan Baca Seluler Anggota Beta
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="block text-xs font-bold text-slate-700">
                    Skala Ukuran Huruf Sistem
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'Ringkas (95%)', val: 0.95 },
                      { label: 'Standar (100%)', val: 1 },
                      { label: 'Nyaman Seluler (108%)', val: 1.08 },
                      { label: 'Besar Beta (115%)', val: 1.15 },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() =>
                          onChangeAppearance(
                            applySystemFontChoice(appearance, {
                              fontScale: opt.val,
                            })
                          )
                        }
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          Math.abs(appearance.fontScale - opt.val) < 0.01
                            ? 'bg-[#141888] text-amber-300 border-[#141888]'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-xs font-bold text-slate-700">
                    Jarak Antarbaris Bacaan (Line Height)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'Standar (1.65)', val: 1.65 },
                      { label: 'Lega Seluler (1.75)', val: 1.75 },
                      { label: 'Longgar Naskah (1.95)', val: 1.95 },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() =>
                          onChangeAppearance(
                            applySystemFontChoice(appearance, {
                              readingLineHeight: opt.val,
                            })
                          )
                        }
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          Math.abs(appearance.readingLineHeight - opt.val) < 0.02
                            ? 'bg-[#5B21B6] text-white border-[#5B21B6]'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Live System Preview Card */}
      <div
        className="rounded-3xl border p-6 sm:p-8 space-y-4"
        style={{
          backgroundColor: appearance.surfaceColor,
          color: appearance.textColor,
          borderColor: `${appearance.primaryColor}30`,
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span
            className="font-bold uppercase tracking-widest flex items-center gap-1.5"
            style={{ color: appearance.primaryColor, fontFamily: activeHeadingFont.cssFamily }}
          >
            <Sparkles className="w-4 h-4" style={{ color: appearance.goldColor }} />
            Pratinjau Langsung Seluruh Sistem
          </span>
          <span className="opacity-70" style={{ fontFamily: activeBodyFont.cssFamily }}>
            {activeHeadingFont.label} · {activeBodyFont.label}
          </span>
        </div>

        <h3
          className="text-2xl sm:text-3xl font-bold leading-snug"
          style={{
            fontFamily: activeHeadingFont.cssFamily,
            color: appearance.imperialColor,
          }}
        >
          Bab Pembuka: Keselarasan Lentera &amp; Naskah Sanctum TBI
        </h3>

        <p
          className="text-sm sm:text-base max-w-[68ch]"
          style={{
            fontFamily: activeBodyFont.cssFamily,
            lineHeight: appearance.readingLineHeight,
            color: appearance.textColor,
          }}
        >
          Anggota beta dapat membaca naskah utama, catatan terkait, hingga dokumen PDF halaman 1 sampai 100 dengan nyaman dari awal hingga akhir pada perangkat seluler maupun desktop menggunakan warna dan jenis huruf yang ditetapkan langsung oleh Pendiri.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <span
            className="px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5"
            style={{
              backgroundColor: appearance.primaryColor,
              fontFamily: activeBodyFont.cssFamily,
            }}
          >
            Tombol Primer Sistem
          </span>
          <span
            className="px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5"
            style={{
              backgroundColor: appearance.accentColor,
              fontFamily: activeBodyFont.cssFamily,
            }}
          >
            Aksen Esoteris
          </span>
        </div>
      </div>
    </div>
  );
};
