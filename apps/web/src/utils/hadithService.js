import { db } from '../store/db';
import hadithIndex from '../../../../packages/data/hadith/hadith-index.json';
import localHadithData from '../data/hadith.json';

export function getBookChapters(book = 'bukhari') {
  return hadithIndex[book]?.chapters || [];
}

export async function fetchHadithChapter(book = 'bukhari', chapterId = '1') {
  const chapters = getBookChapters(book);
  const chapterObj = chapters.find((c) => c.id === String(chapterId));
  const chapterTitle = chapterObj ? `${chapterObj.id}. ${chapterObj.title}` : `Chapter ${chapterId}`;
  const cacheBookKey = `${book.toUpperCase()}-CH-${chapterId}`;

  // 1. Check IndexedDB cache first
  try {
    const cached = await db.hadiths.where('book').equals(cacheBookKey).toArray();
    if (cached.length > 0) return cached;
  } catch {
    // Ignore IndexedDB error
  }

  // 2. Fetch full chapter in Arabic, Bengali, and English from fawazahmed0/hadith-api@1
  if (navigator.onLine) {
    const base = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions';
    try {
      const [arJson, bnJson, enJson] = await Promise.all([
        fetch(`${base}/ara-${book}/sections/${chapterId}.min.json`).then((r) => r.json()).catch(() => ({ hadiths: [] })),
        fetch(`${base}/ben-${book}/sections/${chapterId}.min.json`).then((r) => r.json()).catch(() => ({ hadiths: [] })),
        fetch(`${base}/eng-${book}/sections/${chapterId}.min.json`).then((r) => r.json()).catch(() => ({ hadiths: [] })),
      ]);

      const arList = arJson?.hadiths || [];
      const bnMap = new Map((bnJson?.hadiths || []).map((h) => [h.hadithnumber, h.text]));
      const enMap = new Map((enJson?.hadiths || []).map((h) => [h.hadithnumber, h.text]));
      const baseList = arList.length > 0 ? arList : enJson?.hadiths || [];

      if (baseList.length > 0) {
        const list = baseList.map((h) => ({
          id: `${book}-${chapterId}-${h.hadithnumber}`,
          book: cacheBookKey,
          chapter: chapterTitle,
          isnaad: `${hadithIndex[book]?.name || book.toUpperCase()} • Hadith #${h.hadithnumber}`,
          bengali_isnaad: `হাদিস নং #${h.hadithnumber}`,
          matn_ar: h.text || '',
          matn_bn: bnMap.get(h.hadithnumber) || '',
          matn_en: enMap.get(h.hadithnumber) || '',
        }));
        await db.hadiths.bulkPut(list).catch(() => {});
        return list;
      }
    } catch {
      // Fallback to local seed
    }
  }

  return localHadithData.filter((h) => h.bookKey === book);
}
