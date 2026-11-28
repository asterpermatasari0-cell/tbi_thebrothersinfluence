import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SECTION_DATA,
  DEFAULT_ONLINE_BLOGS,
  DEFAULT_LIBRARY_BOOKS,
  DEFAULT_TEXT_FORMATTING,
  ORBIT_CODEX_SUBMENU,
  DEFAULT_CODEX_VOLUMES,
  DEFAULT_CODEX_BLOGS,
  updateSectionPillar,
  upsertOnlineBlog,
  deleteOnlineBlogById,
  addLibraryBook,
  filterOnlineBlogs,
  filterBlogsByProgram,
  paginateProgramBlogs,
  getPdfPageContent,
  filterLibraryBooks,
  growFontSize,
  shrinkFontSize,
  transformTextCase,
  applyQuickStylePreset,
  getFormattingInlineStyle,
  filterCodexBlogs,
  addCodexBlogEntry,
  getCodexPaginationState,
  getBlogPagesList,
  toggleBlogReadStatus,
  appendBlogNextPage,
  removeBlogNextPage,
  KAPSUL_WAKTU_SUBMENU,
  KAPSUL_WAKTU_FEATURES,
  GALERI_SENI_ARTWORKS,
  SEPHIROT_TEN_IMAGES,
  SEPHIROT_MATRIX_CONTENT,
  DEFAULT_SEPHIROT_BLOGS,
  getKapsulPdfPageContent,
  getGaleriSeniBlogPdfPageContent,
  getSephirotBlogPdfPageContent,
  GOLDEN_DAWN_SUBMENU,
  GOLDEN_DAWN_ITEMS,
  GOLDEN_DAWN_ENERGI_EMAS,
  getGoldenDawnVideoItem,
  getGoldenDawnBlogPdfPageContent,
  DONATUR_ABADI_SUBMENU,
  ETERNAL_ENDOWMENT_DONORS,
  MANUSCRIPT_DONORS,
  PENJAGA_GERBANG_CLOSING,
  filterEndowmentDonors,
  filterManuscriptDonors,
  getDonaturManuscriptPdfPageContent,
  DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY,
  upsertLibraryBook,
  deleteLibraryBookById,
  updateCodexVolume,
  upsertCodexBlogEntry,
  deleteCodexBlogById,
  upsertKapsulFeature,
  deleteKapsulFeatureById,
  upsertGaleriArtwork,
  deleteGaleriArtworkById,
  upsertSephirotBlog,
  deleteSephirotBlogById,
  upsertGoldenDawnItem,
  deleteGoldenDawnItemById,
  getVisibleGoldenDawnVideoEpisodes,
  upsertGoldenDawnVideoItem,
  deleteGoldenDawnVideoEpisode,
  upsertEnergiEmasPillar,
  deleteEnergiEmasPillarById,
  upsertEndowmentDonor,
  deleteEndowmentDonorById,
  upsertManuscriptDonor,
  deleteManuscriptDonorById,
  updateClosingTribute,
  buildUnifiedContentIndex,
  filterUnifiedContent,
  DEFAULT_SYSTEM_APPEARANCE,
  COLOR_THEME_PRESETS,
  SYSTEM_HEADING_FONTS,
  SYSTEM_BODY_FONTS,
  SYSTEM_FONT_PAIRS,
  FOUNDER_CONTENT_SUBMENU_ITEMS,
  applyColorPreset,
  updateCustomColors,
  applySystemFontChoice,
  applyFontPairPreset,
  isCustomColorThemeActive,
  buildAppearanceCssVars,
} from './sanctumLogic';

test('updateSectionPillar updates valid section and all 4 Beranda pillars have image, title, and desc', () => {
  for (const key of ['profil', 'online', 'kesadaran', 'visimisi'] as const) {
    assert.ok(DEFAULT_SECTION_DATA[key].title.length > 0);
    assert.ok(DEFAULT_SECTION_DATA[key].image.length > 0);
    assert.ok(DEFAULT_SECTION_DATA[key].desc.length > 0);
  }

  const res = updateSectionPillar(DEFAULT_SECTION_DATA, 'profil', {
    title: 'Sanctum Baru TBI',
    desc: 'Deskripsi baru perpustakaan.',
  });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.data.profil.title, 'Sanctum Baru TBI');
    assert.equal(res.data.profil.desc, 'Deskripsi baru perpustakaan.');
    assert.equal(res.data.profil.image, DEFAULT_SECTION_DATA.profil.image);
  }

  const invalid = updateSectionPillar(DEFAULT_SECTION_DATA, 'profil', {
    title: '   ',
    desc: 'Valid desc',
  });
  assert.equal(invalid.ok, false);
});

test('upsertOnlineBlog creates new PDF blog post with program and pdfTotalPages and updates existing blog post', () => {
  const createRes = upsertOnlineBlog(
    DEFAULT_ONLINE_BLOGS,
    {
      program: 'kesadaran',
      pdfTotalPages: 100,
      title: 'Hermeneutika Cahaya Klasik',
      image: '/src/assets/images/blog_classical_manuscript_1794078527333.jpg',
      author: 'Dewan Riset TBI',
      blog: 'Isi kajian mendalam tentang cahaya.',
      nextPages: ['Halaman lanjutan pertama.', 'Halaman lanjutan kedua.'],
    },
    '7 November 2026',
    999
  );
  assert.equal(createRes.ok, true);
  if (createRes.ok) {
    assert.equal(createRes.isUpdate, false);
    assert.equal(createRes.blogs.length, DEFAULT_ONLINE_BLOGS.length + 1);
    assert.equal(createRes.blogs[0].id, 999);
    assert.equal(createRes.blogs[0].program, 'kesadaran');
    assert.equal(createRes.blogs[0].pdfTotalPages, 100);
    assert.equal(createRes.blogs[0].title, 'Hermeneutika Cahaya Klasik');
    assert.equal(getBlogPagesList(createRes.blogs[0]).length, 3);
  }

  const updateRes = upsertOnlineBlog(
    DEFAULT_ONLINE_BLOGS,
    {
      editId: 101,
      program: 'online',
      pdfTotalPages: 100,
      title: 'Judul Revisi 101',
      image: DEFAULT_ONLINE_BLOGS[0].image,
      author: 'Kurator Utama',
      blog: 'Konten yang telah direvisi.',
      nextPages: ['Halaman 02 revisi'],
    },
    '7 November 2026'
  );
  assert.equal(updateRes.ok, true);
  if (updateRes.ok) {
    assert.equal(updateRes.isUpdate, true);
    assert.equal(updateRes.blogs[0].title, 'Judul Revisi 101');
    assert.equal(updateRes.blogs[0].author, 'Kurator Utama');
    assert.equal(getBlogPagesList(updateRes.blogs[0]).length, 2);
  }
});

test('Program Online and Program Kesadaran each have 4 PDF blogs per page (pages 1-100)', () => {
  assert.equal(DEFAULT_ONLINE_BLOGS.length, 8);
  const onlineList = filterBlogsByProgram(DEFAULT_ONLINE_BLOGS, 'online', '');
  const kesadaranList = filterBlogsByProgram(
    DEFAULT_ONLINE_BLOGS,
    'kesadaran',
    ''
  );
  assert.equal(onlineList.length, 4);
  assert.equal(kesadaranList.length, 4);

  const pagedOnline = paginateProgramBlogs(onlineList, 0, 4);
  assert.equal(pagedOnline.items.length, 4);
  assert.equal(pagedOnline.totalPages, 1);

  const pdfPage1 = getPdfPageContent(onlineList[0], 1);
  assert.equal(pdfPage1.currentPage, 1);
  assert.equal(pdfPage1.totalPages, 100);

  const pdfPage50 = getPdfPageContent(onlineList[0], 50);
  assert.equal(pdfPage50.currentPage, 50);
  assert.equal(pdfPage50.totalPages, 100);
  assert.ok(pdfPage50.heading.includes('Halaman PDF 50 dari 100'));

  const pdfPage100 = getPdfPageContent(kesadaranList[0], 100);
  assert.equal(pdfPage100.currentPage, 100);
  assert.equal(pdfPage100.totalPages, 100);
  assert.ok(pdfPage100.heading.includes('Halaman PDF 100 dari 100'));

  const withAddedPage = appendBlogNextPage(
    DEFAULT_ONLINE_BLOGS,
    101,
    'Halaman Selanjutnya 04'
  );
  assert.equal(getBlogPagesList(withAddedPage[0]).length, 4);

  const withRemovedPage = removeBlogNextPage(withAddedPage, 101);
  assert.equal(getBlogPagesList(withRemovedPage[0]).length, 3);

  const markedRead = toggleBlogReadStatus(DEFAULT_ONLINE_BLOGS, 102, true);
  assert.equal(markedRead.find((b) => b.id === 102)?.readByMember, true);

  const toggledUnread = toggleBlogReadStatus(markedRead, 102);
  assert.equal(toggledUnread.find((b) => b.id === 102)?.readByMember, false);
});

test('deleteOnlineBlogById removes matching blog post', () => {
  const remaining = deleteOnlineBlogById(DEFAULT_ONLINE_BLOGS, 102);
  assert.equal(remaining.length, DEFAULT_ONLINE_BLOGS.length - 1);
  assert.equal(remaining.some((b) => b.id === 102), false);
});

test('addLibraryBook prepends validated book with accession code', () => {
  const res = addLibraryBook(
    DEFAULT_LIBRARY_BOOKS,
    {
      title: 'Filsafat Nusantara & Kesadaran',
      author: 'R. Kartawidjaja',
      category: 'Filsafat & Kesadaran',
    },
    '2026',
    501
  );
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.books.length, DEFAULT_LIBRARY_BOOKS.length + 1);
    assert.equal(res.added.accession, 'ACC.TBI.2026.04');
    assert.equal(res.books[0].title, 'Filsafat Nusantara & Kesadaran');
  }

  const badRes = addLibraryBook(
    DEFAULT_LIBRARY_BOOKS,
    { title: '', author: 'Penulis', category: 'Sains' },
    '2026'
  );
  assert.equal(badRes.ok, false);
});

test('filterOnlineBlogs and filterLibraryBooks filter accurately', () => {
  const blogs = filterOnlineBlogs(DEFAULT_ONLINE_BLOGS, 'Biru Safir');
  assert.equal(blogs.length, 1);
  assert.equal(blogs[0].id, 102);

  const books = filterLibraryBooks(DEFAULT_LIBRARY_BOOKS, 'Sains & Esoteris', 'Geometri');
  assert.equal(books.length, 1);
  assert.equal(books[0].id, 3);
});

test('Tombol 1-4 formatting utilities (grow/shrink font, change case, styles, inline css)', () => {
  assert.equal(growFontSize(11), 12);
  assert.equal(growFontSize(48), 48);
  assert.equal(shrinkFontSize(11), 10);
  assert.equal(shrinkFontSize(8), 8);

  assert.equal(transformTextCase('sanctum kesadaran', 'uppercase'), 'SANCTUM KESADARAN');
  assert.equal(transformTextCase('SANCTUM KESADARAN', 'lowercase'), 'sanctum kesadaran');
  assert.equal(transformTextCase('sanctum kesadaran tbi', 'capitalize'), 'Sanctum Kesadaran Tbi');
  assert.equal(transformTextCase('halo dunia. ini kalimat kedua.', 'sentence'), 'Halo dunia. Ini kalimat kedua.');
  assert.equal(transformTextCase('Tbi', 'toggle'), 'tBI');

  const h1Config = applyQuickStylePreset(DEFAULT_TEXT_FORMATTING, 'Heading 1');
  assert.equal(h1Config.fontSize, 20);
  assert.equal(h1Config.bold, true);
  assert.equal(h1Config.stylePreset, 'Heading 1');

  const css = getFormattingInlineStyle({
    fontSize: 22,
    stylePreset: 'No Spacing',
    align: 'justify',
    bold: true,
    italic: true,
    underline: true,
  });
  assert.equal(css.fontSize, '32px');
  assert.equal(css.textAlign, 'justify');
  assert.equal(css.fontWeight, '700');
  assert.equal(css.fontStyle, 'italic');
  assert.equal(css.textDecoration, 'underline');
  assert.equal(css.lineHeight, '1.25');
});

test('Orbit Codex submenu, front sections, 6 dedicated volumes, and Rak Blog Codex filtering/creation', () => {
  assert.equal(ORBIT_CODEX_SUBMENU.length, 10);
  assert.equal(ORBIT_CODEX_SUBMENU[0].label, 'Rak Blog Codex');
  assert.equal(ORBIT_CODEX_SUBMENU[1].label, 'Apa Itu Codex');
  assert.equal(ORBIT_CODEX_SUBMENU[2].label, 'Pengantar Codex');
  assert.equal(ORBIT_CODEX_SUBMENU[3].label, 'Memahami Codex');
  assert.equal(ORBIT_CODEX_SUBMENU[4].label, 'Codex 01');
  assert.equal(ORBIT_CODEX_SUBMENU[9].label, 'Codex 06');
  assert.equal(ORBIT_CODEX_SUBMENU[0].isDedicatedPage, false);
  assert.equal(ORBIT_CODEX_SUBMENU[4].isDedicatedPage, true);
  assert.equal(DEFAULT_CODEX_VOLUMES.length, 6);
  assert.equal(DEFAULT_CODEX_VOLUMES[0].chapters.length, 3);
  assert.equal(DEFAULT_CODEX_VOLUMES[0].chapters[0].number, 'Halaman 01');
  assert.equal(DEFAULT_CODEX_VOLUMES[0].chapters[1].number, 'Halaman 02');
  assert.equal(DEFAULT_CODEX_VOLUMES[0].chapters[2].number, 'Halaman 03');

  const p1 = getCodexPaginationState(DEFAULT_CODEX_VOLUMES[0], 0);
  assert.equal(p1.currentPageCode, '01');
  assert.equal(p1.hasNextPage, true);
  assert.equal(p1.nextButtonLabel, 'Lanjutkan Halaman 02');

  const p2 = getCodexPaginationState(DEFAULT_CODEX_VOLUMES[0], 1);
  assert.equal(p2.currentPageCode, '02');
  assert.equal(p2.hasNextPage, true);
  assert.equal(p2.nextButtonLabel, 'Lanjutkan Halaman 03 (Akhir Materi)');

  const p3 = getCodexPaginationState(DEFAULT_CODEX_VOLUMES[0], 2);
  assert.equal(p3.currentPageCode, '03');
  assert.equal(p3.isFinalPage, true);
  assert.equal(p3.nextButtonLabel, 'Akhir Materi Codex 01 Selesai');

  const filtered = filterCodexBlogs(DEFAULT_CODEX_BLOGS, 'Codex 02', 'Astrolab');
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].id, 202);

  const addRes = addCodexBlogEntry(
    DEFAULT_CODEX_BLOGS,
    {
      codexCode: 'Codex 04',
      title: 'Etika Dialektika Persaudaraan',
      author: 'Dewan Etika TBI',
      image: DEFAULT_CODEX_BLOGS[0].image,
      content: 'Kajian mendalam tentang kepemimpinan persaudaraan.',
    },
    '9 November 2026',
    777
  );
  assert.equal(addRes.ok, true);
  if (addRes.ok) {
    assert.equal(addRes.entries.length, DEFAULT_CODEX_BLOGS.length + 1);
    assert.equal(addRes.added.id, 777);
    assert.equal(addRes.added.codexCode, 'Codex 04');
  }
});

test('Kapsul Waktu (Kunci Standardisasi) submenu, 10 Galeri Seni scroll images, Peta Sephirot 10 images, and PDF reader', () => {
  assert.equal(KAPSUL_WAKTU_SUBMENU.length, 9);
  assert.equal(KAPSUL_WAKTU_SUBMENU[0].label, 'Apa Itu Kapsul Waktu');
  assert.equal(KAPSUL_WAKTU_SUBMENU[1].label, 'Codex 1');
  assert.equal(KAPSUL_WAKTU_SUBMENU[6].label, 'Codex 6');
  assert.equal(KAPSUL_WAKTU_SUBMENU[7].label, 'Galeri Seni');
  assert.equal(KAPSUL_WAKTU_SUBMENU[8].label, 'Peta Sephirot');

  assert.equal(KAPSUL_WAKTU_FEATURES.length, 9);
  assert.equal(GALERI_SENI_ARTWORKS.length, 10);
  assert.equal(GALERI_SENI_ARTWORKS[0].blogNumberLabel, 'Blog 01 / 10');
  assert.equal(GALERI_SENI_ARTWORKS[9].blogNumberLabel, 'Blog 10 / 10');
  const galeriBlogPage1 = getGaleriSeniBlogPdfPageContent(GALERI_SENI_ARTWORKS[0], 1);
  assert.equal(galeriBlogPage1.currentPage, 1);
  assert.equal(galeriBlogPage1.totalPages, 100);
  assert.ok(galeriBlogPage1.body.includes('Halaman 1 dari 100'));
  assert.ok(galeriBlogPage1.body.includes('Baca Blog'));
  assert.equal(SEPHIROT_TEN_IMAGES.length, 10);
  assert.equal(SEPHIROT_MATRIX_CONTENT.matrixTitle, 'Apa Itu Matriks?');
  assert.equal(SEPHIROT_MATRIX_CONTENT.gambar1First.badge, 'Gambar 1');
  assert.equal(SEPHIROT_MATRIX_CONTENT.gambar1Second.badge, 'Gambar 1');
  assert.equal(SEPHIROT_MATRIX_CONTENT.esotericTruthTitle, 'Kebenaran Esoteris');

  const pdfPage1 = getKapsulPdfPageContent(KAPSUL_WAKTU_FEATURES[0], 1);
  assert.equal(pdfPage1.currentPage, 1);
  assert.equal(pdfPage1.totalPages, 100);
  assert.ok(pdfPage1.heading.includes('Halaman PDF 1 dari 100'));

  const pdfPage75 = getKapsulPdfPageContent(KAPSUL_WAKTU_FEATURES[8], 75);
  assert.equal(pdfPage75.currentPage, 75);
  assert.equal(pdfPage75.totalPages, 100);
  assert.ok(pdfPage75.heading.includes('Peta Sephirot'));

  assert.equal(DEFAULT_SEPHIROT_BLOGS.length, 13);
  const sepBlogPage1 = getSephirotBlogPdfPageContent(DEFAULT_SEPHIROT_BLOGS[0], 1);
  assert.equal(sepBlogPage1.currentPage, 1);
  assert.equal(sepBlogPage1.totalPages, 100);
  assert.ok(sepBlogPage1.body.includes('Halaman 1 dari 100'));
  assert.ok(sepBlogPage1.body.includes('Baca Blog'));
  const sepBlogPage2 = getSephirotBlogPdfPageContent(DEFAULT_SEPHIROT_BLOGS[0], 2);
  assert.equal(sepBlogPage2.currentPage, 2);
  assert.equal(sepBlogPage2.totalPages, 100);
  assert.ok(sepBlogPage2.body.includes('Halaman 2 dari 100'));

  const codexConceptualBlogs = KAPSUL_WAKTU_FEATURES.slice(1, 7);
  assert.equal(codexConceptualBlogs.length, 6);
  for (const doc of codexConceptualBlogs) {
    assert.equal(doc.isConceptualBlog, true);
    assert.ok(doc.blogCategoryLabel?.includes('Konseptual Blog'));
    const p1 = getKapsulPdfPageContent(doc, 1);
    assert.equal(p1.currentPage, 1);
    assert.equal(p1.totalPages, 100);
    assert.ok(p1.body.includes('Halaman 1 dari 100'));
    assert.ok(p1.body.includes('Baca Blog'));
  }
});

test('Golden Dawn submenu (separate pages), Golden Dawn items (Gambar, Judul, Deskripsi), Media Video 1-100, and Energi Emas (2 Persimpangan, Kemuliaan Independen, Matriks Pertempuran)', () => {
  assert.equal(GOLDEN_DAWN_SUBMENU.length, 4);
  assert.equal(GOLDEN_DAWN_SUBMENU[0].id, 'apa-itu-golden-dawn');
  assert.equal(GOLDEN_DAWN_SUBMENU[0].label, 'Apa Itu Golden Dawn?');
  assert.equal(GOLDEN_DAWN_SUBMENU[1].id, 'golden-dawn');
  assert.equal(GOLDEN_DAWN_SUBMENU[1].label, 'Golden Dawn');
  assert.equal(GOLDEN_DAWN_SUBMENU[2].id, 'media-video');
  assert.equal(GOLDEN_DAWN_SUBMENU[2].label, 'Media Video (1–100)');
  assert.equal(GOLDEN_DAWN_SUBMENU[3].id, 'energi-emas');
  assert.equal(GOLDEN_DAWN_SUBMENU[3].label, 'Energi Emas');
  for (const item of GOLDEN_DAWN_SUBMENU) {
    assert.equal(item.isSeparatePage, true);
  }

  assert.equal(GOLDEN_DAWN_ITEMS.length, 6);
  for (const gdItem of GOLDEN_DAWN_ITEMS) {
    assert.ok(gdItem.image.length > 0);
    assert.ok(gdItem.title.length > 0);
    assert.ok(gdItem.description.length > 0);
    const pdf1 = getGoldenDawnBlogPdfPageContent(gdItem, 1);
    assert.equal(pdf1.currentPage, 1);
    assert.equal(pdf1.totalPages, 100);
    assert.ok(pdf1.body.includes('Halaman 1 dari 100'));
  }

  const vid1 = getGoldenDawnVideoItem(1);
  assert.equal(vid1.episodeNumber, 1);
  assert.equal(vid1.totalEpisodes, 100);
  assert.ok(vid1.title.includes('Media Video 1 dari 100'));
  assert.ok(vid1.description.includes('Episode 1 dari 100'));

  const vid100 = getGoldenDawnVideoItem(100);
  assert.equal(vid100.episodeNumber, 100);
  assert.equal(vid100.totalEpisodes, 100);
  assert.ok(vid100.title.includes('Media Video 100 dari 100'));

  assert.equal(GOLDEN_DAWN_ENERGI_EMAS.length, 3);
  assert.equal(GOLDEN_DAWN_ENERGI_EMAS[0].title, '2 Persimpangan');
  assert.equal(GOLDEN_DAWN_ENERGI_EMAS[1].title, 'Kemuliaan Independen');
  assert.equal(GOLDEN_DAWN_ENERGI_EMAS[2].title, 'Matriks Pertempuran');
});

test('Donatur Abadi (Eternal Donors) submenu, Profil Donatur filtering, Donatur Naskah filtering & PDF reader, and Penutup gatekeeper tribute', () => {
  assert.equal(DONATUR_ABADI_SUBMENU.length, 3);
  assert.equal(DONATUR_ABADI_SUBMENU[0].id, 'profil-donatur');
  assert.equal(DONATUR_ABADI_SUBMENU[0].label, 'Riwayat Dana Abadi');
  assert.equal(DONATUR_ABADI_SUBMENU[0].pageTitle, 'Profil Donatur');
  assert.equal(DONATUR_ABADI_SUBMENU[1].id, 'donatur-naskah');
  assert.equal(DONATUR_ABADI_SUBMENU[1].label, 'Riwayat Naskah');
  assert.equal(DONATUR_ABADI_SUBMENU[1].pageTitle, 'Donatur Naskah');
  assert.equal(DONATUR_ABADI_SUBMENU[2].id, 'penutup');
  assert.equal(DONATUR_ABADI_SUBMENU[2].label, 'Penutup');
  assert.ok(
    DONATUR_ABADI_SUBMENU[2].subtitle
      .toLowerCase()
      .includes('penjaga gerbang lentera esoteris')
  );

  assert.ok(ETERNAL_ENDOWMENT_DONORS.length >= 4);
  const filteredDonors = filterEndowmentDonors(
    ETERNAL_ENDOWMENT_DONORS,
    'Vance',
    'Pelindung Utama Lentera'
  );
  assert.equal(filteredDonors.length, 1);
  assert.equal(filteredDonors[0].id, 502);

  assert.ok(MANUSCRIPT_DONORS.length >= 4);
  const filteredManuscripts = filterManuscriptDonors(
    MANUSCRIPT_DONORS,
    'Geometri',
    'Arsip Geometri Sakral'
  );
  assert.equal(filteredManuscripts.length, 1);
  assert.equal(filteredManuscripts[0].donorName, 'S. M. Sterling');

  const msPdf1 = getDonaturManuscriptPdfPageContent(MANUSCRIPT_DONORS[0], 1);
  assert.equal(msPdf1.currentPage, 1);
  assert.equal(msPdf1.totalPages, 100);
  assert.ok(msPdf1.body.includes('Halaman 1 dari 100'));

  const msPdf100 = getDonaturManuscriptPdfPageContent(MANUSCRIPT_DONORS[0], 100);
  assert.equal(msPdf100.currentPage, 100);
  assert.equal(msPdf100.totalPages, 100);

  assert.ok(
    PENJAGA_GERBANG_CLOSING.title
      .toLowerCase()
      .includes('penjaga gerbang lentera esoteris')
  );
  assert.ok(PENJAGA_GERBANG_CLOSING.tributeParagraphs.length >= 3);
  assert.ok(PENJAGA_GERBANG_CLOSING.honoredGatekeepers.length >= 3);
});

test('Founder Dashboard full CRUD authority across Katalog, Codex, Kapsul Waktu, Golden Dawn (incl. Video 1-100+), Donatur Abadi, and Unified Ecosystem Index', () => {
  // 1. Library Book Upsert + Delete
  const bookAdd = upsertLibraryBook(
    DEFAULT_LIBRARY_BOOKS,
    {
      title: 'Arsip Hermeneutika Baru',
      author: 'Pendiri TBI',
      category: 'Filsafat & Kesadaran',
      year: '2026',
    },
    9001
  );
  assert.equal(bookAdd.ok, true);
  if (bookAdd.ok) {
    assert.equal(bookAdd.isUpdate, false);
    const bookEdit = upsertLibraryBook(bookAdd.books, {
      editId: 9001,
      title: 'Arsip Hermeneutika Revisi',
      author: 'Pendiri TBI',
      category: 'Filsafat & Kesadaran',
      year: '2026',
    });
    assert.equal(bookEdit.ok, true);
    if (bookEdit.ok) {
      assert.equal(bookEdit.isUpdate, true);
      assert.equal(bookEdit.books[0].title, 'Arsip Hermeneutika Revisi');
      const afterDel = deleteLibraryBookById(bookEdit.books, 9001);
      assert.equal(afterDel.length, DEFAULT_LIBRARY_BOOKS.length);
    }
  }

  // 2. Orbit Codex Volume Update & Blog Upsert/Delete
  const volUpdate = updateCodexVolume(DEFAULT_CODEX_VOLUMES, 'codex-01', {
    ...DEFAULT_CODEX_VOLUMES[0],
    title: 'Codex 01 — Revisi Pendiri',
  });
  assert.equal(volUpdate.ok, true);
  if (volUpdate.ok) {
    assert.equal(volUpdate.volumes[0].title, 'Codex 01 — Revisi Pendiri');
  }

  const cbRes = upsertCodexBlogEntry(
    DEFAULT_CODEX_BLOGS,
    {
      codexCode: 'Codex 02',
      title: 'Anotasi Baru Pendiri',
      author: 'Pendiri TBI',
      image: DEFAULT_CODEX_BLOGS[0].image,
      content: 'Konten uji anotasi codex.',
    },
    '10 November 2026',
    8801
  );
  assert.equal(cbRes.ok, true);
  if (cbRes.ok) {
    assert.equal(deleteCodexBlogById(cbRes.entries, 8801).length, DEFAULT_CODEX_BLOGS.length);
  }

  // 3. Kapsul Waktu: Feature, Galeri Seni, Sephirot Upsert + Delete
  const kwFeat = upsertKapsulFeature(
    KAPSUL_WAKTU_FEATURES,
    {
      label: 'Codex Ekstra',
      standardKey: 'STD-KW-EXTRA',
      title: 'Konseptual Blog Ekstra Pendiri',
      subtitle: 'Subjudul Uji',
      image: KAPSUL_WAKTU_FEATURES[0].image,
      description: 'Deskripsi uji kapsul waktu.',
      keyPoints: ['Poin 1'],
      pdfDocumentCode: 'PDF-KW-EX.TBI',
      pdfTotalPages: 100,
      pdfOpeningPages: ['Halaman 1 uji'],
      isConceptualBlog: true,
    },
    777
  );
  assert.equal(kwFeat.ok, true);
  if (kwFeat.ok) {
    assert.equal(deleteKapsulFeatureById(kwFeat.features, kwFeat.saved.id).length, KAPSUL_WAKTU_FEATURES.length);
  }

  const galRes = upsertGaleriArtwork(
    GALERI_SENI_ARTWORKS,
    {
      title: 'Lukisan Cahaya Baru',
      image: GALERI_SENI_ARTWORKS[0].image,
      description: 'Deskripsi karya baru.',
      medium: 'Digital Sakral',
      archiveCode: 'ART-GS-11.TBI',
      author: 'Pendiri',
      pages: ['Halaman 1 karya baru'],
    },
    '10 November 2026',
    7701
  );
  assert.equal(galRes.ok, true);
  if (galRes.ok) {
    assert.equal(deleteGaleriArtworkById(galRes.artworks, 7701).length, GALERI_SENI_ARTWORKS.length);
  }

  const sepRes = upsertSephirotBlog(
    DEFAULT_SEPHIROT_BLOGS,
    {
      code: 'BLOG-SEP-14.TBI',
      sephirotScope: 'Daath',
      pillar: 'Pilar Tengah',
      esotericMeaning: 'Pengetahuan Tersembunyi',
      title: 'Konsep Blog 14 — Uji Tambah',
      author: 'Pendiri',
      image: DEFAULT_SEPHIROT_BLOGS[0].image,
      summary: 'Ringkasan uji sephirot.',
      pages: ['Halaman 1 sephirot'],
    },
    '10 November 2026',
    7702
  );
  assert.equal(sepRes.ok, true);
  if (sepRes.ok) {
    assert.equal(deleteSephirotBlogById(sepRes.blogs, 7702).length, DEFAULT_SEPHIROT_BLOGS.length);
  }

  // 4. Golden Dawn: Item, Video Registry (edit 1, add 101, delete 2), Energi Emas
  const gdAdd = upsertGoldenDawnItem(
    GOLDEN_DAWN_ITEMS,
    {
      code: 'GD-TEST-07',
      category: 'Golden Dawn · Uji',
      image: GOLDEN_DAWN_ITEMS[0].image,
      title: 'Golden Dawn VII — Uji Pendiri',
      description: 'Deskripsi item baru Golden Dawn.',
      author: 'Pendiri TBI',
      pages: ['Halaman 1 uji GD'],
    },
    '10 November 2026',
    7801
  );
  assert.equal(gdAdd.ok, true);
  if (gdAdd.ok) {
    assert.equal(deleteGoldenDawnItemById(gdAdd.items, 7801).length, GOLDEN_DAWN_ITEMS.length);
  }

  const vidAddExtra = upsertGoldenDawnVideoItem(DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY, {
    title: 'Media Video 101 — Episode Tambahan Pendiri',
    description: 'Episode tambahan di luar 100.',
    duration: '15:00',
    category: 'Seri Tambahan',
    thumbnail: GOLDEN_DAWN_ITEMS[0].image,
    keyTakeaways: ['Poin A'],
  });
  assert.equal(vidAddExtra.ok, true);
  if (vidAddExtra.ok) {
    assert.equal(vidAddExtra.saved.episodeNumber, 101);
    const afterDelBuiltIn = deleteGoldenDawnVideoEpisode(vidAddExtra.registry, 2);
    const visible = getVisibleGoldenDawnVideoEpisodes(afterDelBuiltIn);
    assert.equal(visible.length, 100); // 99 built-in + 1 extra (ep 101)
    assert.equal(visible.some((v) => v.episodeNumber === 2), false);
    assert.equal(visible.some((v) => v.episodeNumber === 101), true);
  }

  const eeAdd = upsertEnergiEmasPillar(
    GOLDEN_DAWN_ENERGI_EMAS,
    {
      title: 'Pilar Keempat Uji',
      subtitle: 'Subjudul Pilar 4',
      image: GOLDEN_DAWN_ENERGI_EMAS[0].image,
      description: 'Deskripsi pilar 4.',
      corePrinciples: ['Prinsip 1'],
      blogTitle: 'Blog Pilar 4',
      blogDescription: 'Desc blog pilar 4',
      blogAuthor: 'Pendiri',
    },
    '10 November 2026',
    7802
  );
  assert.equal(eeAdd.ok, true);
  if (eeAdd.ok) {
    assert.equal(deleteEnergiEmasPillarById(eeAdd.pillars, eeAdd.saved.id).length, GOLDEN_DAWN_ENERGI_EMAS.length);
  }

  // 5. Donatur Abadi: Endowment Donor, Manuscript Donor, Closing Tribute
  const donorAdd = upsertEndowmentDonor(
    ETERNAL_ENDOWMENT_DONORS,
    {
      name: 'Donatur Uji Abadi',
      titleRole: 'Wali Uji',
      tier: 'Wali Dana Abadi',
      endowmentFund: 'Dana Abadi Uji',
      endowmentYear: '2026 – Abadi',
      legacyContribution: 'Beasiswa Uji',
      biography: 'Biografi singkat donatur uji.',
      motto: 'Motto uji.',
      milestones: ['2026: Uji'],
      portrait: ETERNAL_ENDOWMENT_DONORS[0].portrait,
    },
    7901
  );
  assert.equal(donorAdd.ok, true);
  if (donorAdd.ok) {
    assert.equal(deleteEndowmentDonorById(donorAdd.donors, 7901).length, ETERNAL_ENDOWMENT_DONORS.length);
  }

  const msAdd = upsertManuscriptDonor(
    MANUSCRIPT_DONORS,
    {
      manuscriptTitle: 'Naskah Uji Klasik',
      donorName: 'Donatur Naskah Uji',
      originEra: 'Abad ke-19',
      donatedDate: '10 November 2026',
      category: 'Naskah Filsafat & Kosmologi',
      conditionStatus: 'Baik',
      provenanceSummary: 'Ringkasan uji naskah.',
      restorationHistory: ['2026: Restorasi uji'],
      coverImage: MANUSCRIPT_DONORS[0].coverImage,
      pages: ['Halaman 1 naskah uji'],
    },
    7902
  );
  assert.equal(msAdd.ok, true);
  if (msAdd.ok) {
    assert.equal(deleteManuscriptDonorById(msAdd.manuscripts, 7902).length, MANUSCRIPT_DONORS.length);
  }

  const closingRes = updateClosingTribute(PENJAGA_GERBANG_CLOSING, {
    title: 'Ucapan Penutup Diperbarui Pendiri',
  });
  assert.equal(closingRes.ok, true);
  if (closingRes.ok) {
    assert.equal(closingRes.closing.title, 'Ucapan Penutup Diperbarui Pendiri');
  }

  // 6. Unified Content Index across all 6 modules
  const index = buildUnifiedContentIndex({
    sectionData: DEFAULT_SECTION_DATA,
    onlineBlogs: DEFAULT_ONLINE_BLOGS,
    libraryBooks: DEFAULT_LIBRARY_BOOKS,
    codexVolumes: DEFAULT_CODEX_VOLUMES,
    codexBlogs: DEFAULT_CODEX_BLOGS,
    kapsulFeatures: KAPSUL_WAKTU_FEATURES,
    galeriArtworks: GALERI_SENI_ARTWORKS,
    sephirotBlogs: DEFAULT_SEPHIROT_BLOGS,
    goldenDawnItems: GOLDEN_DAWN_ITEMS,
    videoRegistry: DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY,
    energiEmasPillars: GOLDEN_DAWN_ENERGI_EMAS,
    endowmentDonors: ETERNAL_ENDOWMENT_DONORS,
    manuscriptDonors: MANUSCRIPT_DONORS,
    closingTribute: PENJAGA_GERBANG_CLOSING,
  });
  const modulesPresent = new Set(index.map((r) => r.module));
  assert.equal(modulesPresent.has('beranda'), true);
  assert.equal(modulesPresent.has('katalog'), true);
  assert.equal(modulesPresent.has('codex'), true);
  assert.equal(modulesPresent.has('kapsul'), true);
  assert.equal(modulesPresent.has('golden-dawn'), true);
  assert.equal(modulesPresent.has('donatur'), true);

  const gdFiltered = filterUnifiedContent(index, 'golden-dawn', 'Matriks');
  assert.ok(gdFiltered.length >= 1);
  assert.equal(gdFiltered[0].targetView, 'golden-dawn');
});

test('System-wide color choices, system font selector submenu, mobile reading scale, and unified content management submenu', () => {
  assert.equal(COLOR_THEME_PRESETS.length, 5);
  assert.equal(SYSTEM_HEADING_FONTS.length, 6);
  assert.equal(SYSTEM_BODY_FONTS.length, 6);
  assert.equal(SYSTEM_FONT_PAIRS.length, 4);
  assert.equal(FOUNDER_CONTENT_SUBMENU_ITEMS.length, 12);

  // Default state should not activate custom override attribute
  assert.equal(isCustomColorThemeActive(DEFAULT_SYSTEM_APPEARANCE), false);

  // Switching color preset
  const emerald = applyColorPreset(DEFAULT_SYSTEM_APPEARANCE, 'emerald-sanctum');
  assert.equal(emerald.paletteId, 'emerald-sanctum');
  assert.equal(emerald.primaryColor, '#065F46');
  assert.equal(isCustomColorThemeActive(emerald), true);

  // Custom color adjustment switches paletteId to 'kustom'
  const custom = updateCustomColors(emerald, { primaryColor: '#1E40AF', goldColor: '#F59E0B' });
  assert.equal(custom.paletteId, 'kustom');
  assert.equal(custom.primaryColor, '#1E40AF');
  assert.equal(custom.goldColor, '#F59E0B');

  // Selecting system heading & body fonts + mobile reading comfort scale
  const fontApplied = applySystemFontChoice(custom, {
    headingFontId: 'playfair',
    bodyFontId: 'source-serif',
    fontScale: 1.08,
    readingLineHeight: 1.95,
  });
  assert.equal(fontApplied.headingFontId, 'playfair');
  assert.equal(fontApplied.bodyFontId, 'source-serif');
  assert.equal(fontApplied.fontScale, 1.08);
  assert.equal(fontApplied.readingLineHeight, 1.95);

  const vars = buildAppearanceCssVars(fontApplied);
  assert.ok(vars['--tbi-font-heading'].includes('Playfair Display'));
  assert.ok(vars['--tbi-font-body'].includes('Source Serif 4'));
  assert.equal(vars['--tbi-primary'], '#1E40AF');
  assert.equal(vars['--tbi-font-scale'], '1.08');
  assert.equal(vars['--tbi-reading-leading'], '1.95');

  // Applying font pair preset
  const paired = applyFontPairPreset(fontApplied, 'mobile-beta-comfort');
  assert.equal(paired.headingFontId, 'lora');
  assert.equal(paired.bodyFontId, 'nunito-sans');
});




