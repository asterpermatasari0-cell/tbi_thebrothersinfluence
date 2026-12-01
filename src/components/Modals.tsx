import React, { useState, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  FileText,
  Printer,
} from 'lucide-react';
import {
  OnlineBlog,
  LegalPolicyKey,
  ActionModalKey,
  LEGAL_POLICIES,
  ACTION_MODAL_CONFIGS,
  getFormattingInlineStyle,
  getPdfPageContent,
} from '../utils/sanctumLogic';
import { ResilientImage } from './ResilientImage';

interface BlogReaderModalProps {
  blog: OnlineBlog | null;
  onClose: () => void;
  onMarkAsRead: (blogId: number) => void;
}

export const BlogReaderModal: React.FC<BlogReaderModalProps> = ({
  blog,
  onClose,
  onMarkAsRead,
}) => {
  const [pdfPage, setPdfPage] = useState(1);

  useEffect(() => {
    setPdfPage(1);
  }, [blog?.id]);

  if (!blog) return null;

  const pdfState = getPdfPageContent(blog, pdfPage);
  const paragraphs = pdfState.body.split('\n\n').filter(Boolean);
  const hasNext = pdfState.currentPage < pdfState.totalPages;
  const hasPrev = pdfState.currentPage > 1;
  const quickPages = Array.from(
    new Set([1, 2, 3, 10, 25, 50, 75, pdfState.totalPages].filter((p) => p <= pdfState.totalPages))
  );
  const programName =
    blog.program === 'kesadaran' ? 'Program Kesadaran' : 'Program Online';

  const progressPercent = Math.round(
    (pdfState.currentPage / Math.max(1, pdfState.totalPages)) * 100
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="readerBlogTitle"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B1942]/75 backdrop-blur-sm p-0 sm:p-4 overflow-y-auto"
    >
      <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-4xl w-full max-h-[94vh] sm:max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200/90 sm:my-4">
        <div className="relative h-44 sm:h-56 bg-[#0B1942] shrink-0">
          <ResilientImage
            src={blog.image}
            alt={blog.title}
            fallbackLabel="Dokumen PDF TBI"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1942]/95 via-[#0B1942]/55 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pembaca PDF"
            className="absolute top-3 right-3 sm:top-4 sm:right-4 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/95 hover:bg-white text-[#0B1942] shadow-lg transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-8 sm:right-8 text-white">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-serif uppercase tracking-[0.2em] text-amber-300 font-bold">
              <FileText className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span>
                {programName} · {pdfState.documentCode} · Halaman{' '}
                {pdfState.currentPage} dari {pdfState.totalPages}
              </span>
            </div>
            <h2
              id="readerBlogTitle"
              className="font-serif text-xl sm:text-3xl font-bold mt-1.5 leading-snug"
              style={{ textWrap: 'balance' }}
            >
              {blog.title}
            </h2>
            <p className="text-xs text-slate-200 mt-1.5">
              Oleh {blog.author} · {blog.date} · Arsip Halaman 1–{pdfState.totalPages}
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-10">
          {/* PDF Toolbar: Quick Page Jump (1..100), Direct Input, Print as PDF */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-200/80">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
              {quickPages.map((pNum) => {
                const active = pNum === pdfState.currentPage;
                return (
                  <button
                    key={pNum}
                    type="button"
                    onClick={() => setPdfPage(pNum)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer tabular-nums whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#0B1942] text-amber-200 border border-[#D4AF37]/50'
                        : 'bg-[#FBF9F5] border border-slate-200 text-slate-700 hover:border-[#0B1942]'
                    }`}
                  >
                    Hal. {pNum}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="pdfPageInput"
                className="text-xs font-semibold text-slate-600"
              >
                Ke Hal:
              </label>
              <input
                id="pdfPageInput"
                type="number"
                min={1}
                max={pdfState.totalPages}
                value={pdfState.currentPage}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (!Number.isNaN(val)) {
                    setPdfPage(
                      Math.max(1, Math.min(pdfState.totalPages, val))
                    );
                  }
                }}
                className="w-16 min-h-[36px] px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-bold text-slate-900 text-center tabular-nums"
              />
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#FBF9F5] border border-slate-200 hover:border-[#0B1942] text-[#0B1942] text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
              >
                <Printer className="w-3.5 h-3.5 text-amber-700" />
                <span>Simpan PDF</span>
              </button>
            </div>
          </div>

          {/* PDF Page Sheet */}
          <div className="p-5 sm:p-10 rounded-2xl bg-[#FBF9F5] border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200/80 text-xs">
              <span className="font-serif font-bold uppercase tracking-[0.18em] text-[#0B1942]">
                {pdfState.heading}
              </span>
              <span
                className={`font-semibold flex items-center gap-1.5 ${
                  blog.readByMember ? 'text-emerald-700' : 'text-amber-800'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  {blog.readByMember
                    ? 'Telah Dibaca Anggota'
                    : 'Wajib Dibaca Anggota'}
                </span>
              </span>
            </div>

            <div
              style={getFormattingInlineStyle(blog.formatting)}
              className="tbi-reading-prose text-slate-800 text-base sm:text-[17px] space-y-5 max-w-prose mx-auto min-h-[160px]"
            >
              {paragraphs.map((p, index) => (
                <p
                  key={index}
                  className={
                    index === 0 &&
                    pdfState.currentPage === 1 &&
                    (!blog.formatting ||
                      blog.formatting.align === 'left' ||
                      blog.formatting.align === 'justify')
                      ? 'tbi-editorial-dropcap'
                      : ''
                  }
                >
                  {p}
                </p>
              ))}
            </div>
          </div>

          {/* Minimalist Navy & Gold Pagination Bar */}
          <div className="sticky bottom-0 bg-white/95 backdrop-blur-md mt-6 pt-4 pb-2 border-t border-slate-200/80 space-y-3">
            <div className="w-full h-1 rounded-full bg-slate-200/80 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0B1942] via-[#141888] to-[#D4AF37] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5">
              {hasPrev ? (
                <button
                  type="button"
                  onClick={() => setPdfPage((prev) => Math.max(1, prev - 1))}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:border-[#0B1942] text-[#0B1942] text-xs font-bold cursor-pointer transition"
                >
                  <ChevronLeft className="w-4 h-4 text-[#D4AF37]" />
                  <span>Halaman Sebelumnya ({pdfState.currentPage - 1})</span>
                </button>
              ) : (
                <span className="text-xs text-[#0B1942] font-serif font-bold tabular-nums">
                  Halaman {pdfState.currentPage} dari {pdfState.totalPages}
                </span>
              )}

              <div className="flex flex-wrap items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => {
                    onMarkAsRead(blog.id);
                    onClose();
                  }}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs transition cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Selesai Dibaca</span>
                </button>

                {hasNext && (
                  <button
                    type="button"
                    onClick={() =>
                      setPdfPage((prev) =>
                        Math.min(pdfState.totalPages, prev + 1)
                      )
                    }
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl bg-[#0B1942] hover:bg-[#141888] text-white border border-[#D4AF37]/40 font-bold text-xs transition cursor-pointer shadow-xs"
                  >
                    <span>
                      Halaman Selanjutnya ({pdfState.currentPage + 1} /{' '}
                      {pdfState.totalPages})
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface InteractiveFooterModalProps {
  activeLegalPolicy: LegalPolicyKey | null;
  activeActionModal: ActionModalKey | null;
  onClose: () => void;
  onSubmitNewBook: (payload: {
    title: string;
    author: string;
    category: string;
  }) => void;
  onSubmitCommunityForm: (titleName: string) => void;
}

export const InteractiveFooterModal: React.FC<InteractiveFooterModalProps> = ({
  activeLegalPolicy,
  activeActionModal,
  onClose,
  onSubmitNewBook,
  onSubmitCommunityForm,
}) => {
  const [bookTitle, setBookTitle] = useState('');
  const [bookAuthor, setBookAuthor] = useState('');
  const [bookCategory, setBookCategory] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderMessage, setSenderMessage] = useState('');

  if (!activeLegalPolicy && !activeActionModal) return null;

  if (activeLegalPolicy) {
    const policy = LEGAL_POLICIES[activeLegalPolicy];
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legalModalHeading"
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 overflow-y-auto"
      >
        <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 my-8 relative">
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-serif font-bold uppercase tracking-widest text-[#141888]">
                  {policy.badge}
                </p>
                <h2
                  id="legalModalHeading"
                  className="font-serif text-xl sm:text-2xl font-bold text-slate-950 mt-1"
                >
                  {policy.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup dokumen resmi"
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="py-6 text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
              {policy.paragraphs.map((item, i) => (
                <p key={i}>
                  <strong className="text-slate-900">{item.heading}</strong>{' '}
                  {item.body}
                </p>
              ))}
              <div className="pt-4 border-t border-slate-200 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-[#141888] text-white text-xs font-bold hover:bg-[#0B0F4C] transition cursor-pointer"
                >
                  Mengerti &amp; Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeActionModal === 'tambah-buku') {
    const handleBookSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSubmitNewBook({
        title: bookTitle,
        author: bookAuthor,
        category: bookCategory,
      });
      setBookTitle('');
      setBookAuthor('');
      setBookCategory('');
    };

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="addBookModalHeading"
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 overflow-y-auto"
      >
        <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 my-8 relative">
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-serif font-bold uppercase tracking-widest text-[#141888]">
                  Pusat Bantuan · Kontribusi Pustaka
                </p>
                <h2
                  id="addBookModalHeading"
                  className="font-serif text-xl sm:text-2xl font-bold text-slate-950 mt-1"
                >
                  Tambahkan Buku ke Koleksi TBI
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup formulir tambah buku"
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBookSubmit} className="py-6 space-y-4">
              <div>
                <label
                  htmlFor="modalBookTitle"
                  className="block text-xs font-bold uppercase text-slate-700 mb-1"
                >
                  Judul Buku / Manuskrip
                </label>
                <input
                  id="modalBookTitle"
                  type="text"
                  required
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  placeholder="Contoh: Filsafat Nusantara & Kesadaran"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#141888]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="modalBookAuthor"
                    className="block text-xs font-bold uppercase text-slate-700 mb-1"
                  >
                    Penulis
                  </label>
                  <input
                    id="modalBookAuthor"
                    type="text"
                    required
                    value={bookAuthor}
                    onChange={(e) => setBookAuthor(e.target.value)}
                    placeholder="Nama Penulis"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#141888]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modalBookCategory"
                    className="block text-xs font-bold uppercase text-slate-700 mb-1"
                  >
                    Kategori Kajian
                  </label>
                  <input
                    id="modalBookCategory"
                    type="text"
                    required
                    value={bookCategory}
                    onChange={(e) => setBookCategory(e.target.value)}
                    placeholder="Contoh: Filsafat & Kesadaran"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#141888]"
                  />
                </div>
              </div>
              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#141888] text-white text-xs font-bold hover:bg-[#0B0F4C] transition cursor-pointer"
                >
                  Tambahkan ke Katalog
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const cfg = ACTION_MODAL_CONFIGS[activeActionModal!];
  const handleGenericSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitCommunityForm(cfg.title);
    setSenderName('');
    setSenderMessage('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="actionModalHeading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 overflow-y-auto"
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 my-8 relative">
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <p className="text-xs font-serif font-bold uppercase tracking-widest text-[#141888]">
                {cfg.badge}
              </p>
              <h2
                id="actionModalHeading"
                className="font-serif text-xl sm:text-2xl font-bold text-slate-950 mt-1"
              >
                {cfg.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela layanan"
              className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="py-6 space-y-4">
            <p className="text-slate-600 text-sm leading-relaxed">{cfg.desc}</p>
            <form onSubmit={handleGenericSubmit} className="space-y-3 pt-2">
              <div>
                <label
                  htmlFor="communitySenderName"
                  className="block text-xs font-bold uppercase text-slate-700 mb-1"
                >
                  Nama Lengkap Anda
                </label>
                <input
                  id="communitySenderName"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Masukkan nama Anda"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#141888]"
                />
              </div>
              <div>
                <label
                  htmlFor="communitySenderMessage"
                  className="block text-xs font-bold uppercase text-slate-700 mb-1"
                >
                  Pesan / Rincian Usulan
                </label>
                <textarea
                  id="communitySenderMessage"
                  rows={3}
                  required
                  value={senderMessage}
                  onChange={(e) => setSenderMessage(e.target.value)}
                  placeholder="Tuliskan rincian pesan atau kontribusi Anda..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#141888]"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#141888] text-white text-xs font-bold hover:bg-[#0B0F4C] transition cursor-pointer"
                >
                  Kirim Formulir
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
