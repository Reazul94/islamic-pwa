import { db } from '../store/db';
import localHadithData from '../data/hadith.json';

const BOOK_CDN_MAP = {
  bukhari: 'bukhari',
  muslim: 'muslim',
  abudawud: 'abudawud',
  tirmidhi: 'tirmidhi',
  nasai: 'nasai',
  ibnmajah: 'ibnmajah',
};

export async function fetchHadithList(book = 'bukhari') {
  const localForBook = localHadithData.filter((h) => h.bookKey === book);

  // Check IndexedDB cache first for this book
  try {
    const cached = await db.hadiths.where('book').equals(book.toUpperCase()).toArray();
    if (cached.length > localForBook.length) {
      return cached;
    }
  } catch {
    // Ignore IndexedDB query errors and continue
  }

  // Try fetching full book chapters from verified open CDN (fawazahmed0/hadith-api)
  const edition = BOOK_CDN_MAP[book];
  if (edition && navigator.onLine) {
    try {
      const res = await fetch(
        `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-${edition}.json`
      );
      if (res.ok) {
        const json = await res.json();
        const sections = json?.metadata?.sections || {};
        const rawHadiths = Array.isArray(json?.hadiths) ? json.hadiths : [];
        if (rawHadiths.length > 0) {
          const list = rawHadiths.slice(0, 500).map((h) => {
            const secId = h?.reference?.book;
            const chapterTitle =
              (secId && sections[String(secId)]) || `Chapter ${secId || 1}`;
            return {
              id: `${book}-${h.hadithnumber}`,
              book: book.toUpperCase(),
              chapter: chapterTitle,
              isnaad: `Hadith #${h.hadithnumber}`,
              bengali_isnaad: `হাদিস নং #${h.hadithnumber}`,
              matn_ar: '',
              matn_en: h.text || '',
              matn_bn: h.text || '',
            };
          });
          await db.hadiths.bulkPut(list).catch(() => {});
          return list;
        }
      }
    } catch {
      // Fallback to bundled offline collection
    }
  }

  return localForBook;
}
