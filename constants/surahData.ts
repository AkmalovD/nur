export type SurahStatus = 'memorized' | 'in-progress' | 'not-started';

export interface SurahEntry {
  id: number;
  arabicName: string;
  transliteration: string;
  ayahCount: number;
  juz: number;
  status: SurahStatus;
}

export interface JuzSection {
  juz: number;
  data: SurahEntry[];
}

export const SURAHS: SurahEntry[] = [
  { id: 1, arabicName: 'الفَاتِحَة', transliteration: 'Al-Fatihah', ayahCount: 7, juz: 1, status: 'memorized' },
  { id: 2, arabicName: 'البَقَرَة', transliteration: 'Al-Baqarah', ayahCount: 286, juz: 1, status: 'in-progress' },
  { id: 3, arabicName: 'آل عِمرَان', transliteration: 'Al-Imran', ayahCount: 200, juz: 3, status: 'not-started' },
  { id: 4, arabicName: 'النِّسَاء', transliteration: 'An-Nisa', ayahCount: 176, juz: 4, status: 'not-started' },
  { id: 5, arabicName: 'المَائِدَة', transliteration: 'Al-Maidah', ayahCount: 120, juz: 6, status: 'not-started' },
  { id: 6, arabicName: 'الأَنعَام', transliteration: 'Al-Anam', ayahCount: 165, juz: 7, status: 'not-started' },
  { id: 7, arabicName: 'الأَعرَاف', transliteration: 'Al-Araf', ayahCount: 206, juz: 8, status: 'not-started' },
  { id: 8, arabicName: 'الأَنفَال', transliteration: 'Al-Anfal', ayahCount: 75, juz: 9, status: 'not-started' },
  { id: 9, arabicName: 'التَّوبَة', transliteration: 'At-Tawbah', ayahCount: 129, juz: 10, status: 'not-started' },
  { id: 10, arabicName: 'يُونُس', transliteration: 'Yunus', ayahCount: 109, juz: 11, status: 'not-started' },
  { id: 11, arabicName: 'هُود', transliteration: 'Hud', ayahCount: 123, juz: 11, status: 'not-started' },
  { id: 12, arabicName: 'يُوسُف', transliteration: 'Yusuf', ayahCount: 111, juz: 12, status: 'not-started' },
  { id: 13, arabicName: 'الرَّعد', transliteration: 'Ar-Rad', ayahCount: 43, juz: 13, status: 'not-started' },
  { id: 14, arabicName: 'إِبرَاهِيم', transliteration: 'Ibrahim', ayahCount: 52, juz: 13, status: 'not-started' },
  { id: 15, arabicName: 'الحِجر', transliteration: 'Al-Hijr', ayahCount: 99, juz: 14, status: 'not-started' },
  { id: 16, arabicName: 'النَّحل', transliteration: 'An-Nahl', ayahCount: 128, juz: 14, status: 'not-started' },
  { id: 17, arabicName: 'الإِسرَاء', transliteration: 'Al-Isra', ayahCount: 111, juz: 15, status: 'not-started' },
  { id: 18, arabicName: 'الكَهف', transliteration: 'Al-Kahf', ayahCount: 110, juz: 15, status: 'not-started' },
  { id: 19, arabicName: 'مَريَم', transliteration: 'Maryam', ayahCount: 98, juz: 16, status: 'not-started' },
  { id: 20, arabicName: 'طٰه', transliteration: 'Taha', ayahCount: 135, juz: 16, status: 'not-started' },
  { id: 21, arabicName: 'الأَنبِيَاء', transliteration: 'Al-Anbiya', ayahCount: 112, juz: 17, status: 'not-started' },
  { id: 22, arabicName: 'الحَج', transliteration: 'Al-Hajj', ayahCount: 78, juz: 17, status: 'not-started' },
  { id: 23, arabicName: 'المُؤمِنُون', transliteration: 'Al-Muminun', ayahCount: 118, juz: 18, status: 'not-started' },
  { id: 24, arabicName: 'النُّور', transliteration: 'An-Nur', ayahCount: 64, juz: 18, status: 'not-started' },
  { id: 25, arabicName: 'الفُرقَان', transliteration: 'Al-Furqan', ayahCount: 77, juz: 18, status: 'not-started' },
  { id: 26, arabicName: 'الشُّعَرَاء', transliteration: 'Ash-Shuara', ayahCount: 227, juz: 19, status: 'not-started' },
  { id: 27, arabicName: 'النَّمل', transliteration: 'An-Naml', ayahCount: 93, juz: 19, status: 'not-started' },
  { id: 28, arabicName: 'القَصَص', transliteration: 'Al-Qasas', ayahCount: 88, juz: 20, status: 'not-started' },
  { id: 29, arabicName: 'العَنكَبُوت', transliteration: 'Al-Ankabut', ayahCount: 69, juz: 20, status: 'not-started' },
  { id: 30, arabicName: 'الرُّوم', transliteration: 'Ar-Rum', ayahCount: 60, juz: 21, status: 'not-started' },
  { id: 31, arabicName: 'لُقمَان', transliteration: 'Luqman', ayahCount: 34, juz: 21, status: 'not-started' },
  { id: 32, arabicName: 'السَّجدَة', transliteration: 'As-Sajdah', ayahCount: 30, juz: 21, status: 'not-started' },
  { id: 33, arabicName: 'الأَحزَاب', transliteration: 'Al-Ahzab', ayahCount: 73, juz: 21, status: 'not-started' },
  { id: 34, arabicName: 'سَبَأ', transliteration: 'Saba', ayahCount: 54, juz: 22, status: 'not-started' },
  { id: 35, arabicName: 'فَاطِر', transliteration: 'Fatir', ayahCount: 45, juz: 22, status: 'not-started' },
  { id: 36, arabicName: 'يٰس', transliteration: 'Ya-Sin', ayahCount: 83, juz: 22, status: 'memorized' },
  { id: 37, arabicName: 'الصَّافَّات', transliteration: 'As-Saffat', ayahCount: 182, juz: 23, status: 'not-started' },
  { id: 38, arabicName: 'ص', transliteration: 'Sad', ayahCount: 88, juz: 23, status: 'not-started' },
  { id: 39, arabicName: 'الزُّمَر', transliteration: 'Az-Zumar', ayahCount: 75, juz: 23, status: 'not-started' },
  { id: 40, arabicName: 'غَافِر', transliteration: 'Ghafir', ayahCount: 85, juz: 24, status: 'not-started' },
  { id: 41, arabicName: 'فُصِّلَت', transliteration: 'Fussilat', ayahCount: 54, juz: 24, status: 'not-started' },
  { id: 42, arabicName: 'الشُّورَى', transliteration: 'Ash-Shura', ayahCount: 53, juz: 25, status: 'not-started' },
  { id: 43, arabicName: 'الزُّخرُف', transliteration: 'Az-Zukhruf', ayahCount: 89, juz: 25, status: 'not-started' },
  { id: 44, arabicName: 'الدُّخَان', transliteration: 'Ad-Dukhan', ayahCount: 59, juz: 25, status: 'not-started' },
  { id: 45, arabicName: 'الجَاثِيَة', transliteration: 'Al-Jathiyah', ayahCount: 37, juz: 25, status: 'not-started' },
  { id: 46, arabicName: 'الأَحقَاف', transliteration: 'Al-Ahqaf', ayahCount: 35, juz: 26, status: 'not-started' },
  { id: 47, arabicName: 'مُحَمَّد', transliteration: 'Muhammad', ayahCount: 38, juz: 26, status: 'not-started' },
  { id: 48, arabicName: 'الفَتح', transliteration: 'Al-Fath', ayahCount: 29, juz: 26, status: 'not-started' },
  { id: 49, arabicName: 'الحُجُرَات', transliteration: 'Al-Hujurat', ayahCount: 18, juz: 26, status: 'not-started' },
  { id: 50, arabicName: 'ق', transliteration: 'Qaf', ayahCount: 45, juz: 26, status: 'not-started' },
  { id: 51, arabicName: 'الذَّارِيَات', transliteration: 'Adh-Dhariyat', ayahCount: 60, juz: 26, status: 'not-started' },
  { id: 52, arabicName: 'الطُّور', transliteration: 'At-Tur', ayahCount: 49, juz: 27, status: 'not-started' },
  { id: 53, arabicName: 'النَّجم', transliteration: 'An-Najm', ayahCount: 62, juz: 27, status: 'not-started' },
  { id: 54, arabicName: 'القَمَر', transliteration: 'Al-Qamar', ayahCount: 55, juz: 27, status: 'not-started' },
  { id: 55, arabicName: 'الرَّحمَن', transliteration: 'Ar-Rahman', ayahCount: 78, juz: 27, status: 'memorized' },
  { id: 56, arabicName: 'الوَاقِعَة', transliteration: 'Al-Waqiah', ayahCount: 96, juz: 27, status: 'not-started' },
  { id: 57, arabicName: 'الحَدِيد', transliteration: 'Al-Hadid', ayahCount: 29, juz: 27, status: 'not-started' },
  { id: 58, arabicName: 'المُجَادِلَة', transliteration: 'Al-Mujadila', ayahCount: 22, juz: 28, status: 'not-started' },
  { id: 59, arabicName: 'الحَشر', transliteration: 'Al-Hashr', ayahCount: 24, juz: 28, status: 'not-started' },
  { id: 60, arabicName: 'المُمتَحِنَة', transliteration: 'Al-Mumtahanah', ayahCount: 13, juz: 28, status: 'not-started' },
  { id: 61, arabicName: 'الصَّف', transliteration: 'As-Saf', ayahCount: 14, juz: 28, status: 'not-started' },
  { id: 62, arabicName: 'الجُمُعَة', transliteration: 'Al-Jumuah', ayahCount: 11, juz: 28, status: 'not-started' },
  { id: 63, arabicName: 'المُنَافِقُون', transliteration: 'Al-Munafiqun', ayahCount: 11, juz: 28, status: 'not-started' },
  { id: 64, arabicName: 'التَّغَابُن', transliteration: 'At-Taghabun', ayahCount: 18, juz: 28, status: 'not-started' },
  { id: 65, arabicName: 'الطَّلَاق', transliteration: 'At-Talaq', ayahCount: 12, juz: 28, status: 'not-started' },
  { id: 66, arabicName: 'التَّحرِيم', transliteration: 'At-Tahrim', ayahCount: 12, juz: 28, status: 'not-started' },
  { id: 67, arabicName: 'المُلك', transliteration: 'Al-Mulk', ayahCount: 30, juz: 29, status: 'memorized' },
  { id: 68, arabicName: 'القَلَم', transliteration: 'Al-Qalam', ayahCount: 52, juz: 29, status: 'not-started' },
  { id: 69, arabicName: 'الحَاقَّة', transliteration: 'Al-Haqqah', ayahCount: 52, juz: 29, status: 'not-started' },
  { id: 70, arabicName: 'المَعَارِج', transliteration: 'Al-Maarij', ayahCount: 44, juz: 29, status: 'not-started' },
  { id: 71, arabicName: 'نُوح', transliteration: 'Nuh', ayahCount: 28, juz: 29, status: 'not-started' },
  { id: 72, arabicName: 'الجِن', transliteration: 'Al-Jinn', ayahCount: 28, juz: 29, status: 'not-started' },
  { id: 73, arabicName: 'المُزَّمِّل', transliteration: 'Al-Muzzammil', ayahCount: 20, juz: 29, status: 'not-started' },
  { id: 74, arabicName: 'المُدَّثِّر', transliteration: 'Al-Muddaththir', ayahCount: 56, juz: 29, status: 'not-started' },
  { id: 75, arabicName: 'القِيَامَة', transliteration: 'Al-Qiyamah', ayahCount: 40, juz: 29, status: 'not-started' },
  { id: 76, arabicName: 'الإِنسَان', transliteration: 'Al-Insan', ayahCount: 31, juz: 29, status: 'not-started' },
  { id: 77, arabicName: 'المُرسَلَات', transliteration: 'Al-Mursalat', ayahCount: 50, juz: 29, status: 'not-started' },
  { id: 78, arabicName: 'النَّبَأ', transliteration: 'An-Naba', ayahCount: 40, juz: 30, status: 'not-started' },
  { id: 79, arabicName: 'النَّازِعَات', transliteration: 'An-Naziat', ayahCount: 46, juz: 30, status: 'not-started' },
  { id: 80, arabicName: 'عَبَسَ', transliteration: 'Abasa', ayahCount: 42, juz: 30, status: 'not-started' },
  { id: 81, arabicName: 'التَّكوِير', transliteration: 'At-Takwir', ayahCount: 29, juz: 30, status: 'not-started' },
  { id: 82, arabicName: 'الإِنفِطَار', transliteration: 'Al-Infitar', ayahCount: 19, juz: 30, status: 'not-started' },
  { id: 83, arabicName: 'المُطَفِّفِين', transliteration: 'Al-Mutaffifin', ayahCount: 36, juz: 30, status: 'not-started' },
  { id: 84, arabicName: 'الإِنشِقَاق', transliteration: 'Al-Inshiqaq', ayahCount: 25, juz: 30, status: 'not-started' },
  { id: 85, arabicName: 'البُرُوج', transliteration: 'Al-Buruj', ayahCount: 22, juz: 30, status: 'not-started' },
  { id: 86, arabicName: 'الطَّارِق', transliteration: 'At-Tariq', ayahCount: 17, juz: 30, status: 'not-started' },
  { id: 87, arabicName: 'الأَعلَى', transliteration: 'Al-Ala', ayahCount: 19, juz: 30, status: 'memorized' },
  { id: 88, arabicName: 'الغَاشِيَة', transliteration: 'Al-Ghashiyah', ayahCount: 26, juz: 30, status: 'not-started' },
  { id: 89, arabicName: 'الفَجر', transliteration: 'Al-Fajr', ayahCount: 30, juz: 30, status: 'not-started' },
  { id: 90, arabicName: 'البَلَد', transliteration: 'Al-Balad', ayahCount: 20, juz: 30, status: 'not-started' },
  { id: 91, arabicName: 'الشَّمس', transliteration: 'Ash-Shams', ayahCount: 15, juz: 30, status: 'not-started' },
  { id: 92, arabicName: 'اللَّيل', transliteration: 'Al-Layl', ayahCount: 21, juz: 30, status: 'not-started' },
  { id: 93, arabicName: 'الضُّحَى', transliteration: 'Ad-Duha', ayahCount: 11, juz: 30, status: 'memorized' },
  { id: 94, arabicName: 'الشَّرح', transliteration: 'Ash-Sharh', ayahCount: 8, juz: 30, status: 'memorized' },
  { id: 95, arabicName: 'التِّين', transliteration: 'At-Tin', ayahCount: 8, juz: 30, status: 'memorized' },
  { id: 96, arabicName: 'العَلَق', transliteration: 'Al-Alaq', ayahCount: 19, juz: 30, status: 'not-started' },
  { id: 97, arabicName: 'القَدر', transliteration: 'Al-Qadr', ayahCount: 5, juz: 30, status: 'memorized' },
  { id: 98, arabicName: 'البَيِّنَة', transliteration: 'Al-Bayyinah', ayahCount: 8, juz: 30, status: 'not-started' },
  { id: 99, arabicName: 'الزَّلزَلَة', transliteration: 'Az-Zalzalah', ayahCount: 8, juz: 30, status: 'not-started' },
  { id: 100, arabicName: 'العَادِيَات', transliteration: 'Al-Adiyat', ayahCount: 11, juz: 30, status: 'not-started' },
  { id: 101, arabicName: 'القَارِعَة', transliteration: 'Al-Qariah', ayahCount: 11, juz: 30, status: 'not-started' },
  { id: 102, arabicName: 'التَّكَاثُر', transliteration: 'At-Takathur', ayahCount: 8, juz: 30, status: 'not-started' },
  { id: 103, arabicName: 'العَصر', transliteration: 'Al-Asr', ayahCount: 3, juz: 30, status: 'memorized' },
  { id: 104, arabicName: 'الهُمَزَة', transliteration: 'Al-Humazah', ayahCount: 9, juz: 30, status: 'not-started' },
  { id: 105, arabicName: 'الفِيل', transliteration: 'Al-Fil', ayahCount: 5, juz: 30, status: 'memorized' },
  { id: 106, arabicName: 'قُرَيش', transliteration: 'Quraysh', ayahCount: 4, juz: 30, status: 'memorized' },
  { id: 107, arabicName: 'المَاعُون', transliteration: 'Al-Maun', ayahCount: 7, juz: 30, status: 'not-started' },
  { id: 108, arabicName: 'الكَوثَر', transliteration: 'Al-Kawthar', ayahCount: 3, juz: 30, status: 'memorized' },
  { id: 109, arabicName: 'الكَافِرُون', transliteration: 'Al-Kafirun', ayahCount: 6, juz: 30, status: 'memorized' },
  { id: 110, arabicName: 'النَّصر', transliteration: 'An-Nasr', ayahCount: 3, juz: 30, status: 'memorized' },
  { id: 111, arabicName: 'المَسَد', transliteration: 'Al-Masad', ayahCount: 5, juz: 30, status: 'not-started' },
  { id: 112, arabicName: 'الإِخلَاص', transliteration: 'Al-Ikhlas', ayahCount: 4, juz: 30, status: 'memorized' },
  { id: 113, arabicName: 'الفَلَق', transliteration: 'Al-Falaq', ayahCount: 5, juz: 30, status: 'memorized' },
  { id: 114, arabicName: 'النَّاس', transliteration: 'An-Nas', ayahCount: 6, juz: 30, status: 'memorized' },
];

export function getSurahsByJuz(): JuzSection[] {
  const juzMap = new Map<number, SurahEntry[]>();

  for (const surah of SURAHS) {
    const existing = juzMap.get(surah.juz);
    if (existing) {
      existing.push(surah);
    } else {
      juzMap.set(surah.juz, [surah]);
    }
  }

  return Array.from(juzMap.entries())
    .sort(([a], [b]) => a - b)
    .map(([juz, data]) => ({ juz, data }));
}

export function getMemorizedCount(): number {
  return SURAHS.filter((s) => s.status === 'memorized').length;
}
