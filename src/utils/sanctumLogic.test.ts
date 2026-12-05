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
  getOnlineBlogArticlePages,
  getOnlineBlogExcerpt,
  getOnlineBlogArticleContent,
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
  getKapsulFeatureArticlePages,
  getKapsulFeatureReaderState,
  getGaleriArtworkReaderState,
  getSephirotBlogReaderState,
  DEFAULT_WEB_REFLEKSI_ARTICLES,
  DEFAULT_HEALING_SANCTUM_ITEMS,
  getWebRefleksiReaderState,
  getHealingSanctumReaderState,
  upsertWebRefleksiArticle,
  deleteWebRefleksiArticleById,
  GOLDEN_DAWN_SUBMENU,
  GOLDEN_DAWN_ITEMS,
  GOLDEN_DAWN_ENERGI_EMAS,
  getGoldenDawnVideoItem,
  getGoldenDawnBlogPdfPageContent,
  getGoldenDawnItemReaderState,
  getEnergiEmasPillarReaderState,
  DONATUR_ABADI_SUBMENU,
  ETERNAL_ENDOWMENT_DONORS,
  MANUSCRIPT_DONORS,
  PENJAGA_GERBANG_CLOSING,
  filterEndowmentDonors,
  filterManuscriptDonors,
  getDonaturManuscriptPdfPageContent,
  getEndowmentDonorReaderState,
  getManuscriptDonorReaderState,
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
  normalizePagesList,
  getSectionPagesList,
  getCodexVolumePagesList,
  getCodexVolumeReaderPages,
  getCodexVolumeReaderState,
  getCodexBlogPagesList,
  getCodexBlogExcerpt,
  getCodexBlogReaderState,
  getKapsulFeaturePagesList,
  getGaleriPagesList,
  getSephirotPagesList,
  getGoldenDawnItemPagesList,
  getGoldenDawnVideoPagesList,
  getEnergiEmasPagesList,
  getEndowmentDonorPagesList,
  getManuscriptDonorPagesList,
  moveArrayItem,
  moveMatchingArrayItem,
  getNormalizedGoldenDawnEpisodeOrder,
  reorderGoldenDawnVideoEpisode,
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

test('Kapsul Waktu submenu, Galeri Seni, Peta Sephirot, Web Refleksi TBI, and PDF reader', () => {
  assert.equal(KAPSUL_WAKTU_SUBMENU.length, 10);
  assert.equal(KAPSUL_WAKTU_SUBMENU[0].label, 'Apa Itu Kapsul Waktu');
  assert.equal(KAPSUL_WAKTU_SUBMENU[1].label, 'Codex 1');
  assert.equal(KAPSUL_WAKTU_SUBMENU[6].label, 'Codex 6');
  assert.equal(KAPSUL_WAKTU_SUBMENU[7].label, 'Galeri Seni');
  assert.equal(KAPSUL_WAKTU_SUBMENU[8].label, 'Peta Sephirot');
  assert.equal(KAPSUL_WAKTU_SUBMENU[9].label, 'Web Refleksi TBI');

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

test('normalizePagesList trims empty items and handles fallback gracefully', () => {
  assert.deepEqual(
    normalizePagesList(['  Hal 1  ', '', '   ', 'Hal 2'], 'Fallback'),
    ['Hal 1', 'Hal 2']
  );
  assert.deepEqual(normalizePagesList(undefined, '  Teks Utama  '), [
    'Teks Utama',
  ]);
  assert.deepEqual(normalizePagesList(['', '   '], 'Cadangan'), ['Cadangan']);
  assert.deepEqual(normalizePagesList([], ''), []);
});

test('All 11 get*PagesList helpers support both explicit pages[] arrays and legacy fallback without .pages', () => {
  // 1. SectionPillar
  assert.deepEqual(
    getSectionPagesList({ ...DEFAULT_SECTION_DATA.profil, pages: ['P1', 'P2'] }),
    ['P1', 'P2']
  );
  assert.deepEqual(
    getSectionPagesList({
      title: 'Legacy',
      image: 'img.jpg',
      desc: 'Legacy Desc',
    }),
    ['Legacy Desc']
  );

  // 2. CodexVolume
  assert.deepEqual(
    getCodexVolumePagesList({
      ...DEFAULT_CODEX_VOLUMES[0],
      pages: ['Vol Hal 1', 'Vol Hal 2'],
    }),
    ['Vol Hal 1', 'Vol Hal 2']
  );
  const legacyVol = { ...DEFAULT_CODEX_VOLUMES[0], pages: undefined };
  assert.equal(
    getCodexVolumePagesList(legacyVol).length,
    DEFAULT_CODEX_VOLUMES[0].chapters.length
  );

  // 3. CodexBlogEntry
  assert.deepEqual(
    getCodexBlogPagesList({
      ...DEFAULT_CODEX_BLOGS[0],
      pages: ['CB1', 'CB2', 'CB3'],
    }),
    ['CB1', 'CB2', 'CB3']
  );
  assert.deepEqual(
    getCodexBlogPagesList({ ...DEFAULT_CODEX_BLOGS[0], pages: undefined }),
    [DEFAULT_CODEX_BLOGS[0].content]
  );

  // 4. KapsulWaktuFeatureDoc
  assert.deepEqual(
    getKapsulFeaturePagesList({
      ...KAPSUL_WAKTU_FEATURES[0],
      pages: ['KW1', 'KW2'],
    }),
    ['KW1', 'KW2']
  );
  const legacyKw = getKapsulFeaturePagesList({
    ...KAPSUL_WAKTU_FEATURES[0],
    pages: undefined,
  });
  assert.ok(legacyKw.length >= 1);

  // 5. GaleriSeniArtwork
  assert.deepEqual(
    getGaleriPagesList({
      ...GALERI_SENI_ARTWORKS[0],
      pages: ['GS1', 'GS2'],
    }),
    ['GS1', 'GS2']
  );
  const legacyGal = getGaleriPagesList({
    ...GALERI_SENI_ARTWORKS[0],
    pages: [],
  });
  assert.deepEqual(legacyGal, [GALERI_SENI_ARTWORKS[0].description]);

  // 6. SephirotBlogEntry
  assert.deepEqual(
    getSephirotPagesList({
      ...DEFAULT_SEPHIROT_BLOGS[0],
      pages: ['SP1', 'SP2'],
    }),
    ['SP1', 'SP2']
  );
  assert.deepEqual(
    getSephirotPagesList({ ...DEFAULT_SEPHIROT_BLOGS[0], pages: [] }),
    [DEFAULT_SEPHIROT_BLOGS[0].summary]
  );

  // 7. GoldenDawnConceptBlogItem
  assert.deepEqual(
    getGoldenDawnItemPagesList({
      ...GOLDEN_DAWN_ITEMS[0],
      pages: ['GD1', 'GD2'],
    }),
    ['GD1', 'GD2']
  );
  assert.deepEqual(
    getGoldenDawnItemPagesList({ ...GOLDEN_DAWN_ITEMS[0], pages: [] }),
    [GOLDEN_DAWN_ITEMS[0].description]
  );

  // 8. GoldenDawnVideoItem
  const baseVid = getGoldenDawnVideoItem(1);
  assert.deepEqual(
    getGoldenDawnVideoPagesList({ ...baseVid, pages: ['V1', 'V2'] }),
    ['V1', 'V2']
  );
  assert.deepEqual(
    getGoldenDawnVideoPagesList({ ...baseVid, pages: undefined }),
    [baseVid.description]
  );

  // 9. GoldenDawnEnergiEmasPillar
  assert.deepEqual(
    getEnergiEmasPagesList({
      ...GOLDEN_DAWN_ENERGI_EMAS[0],
      pages: ['EE1', 'EE2'],
    }),
    ['EE1', 'EE2']
  );
  assert.deepEqual(
    getEnergiEmasPagesList({ ...GOLDEN_DAWN_ENERGI_EMAS[0], pages: undefined }),
    [GOLDEN_DAWN_ENERGI_EMAS[0].description]
  );

  // 10. EternalEndowmentDonor
  assert.deepEqual(
    getEndowmentDonorPagesList({
      ...ETERNAL_ENDOWMENT_DONORS[0],
      pages: ['ED1', 'ED2'],
    }),
    ['ED1', 'ED2']
  );
  assert.deepEqual(
    getEndowmentDonorPagesList({
      ...ETERNAL_ENDOWMENT_DONORS[0],
      pages: undefined,
    }),
    [ETERNAL_ENDOWMENT_DONORS[0].biography]
  );

  // 11. ManuscriptDonorEntry
  assert.deepEqual(
    getManuscriptDonorPagesList({
      ...MANUSCRIPT_DONORS[0],
      pages: ['MS1', 'MS2'],
    }),
    ['MS1', 'MS2']
  );
  assert.deepEqual(
    getManuscriptDonorPagesList({ ...MANUSCRIPT_DONORS[0], pages: [] }),
    [MANUSCRIPT_DONORS[0].provenanceSummary]
  );
});

test('Multi-page authoring (+ Tambah Halaman Selanjutnya) persists pages and updates dynamic pagination end-to-end across all modules', () => {
  // Beranda Pillar multi-page
  const secRes = updateSectionPillar(DEFAULT_SECTION_DATA, 'kesadaran', {
    title: 'Program Kesadaran Multi-Halaman',
    desc: 'Hal 1',
    pages: ['Isi Halaman 1 Kesadaran', 'Isi Halaman 2 Kesadaran', 'Isi Halaman 3 Kesadaran'],
  });
  assert.equal(secRes.ok, true);
  if (secRes.ok) {
    assert.equal(secRes.data.kesadaran.desc, 'Isi Halaman 1 Kesadaran');
    assert.deepEqual(secRes.data.kesadaran.pages, [
      'Isi Halaman 1 Kesadaran',
      'Isi Halaman 2 Kesadaran',
      'Isi Halaman 3 Kesadaran',
    ]);
  }

  // Codex Volume 4 pages syncs into 4 chapters and '04' totalPagesCode
  const vol4Res = updateCodexVolume(DEFAULT_CODEX_VOLUMES, 'codex-02', {
    ...DEFAULT_CODEX_VOLUMES[1],
    pages: ['Bab 1\n\nParagraf B', 'Bab 2', 'Bab 3', 'Bab 4 Akhir'],
  });
  assert.equal(vol4Res.ok, true);
  if (vol4Res.ok) {
    assert.equal(vol4Res.updated.chapters.length, 4);
    assert.deepEqual(vol4Res.updated.pages?.length, 4);
    const pgState = getCodexPaginationState(vol4Res.updated, 3);
    assert.equal(pgState.totalPagesCode, '04');
    assert.equal(pgState.currentPageCode, '04');
    assert.equal(pgState.isFinalPage, true);
  }

  // Codex Blog multi-page
  const cbMulti = upsertCodexBlogEntry(
    DEFAULT_CODEX_BLOGS,
    {
      codexCode: 'Codex 03',
      title: 'Anotasi 3 Halaman',
      author: 'Pendiri',
      image: DEFAULT_CODEX_BLOGS[0].image,
      content: 'Fallback',
      pages: ['Halaman 1 Anotasi', 'Halaman 2 Anotasi', 'Halaman 3 Anotasi'],
    },
    '11 November 2026',
    9101
  );
  assert.equal(cbMulti.ok, true);
  if (cbMulti.ok) {
    assert.equal(cbMulti.saved.content, 'Halaman 1 Anotasi');
    assert.deepEqual(getCodexBlogPagesList(cbMulti.saved), [
      'Halaman 1 Anotasi',
      'Halaman 2 Anotasi',
      'Halaman 3 Anotasi',
    ]);
  }

  // Kapsul Feature > 100 pages computes dynamic pdfTotalPages
  const longPages = Array.from({ length: 110 }, (_, i) => `Isi Hal ${i + 1}`);
  const kwLong = upsertKapsulFeature(
    KAPSUL_WAKTU_FEATURES,
    {
      label: 'Codex 105',
      standardKey: 'STD-105',
      title: 'Dokumen 105 Halaman',
      subtitle: 'Uji Dinamis',
      image: KAPSUL_WAKTU_FEATURES[0].image,
      description: 'Ringkasan',
      keyPoints: ['K1'],
      pdfDocumentCode: 'PDF-105',
      pdfTotalPages: 100,
      pdfOpeningPages: [],
      pages: longPages.slice(0, 105),
    },
    9102
  );
  assert.equal(kwLong.ok, true);
  if (kwLong.ok) {
    assert.equal(kwLong.saved.pdfTotalPages, 105);
    assert.equal(getKapsulFeaturePagesList(kwLong.saved).length, 105);
    assert.equal(getKapsulPdfPageContent(kwLong.saved, 105).totalPages, 105);
  }

  // Galeri & Sephirot dynamic pdfTotalPages
  const galMulti = upsertGaleriArtwork(
    GALERI_SENI_ARTWORKS,
    {
      title: 'Galeri Multi Halaman',
      image: GALERI_SENI_ARTWORKS[0].image,
      description: 'Desc Galeri',
      medium: 'Digital',
      archiveCode: 'ART-M',
      author: 'Kurator',
      pages: longPages.slice(0, 102),
      pdfTotalPages: 100,
    },
    '11 November 2026',
    9103
  );
  assert.equal(galMulti.ok, true);
  if (galMulti.ok) {
    assert.equal(galMulti.saved.pdfTotalPages, 102);
    assert.equal(getGaleriSeniBlogPdfPageContent(galMulti.saved, 102).totalPages, 102);
  }

  const sepMulti = upsertSephirotBlog(
    DEFAULT_SEPHIROT_BLOGS,
    {
      code: 'SEP-M',
      sephirotScope: 'Tiphereth',
      pillar: 'Tengah',
      esotericMeaning: 'Harmoni',
      title: 'Sephirot 104',
      author: 'Dewan',
      image: DEFAULT_SEPHIROT_BLOGS[0].image,
      summary: 'Ringkasan',
      pages: longPages.slice(0, 104),
      pdfTotalPages: 100,
    },
    '11 November 2026',
    9104
  );
  assert.equal(sepMulti.ok, true);
  if (sepMulti.ok) {
    assert.equal(sepMulti.saved.pdfTotalPages, 104);
    assert.equal(getSephirotBlogPdfPageContent(sepMulti.saved, 104).totalPages, 104);
  }

  // Golden Dawn Item, Video, Energi Emas
  const gdMulti = upsertGoldenDawnItem(
    GOLDEN_DAWN_ITEMS,
    {
      code: 'GD-M',
      category: 'Golden Dawn',
      image: GOLDEN_DAWN_ITEMS[0].image,
      title: 'GD 103 Hal',
      description: 'Desc',
      author: 'Pendiri',
      pages: longPages.slice(0, 103),
      pdfTotalPages: 100,
    },
    '11 November 2026',
    9105
  );
  assert.equal(gdMulti.ok, true);
  if (gdMulti.ok) {
    assert.equal(gdMulti.saved.pdfTotalPages, 103);
    assert.equal(getGoldenDawnBlogPdfPageContent(gdMulti.saved, 103).totalPages, 103);
  }

  const vidMulti = upsertGoldenDawnVideoItem(DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY, {
    episodeNumber: 5,
    title: 'Video Ep 5 Multi',
    description: 'Fallback',
    pages: ['Catatan Video Hal 1', 'Catatan Video Hal 2'],
    duration: '14:00',
    category: 'Kajian',
    thumbnail: GOLDEN_DAWN_ITEMS[0].image,
    keyTakeaways: ['P1'],
  });
  assert.equal(vidMulti.ok, true);
  if (vidMulti.ok) {
    assert.equal(vidMulti.saved.description, 'Catatan Video Hal 1');
    assert.deepEqual(getGoldenDawnVideoPagesList(vidMulti.saved), [
      'Catatan Video Hal 1',
      'Catatan Video Hal 2',
    ]);
  }

  const eeMulti = upsertEnergiEmasPillar(
    GOLDEN_DAWN_ENERGI_EMAS,
    {
      title: 'Pilar Energi Emas Multi',
      subtitle: 'Sub',
      image: GOLDEN_DAWN_ENERGI_EMAS[0].image,
      description: 'Fallback',
      pages: ['EE Deskripsi 1', 'EE Deskripsi 2'],
      corePrinciples: ['Prinsip 1'],
      blogTitle: 'Blog EE Multi',
      blogDescription: 'Blog Desc',
      blogAuthor: 'Pendiri',
      blogPages: longPages.slice(0, 101),
    },
    '11 November 2026',
    9106
  );
  assert.equal(eeMulti.ok, true);
  if (eeMulti.ok) {
    assert.deepEqual(getEnergiEmasPagesList(eeMulti.saved), [
      'EE Deskripsi 1',
      'EE Deskripsi 2',
    ]);
    assert.equal(eeMulti.saved.blogItem.pdfTotalPages, 101);
  }

  // Donatur Abadi: Endowment Donor & Manuscript Donor
  const donorMulti = upsertEndowmentDonor(
    ETERNAL_ENDOWMENT_DONORS,
    {
      name: 'Wali Multi Halaman',
      titleRole: 'Pelindung',
      tier: 'Pelindung Utama Lentera',
      endowmentFund: 'Dana Abadi',
      endowmentYear: '2026',
      legacyContribution: 'Kontribusi',
      biography: 'Fallback',
      pages: ['Bio Hal 1', 'Bio Hal 2', 'Bio Hal 3'],
      motto: 'Motto',
      milestones: ['M1'],
      portrait: ETERNAL_ENDOWMENT_DONORS[0].portrait,
    },
    9107
  );
  assert.equal(donorMulti.ok, true);
  if (donorMulti.ok) {
    assert.equal(donorMulti.saved.biography, 'Bio Hal 1');
    assert.deepEqual(getEndowmentDonorPagesList(donorMulti.saved), [
      'Bio Hal 1',
      'Bio Hal 2',
      'Bio Hal 3',
    ]);
  }

  const msMulti = upsertManuscriptDonor(
    MANUSCRIPT_DONORS,
    {
      manuscriptTitle: 'Naskah 106 Halaman',
      donorName: 'Donatur Naskah',
      originEra: '2026',
      donatedDate: '2026',
      category: 'Naskah Filsafat & Kosmologi',
      conditionStatus: 'Baik',
      provenanceSummary: 'Ringkasan',
      restorationHistory: ['R1'],
      coverImage: MANUSCRIPT_DONORS[0].coverImage,
      pages: longPages.slice(0, 106),
      pdfTotalPages: 100,
    },
    9108
  );
  assert.equal(msMulti.ok, true);
  if (msMulti.ok) {
    assert.equal(msMulti.saved.pdfTotalPages, 106);
    assert.equal(getDonaturManuscriptPdfPageContent(msMulti.saved, 106).totalPages, 106);
  }
});

test('Editorial Beranda article helpers load blog, nextPages, pages, and legacy pdfOpeningPages seamlessly', () => {
  // 1. Standard article with blog + nextPages
  const standard = DEFAULT_ONLINE_BLOGS[0];
  const standardPages = getOnlineBlogArticlePages(standard);
  assert.equal(standardPages.length, 3);
  assert.equal(standardPages[0], standard.blog.trim());
  assert.ok(getOnlineBlogExcerpt(standard).startsWith('Di tengah derasnya arus'));

  const page2 = getOnlineBlogArticleContent(standard, 2);
  assert.equal(page2.currentPage, 2);
  assert.equal(page2.totalPages, 3);
  assert.equal(page2.programLabel, 'Program Online');
  assert.ok(page2.body.includes('Struktur Hermeneutika'));

  // Clamping out-of-bounds page numbers
  const clamped = getOnlineBlogArticleContent(standard, 999);
  assert.equal(clamped.currentPage, 3);

  // 2. Legacy article with blog + pdfOpeningPages (no nextPages)
  const legacyWithOpening = {
    ...standard,
    id: 9901,
    blog: 'Paragraf pembuka lama.',
    nextPages: undefined,
    pdfOpeningPages: ['Paragraf pembuka lama.', 'Halaman kedua dari format lama.', 'Halaman ketiga lama.'],
  };
  assert.deepEqual(getOnlineBlogArticlePages(legacyWithOpening), [
    'Paragraf pembuka lama.',
    'Halaman kedua dari format lama.',
    'Halaman ketiga lama.',
  ]);

  // 3. Legacy article storing all pages only inside pdfOpeningPages (empty blog)
  const legacyOnlyOpening = {
    ...standard,
    id: 9902,
    program: 'kesadaran' as const,
    blog: '',
    nextPages: undefined,
    pdfOpeningPages: ['Pembuka lama.\n\nParagraf kedua.', 'Lanjutan lama.'],
  };
  const legacyContent = getOnlineBlogArticleContent(legacyOnlyOpening, 1);
  assert.equal(legacyContent.totalPages, 2);
  assert.equal(legacyContent.programLabel, 'Program Kesadaran');
  assert.equal(legacyContent.paragraphs.length, 2);
  assert.equal(getOnlineBlogExcerpt(legacyOnlyOpening), 'Pembuka lama.');

  // 4. Single-page article with only blog string
  const singlePage = {
    ...standard,
    id: 9903,
    blog: 'Artikel satu halaman tanpa lanjutan.',
    nextPages: [],
    pdfOpeningPages: undefined,
  };
  assert.deepEqual(getOnlineBlogArticlePages(singlePage), [
    'Artikel satu halaman tanpa lanjutan.',
  ]);
});

test('Orbit Codex editorial reader helpers support Volume chapters, multi-page pages[], and legacy CodexBlogEntry content', () => {
  // 1. Default CodexVolume without explicit .pages preserves legacy chapters cleanly
  const legacyVolume = { ...DEFAULT_CODEX_VOLUMES[0], pages: undefined };
  const volState1 = getCodexVolumeReaderState(legacyVolume, 1);
  assert.equal(volState1.totalPages, 3);
  assert.equal(volState1.currentPage, 1);
  assert.equal(volState1.activeChapter.title, legacyVolume.chapters[0].title);
  assert.equal(volState1.progressPercent, 33);

  // Clamping out-of-range page request
  const volClamped = getCodexVolumeReaderState(legacyVolume, 99);
  assert.equal(volClamped.currentPage, 3);
  assert.equal(volClamped.progressPercent, 100);

  // 2. CodexVolume with extra explicit .pages[] from + Tambah Halaman Selanjutnya
  const expandedVolume = {
    ...DEFAULT_CODEX_VOLUMES[1],
    pages: [
      'Paragraf 1 halaman satu.\n\nParagraf 2 halaman satu.',
      'Paragraf halaman dua.',
      'Paragraf halaman tiga.',
      'Halaman tambahan keempat dari Dasbor Pendiri.',
    ],
  };
  const volPages = getCodexVolumeReaderPages(expandedVolume);
  assert.equal(volPages.length, 4);
  assert.equal(volPages[0].title, DEFAULT_CODEX_VOLUMES[1].chapters[0].title);
  assert.equal(volPages[0].paragraphs.length, 2);
  assert.equal(volPages[3].number, 'Halaman 04');
  assert.deepEqual(volPages[3].paragraphs, ['Halaman tambahan keempat dari Dasbor Pendiri.']);

  // 3. CodexBlogEntry with legacy content (no .pages) + parent orbitDomain lookup
  const legacyBlog = { ...DEFAULT_CODEX_BLOGS[0], pages: undefined };
  const blogStateLegacy = getCodexBlogReaderState(legacyBlog, DEFAULT_CODEX_VOLUMES, 1);
  assert.equal(blogStateLegacy.totalPages, 1);
  assert.equal(blogStateLegacy.orbitDomain, DEFAULT_CODEX_VOLUMES[0].orbitDomain);
  assert.equal(blogStateLegacy.parentVolumeId, 'codex-01');
  assert.ok(getCodexBlogExcerpt(legacyBlog).length > 10);

  // 4. Multi-page CodexBlogEntry with clamping
  const multiBlog = {
    ...DEFAULT_CODEX_BLOGS[1],
    pages: ['Pembuka Codex.\n\nParagraf kedua.', 'Halaman lanjutan kedua.'],
  };
  assert.equal(getCodexBlogExcerpt(multiBlog), 'Pembuka Codex.');
  const multiBlogP2 = getCodexBlogReaderState(multiBlog, DEFAULT_CODEX_VOLUMES, 5);
  assert.equal(multiBlogP2.totalPages, 2);
  assert.equal(multiBlogP2.currentPage, 2);
  assert.deepEqual(multiBlogP2.paragraphs, ['Halaman lanjutan kedua.']);
});

test('Kapsul Waktu, Galeri Seni & Sephirot editorial reader helpers resolve pages[], legacy pdfOpeningPages[], excerpts, and clamping cleanly', () => {
  // 1. KapsulWaktuFeatureDoc with legacy pdfOpeningPages (no pages[])
  const legacyKw = { ...KAPSUL_WAKTU_FEATURES[0], pages: undefined };
  assert.equal(getKapsulFeatureArticlePages(legacyKw).length, 3);
  const kwStateP1 = getKapsulFeatureReaderState(legacyKw, 1);
  assert.equal(kwStateP1.currentPage, 1);
  assert.equal(kwStateP1.totalPages, 3);
  assert.equal(kwStateP1.hasDistinctLead, true);
  assert.ok(kwStateP1.excerpt.includes('Kapsul Waktu'));

  // Out-of-bounds page clamping + explicit pages[] priority over pdfOpeningPages
  const modernKw = {
    ...KAPSUL_WAKTU_FEATURES[1],
    description: 'Paragraf utama dokumen.',
    pages: ['Paragraf utama dokumen.', 'Halaman kedua.\n\nParagraf kedua halaman dua.'],
  };
  const kwModernP1 = getKapsulFeatureReaderState(modernKw, 1);
  assert.equal(kwModernP1.hasDistinctLead, false);
  const kwModernClamped = getKapsulFeatureReaderState(modernKw, 99);
  assert.equal(kwModernClamped.currentPage, 2);
  assert.equal(kwModernClamped.totalPages, 2);
  assert.deepEqual(kwModernClamped.paragraphs, [
    'Halaman kedua.',
    'Paragraf kedua halaman dua.',
  ]);

  // 2. GaleriSeniArtwork reader state (default embeds description in pages[0] -> hasDistinctLead false)
  const defaultGaleriState = getGaleriArtworkReaderState(GALERI_SENI_ARTWORKS[0], 1);
  assert.equal(defaultGaleriState.totalPages, 3);
  assert.equal(defaultGaleriState.hasDistinctLead, false);
  assert.ok(defaultGaleriState.excerpt.length > 20);

  // Galeri with custom separate pages
  const customGaleri = {
    ...GALERI_SENI_ARTWORKS[1],
    description: 'Catatan kurator singkat.',
    pages: ['Uraian halaman pertama berbeda.', 'Uraian halaman kedua.'],
  };
  const customGaleriP2 = getGaleriArtworkReaderState(customGaleri, 2);
  assert.equal(customGaleriP2.hasDistinctLead, true);
  assert.equal(customGaleriP2.currentPage, 2);
  assert.deepEqual(customGaleriP2.paragraphs, ['Uraian halaman kedua.']);

  // 3. SephirotBlogEntry reader state & clamping
  const sepState = getSephirotBlogReaderState(DEFAULT_SEPHIROT_BLOGS[0], 2);
  assert.equal(sepState.totalPages, 3);
  assert.equal(sepState.currentPage, 2);
  assert.ok(sepState.activeContent.includes('Kether'));
  assert.equal(getSephirotBlogReaderState(DEFAULT_SEPHIROT_BLOGS[0], 0).currentPage, 1);
  assert.equal(getSephirotBlogReaderState(DEFAULT_SEPHIROT_BLOGS[0], 999).currentPage, 3);
});

test('Golden Dawn & Energi Emas editorial reader helpers resolve multi-page essays, distinct leads, clamping, and related blog items', () => {
  // 1. Default GoldenDawnConceptBlogItem
  const gdItem = GOLDEN_DAWN_ITEMS[0];
  const gdP1 = getGoldenDawnItemReaderState(gdItem, 1);
  assert.equal(gdP1.totalPages, 3);
  assert.equal(gdP1.currentPage, 1);
  assert.equal(gdP1.hasDistinctLead, true);
  assert.ok(gdP1.excerpt.includes('Golden Dawn'));

  const gdClamped = getGoldenDawnItemReaderState(gdItem, 50);
  assert.equal(gdClamped.currentPage, 3);
  assert.equal(gdClamped.totalPages, 3);

  // Item whose pages[0] repeats description -> hasDistinctLead false + multi-paragraph split
  const gdSameLead = {
    ...gdItem,
    description: 'Pembuka kajian Golden Dawn.',
    pages: ['Pembuka kajian Golden Dawn.', 'Halaman kedua.\n\nParagraf lanjutan.'],
  };
  assert.equal(getGoldenDawnItemReaderState(gdSameLead, 1).hasDistinctLead, false);
  assert.deepEqual(getGoldenDawnItemReaderState(gdSameLead, 2).paragraphs, [
    'Halaman kedua.',
    'Paragraf lanjutan.',
  ]);

  // 2. Energi Emas Pillar with pillar pages + multi-page related essay
  const pillar = GOLDEN_DAWN_ENERGI_EMAS[0];
  const eeP1 = getEnergiEmasPillarReaderState(pillar, 1);
  assert.equal(eeP1.totalPages, 3);
  assert.equal(eeP1.currentPage, 1);
  assert.equal(eeP1.hasDistinctEssayLead, true);
  assert.equal(eeP1.hasDistinctPillarLead, false);
  assert.ok(eeP1.pillarParagraphs.length >= 1);
  assert.ok(eeP1.excerpt.includes('2 Persimpangan'));

  // Multi-page pillar description + multi-page essay clamping
  const multiPillar = {
    ...pillar,
    description: 'Ringkasan pembuka pilar.',
    pages: ['Uraian pilar halaman 1.\n\nParagraf kedua.', 'Uraian pilar halaman 2.'],
    blogItem: {
      ...pillar.blogItem,
      description: 'Esai pembuka pilar.',
      pages: ['Esai pembuka pilar.', 'Esai lanjutan halaman 2.'],
    },
  };
  const eeClamped = getEnergiEmasPillarReaderState(multiPillar, 99);
  assert.equal(eeClamped.hasDistinctPillarLead, true);
  assert.equal(eeClamped.pillarParagraphs.length, 3);
  assert.equal(eeClamped.hasDistinctEssayLead, false);
  assert.equal(eeClamped.currentPage, 2);
  assert.equal(eeClamped.totalPages, 2);
  assert.deepEqual(eeClamped.essayParagraphs, ['Esai lanjutan halaman 2.']);
});

test('Donatur Abadi & Manuskrip editorial reader helpers resolve multi-page biographies, provenance leads, paragraph splits, and page clamping', () => {
  const donor = ETERNAL_ENDOWMENT_DONORS[0];
  const d1 = getEndowmentDonorReaderState(donor, 1);
  assert.equal(d1.totalPages, 1);
  assert.equal(d1.currentPage, 1);
  assert.equal(d1.hasDistinctLead, false);
  assert.ok(d1.excerpt.includes('dana abadi'));

  const multiDonor = {
    ...donor,
    biography: 'Ringkasan utama biografi wali dana abadi.',
    pages: [
      'Narasi lengkap halaman pertama.\n\nParagraf kedua biografi.',
      'Kelanjutan halaman kedua mengenai wakaf literasi.',
    ],
  };
  const md1 = getEndowmentDonorReaderState(multiDonor, 1);
  assert.equal(md1.hasDistinctLead, true);
  assert.equal(md1.totalPages, 2);
  assert.deepEqual(md1.paragraphs, [
    'Narasi lengkap halaman pertama.',
    'Paragraf kedua biografi.',
  ]);
  const mdClamped = getEndowmentDonorReaderState(multiDonor, 99);
  assert.equal(mdClamped.currentPage, 2);
  assert.equal(mdClamped.activeContent, 'Kelanjutan halaman kedua mengenai wakaf literasi.');

  const ms = MANUSCRIPT_DONORS[0];
  const m1 = getManuscriptDonorReaderState(ms, 1);
  assert.equal(m1.totalPages, 3);
  assert.equal(m1.currentPage, 1);
  assert.equal(m1.hasDistinctLead, true);
  assert.ok(m1.excerpt.includes('tiga generasi'));

  const msClamped = getManuscriptDonorReaderState(ms, 500);
  assert.equal(msClamped.currentPage, 3);
  assert.equal(msClamped.totalPages, 3);
  assert.ok(msClamped.activeContent.includes('Salinan terjemahan'));

  const msSameLead = {
    ...ms,
    provenanceSummary: 'Provenans sama dengan halaman pertama.',
    pages: ['Provenans sama dengan halaman pertama.', 'Telaah folio kedua.\n\nAnotasi akhir.'],
  };
  assert.equal(getManuscriptDonorReaderState(msSameLead, 1).hasDistinctLead, false);
  assert.deepEqual(getManuscriptDonorReaderState(msSameLead, 2).paragraphs, [
    'Telaah folio kedua.',
    'Anotasi akhir.',
  ]);
});

test('Material order helpers (moveArrayItem, moveMatchingArrayItem, and GoldenDawnVideoRegistry ordering) clamp bounds, swap adjacent items cleanly, and preserve custom order', () => {
  // 1. moveArrayItem boundary clamping & adjacent swap
  const items = ['A', 'B', 'C'];
  assert.deepEqual(moveArrayItem(items, 0, 'up'), ['A', 'B', 'C']);
  assert.deepEqual(moveArrayItem(items, 2, 'down'), ['A', 'B', 'C']);
  assert.deepEqual(moveArrayItem(items, 1, 'up'), ['B', 'A', 'C']);
  assert.deepEqual(moveArrayItem(items, 0, 'down'), ['B', 'A', 'C']);
  assert.deepEqual(items, ['A', 'B', 'C']); // non-mutating

  // 2. moveMatchingArrayItem swaps adjacent matches within a filtered group (e.g. online vs kesadaran blogs)
  const mixedBlogs = [
    { id: 1, program: 'online', title: 'Online 1' },
    { id: 2, program: 'kesadaran', title: 'Kesadaran 1' },
    { id: 3, program: 'online', title: 'Online 2' },
    { id: 4, program: 'kesadaran', title: 'Kesadaran 2' },
  ];
  const movedOnlineUp = moveMatchingArrayItem(
    mixedBlogs,
    (b) => b.id === 3,
    'up',
    (b) => b.program === 'online'
  );
  assert.deepEqual(
    movedOnlineUp.map((b) => b.id),
    [3, 2, 1, 4]
  );
  // Attempting to move top online item further up is a no-op
  const clampedOnlineTop = moveMatchingArrayItem(
    movedOnlineUp,
    (b) => b.id === 3,
    'up',
    (b) => b.program === 'online'
  );
  assert.deepEqual(
    clampedOnlineTop.map((b) => b.id),
    [3, 2, 1, 4]
  );

  // 3. GoldenDawnVideoRegistry custom ordering & persistence across add/delete
  const defaultOrder = getNormalizedGoldenDawnEpisodeOrder(
    DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY
  );
  assert.equal(defaultOrder[0], 1);
  assert.equal(defaultOrder[1], 2);
  assert.equal(defaultOrder.length, 100);

  // Move Episode 2 up -> [2, 1, 3, ...]
  const movedEp2 = reorderGoldenDawnVideoEpisode(
    DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY,
    2,
    'up'
  );
  const visibleMoved = getVisibleGoldenDawnVideoEpisodes(movedEp2);
  assert.equal(visibleMoved[0].episodeNumber, 2);
  assert.equal(visibleMoved[1].episodeNumber, 1);
  assert.equal(visibleMoved[2].episodeNumber, 3);

  // Move Episode 1 up (already #2 -> moves to #1, restoring [1, 2, 3])
  // First verify clamping at index 0
  const clampedEp2 = reorderGoldenDawnVideoEpisode(movedEp2, 2, 'up');
  assert.deepEqual(
    getNormalizedGoldenDawnEpisodeOrder(clampedEp2).slice(0, 3),
    [2, 1, 3]
  );

  // Adding Episode 101 and deleting Episode 1 preserves [2, 3, ...] order
  const with101 = upsertGoldenDawnVideoItem(movedEp2, {
    title: 'Episode Tambahan 101',
    description: 'Catatan 101.',
    duration: '12:00',
    category: 'Seri Tambahan',
    thumbnail: GOLDEN_DAWN_ITEMS[0].image,
    keyTakeaways: ['Poin'],
  });
  assert.equal(with101.ok, true);
  if (with101.ok) {
    const afterDel1 = deleteGoldenDawnVideoEpisode(with101.registry, 1);
    const vis = getVisibleGoldenDawnVideoEpisodes(afterDel1);
    assert.equal(vis[0].episodeNumber, 2);
    assert.equal(vis[1].episodeNumber, 3);
    assert.equal(vis[vis.length - 1].episodeNumber, 101);
    assert.equal(vis.length, 100);
  }
});

test('Web Refleksi & Healing Sanctuary readers and CRUD helpers', () => {
  const art = DEFAULT_WEB_REFLEKSI_ARTICLES[0];
  const state = getWebRefleksiReaderState(art, 1);
  assert.equal(state.totalPages, 3);
  assert.equal(state.currentPage, 1);

  const heal = DEFAULT_HEALING_SANCTUM_ITEMS[0];
  const healState = getHealingSanctumReaderState(heal, 1);
  assert.equal(healState.totalPages, 3);
  assert.equal(healState.currentPage, 1);

  const res = upsertWebRefleksiArticle(
    DEFAULT_WEB_REFLEKSI_ARTICLES,
    {
      code: 'REF-NEW',
      title: 'Artikel Baru Refleksi',
      subtitle: 'Sub',
      author: 'Pendiri',
      image: 'img',
      summary: 'Ringkasan baru.',
      pages: ['Hal 1', 'Hal 2'],
    },
    '5 Juli 2026',
    999
  );
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.articles.length, DEFAULT_WEB_REFLEKSI_ARTICLES.length + 1);
    const deleted = deleteWebRefleksiArticleById(res.articles, 999);
    assert.equal(deleted.length, DEFAULT_WEB_REFLEKSI_ARTICLES.length);
  }
});




