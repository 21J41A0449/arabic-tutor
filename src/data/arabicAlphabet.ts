export interface ArabicLetter {
  letter: string;
  name: string;
  transliteration: string;
  urduName: string;
  urduSound: string;
  position: "initial" | "medial" | "final" | "isolated";
  example: string;
  exampleMeaning: string;
}

export const arabicAlphabet: ArabicLetter[] = [
  { letter: "ا", name: "Alif", transliteration: "a", urduName: "Alif", urduSound: "A", position: "isolated", example: "اللّٰه", exampleMeaning: "Allah (Khuda)" },
  { letter: "ب", name: "Ba", transliteration: "b", urduName: "Ba", urduSound: "B", position: "isolated", example: "بِسْمِ", exampleMeaning: "Bismi (Naam se)" },
  { letter: "ت", name: "Ta", transliteration: "t", urduName: "Ta", urduSound: "T", position: "isolated", example: "تَوْبَة", exampleMeaning: "Tauba (Maafi)" },
  { letter: "ث", name: "Tha", transliteration: "th", urduName: "Sa", urduSound: "S (halka)", position: "isolated", example: "ثَوَاب", exampleMeaning: "Sawaab (Naiki ka badla)" },
  { letter: "ج", name: "Jim", transliteration: "j", urduName: "Jeem", urduSound: "J", position: "isolated", example: "جَنَّة", exampleMeaning: "Jannat (Behisht)" },
  { letter: "ح", name: "Ha", transliteration: "ḥ", urduName: "Ha", urduSound: "H (gehra)", position: "isolated", example: "حَمْد", exampleMeaning: "Hamd (Tareef)" },
  { letter: "خ", name: "Kha", transliteration: "kh", urduName: "Kha", urduSound: "Kh", position: "isolated", example: "خَيْر", exampleMeaning: "Khair (Bhalai)" },
  { letter: "د", name: "Dal", transliteration: "d", urduName: "Daal", urduSound: "D", position: "isolated", example: "دِين", exampleMeaning: "Deen (Mazhab)" },
  { letter: "ذ", name: "Dhal", transliteration: "dh", urduName: "Zaal", urduSound: "Z (halka)", position: "isolated", example: "ذِكْر", exampleMeaning: "Zikr (Yaad karna)" },
  { letter: "ر", name: "Ra", transliteration: "r", urduName: "Ra", urduSound: "R", position: "isolated", example: "رَحْمَة", exampleMeaning: "Rehmat (Meherbani)" },
  { letter: "ز", name: "Zay", transliteration: "z", urduName: "Za", urduSound: "Z", position: "isolated", example: "زَكَاة", exampleMeaning: "Zakaat (Sadqa)" },
  { letter: "س", name: "Sin", transliteration: "s", urduName: "Seen", urduSound: "S", position: "isolated", example: "سَلَام", exampleMeaning: "Salaam (Amaan)" },
  { letter: "ش", name: "Shin", transliteration: "sh", urduName: "Sheen", urduSound: "Sh", position: "isolated", example: "شُكْر", exampleMeaning: "Shukar (Ahsaan maanna)" },
  { letter: "ص", name: "Sad", transliteration: "ṣ", urduName: "Suaad", urduSound: "S (bhari)", position: "isolated", example: "صَلَاة", exampleMeaning: "Salaat (Namaaz)" },
  { letter: "ض", name: "Dad", transliteration: "ḍ", urduName: "Duaad", urduSound: "D (bhari)", position: "isolated", example: "ضَلَال", exampleMeaning: "Zalaal (Gumrahi)" },
  { letter: "ط", name: "Taa", transliteration: "ṭ", urduName: "Toa", urduSound: "T (bhari)", position: "isolated", example: "طَهَارَة", exampleMeaning: "Taharat (Paaki)" },
  { letter: "ظ", name: "Dhaa", transliteration: "ẓ", urduName: "Zoa", urduSound: "Z (bhari)", position: "isolated", example: "ظُلْم", exampleMeaning: "Zulm (Na-insaafi)" },
  { letter: "ع", name: "Ain", transliteration: "ʿ", urduName: "Ain", urduSound: "A (gehra)", position: "isolated", example: "عِلْم", exampleMeaning: "Ilm (Jaanna)" },
  { letter: "غ", name: "Ghain", transliteration: "gh", urduName: "Ghain", urduSound: "Gh", position: "isolated", example: "غَفُور", exampleMeaning: "Ghafoor (Maaf karne wala)" },
  { letter: "ف", name: "Fa", transliteration: "f", urduName: "Fa", urduSound: "F", position: "isolated", example: "فَجْر", exampleMeaning: "Fajr (Subah)" },
  { letter: "ق", name: "Qaf", transliteration: "q", urduName: "Qaaf", urduSound: "Q", position: "isolated", example: "قُرْآن", exampleMeaning: "Quran" },
  { letter: "ك", name: "Kaf", transliteration: "k", urduName: "Kaaf", urduSound: "K", position: "isolated", example: "كِتَاب", exampleMeaning: "Kitaab (Book)" },
  { letter: "ل", name: "Lam", transliteration: "l", urduName: "Laam", urduSound: "L", position: "isolated", example: "لَيْل", exampleMeaning: "Lail (Raat)" },
  { letter: "م", name: "Mim", transliteration: "m", urduName: "Meem", urduSound: "M", position: "isolated", example: "مُسْلِم", exampleMeaning: "Muslim" },
  { letter: "ن", name: "Nun", transliteration: "n", urduName: "Noon", urduSound: "N", position: "isolated", example: "نُور", exampleMeaning: "Noor (Roshni)" },
  { letter: "ه", name: "Ha", transliteration: "h", urduName: "Ha", urduSound: "H", position: "isolated", example: "هُدَى", exampleMeaning: "Huda (Rahnumai)" },
  { letter: "و", name: "Waw", transliteration: "w", urduName: "Waao", urduSound: "W", position: "isolated", example: "وَحْي", exampleMeaning: "Wahi (Ilhaam)" },
  { letter: "ي", name: "Ya", transliteration: "y", urduName: "Ya", urduSound: "Y", position: "isolated", example: "يَوْم", exampleMeaning: "Yaum (Din)" },
];

export interface QuranicWord {
  arabic: string;
  transliteration: string;
  meaning: string;
  category: string;
  frequency: string;
}

export const quranicVocabulary: QuranicWord[] = [
  { arabic: "اللّٰه", transliteration: "Allah", meaning: "Allah (Khuda)", category: "Naam", frequency: "2699" },
  { arabic: "رَبّ", transliteration: "Rabb", meaning: "Rabb (Paalanhaar)", category: "Naam", frequency: "980" },
  { arabic: "قَالَ", transliteration: "Qaala", meaning: "Kaha", category: "Fael", frequency: "1722" },
  { arabic: "كَانَ", transliteration: "Kaana", meaning: "Tha / Hua", category: "Fael", frequency: "1390" },
  { arabic: "عَلَى", transliteration: "Alaa", meaning: "Par / Upar", category: "Harf", frequency: "1445" },
  { arabic: "مِنْ", transliteration: "Min", meaning: "Se / Mein se", category: "Harf", frequency: "3226" },
  { arabic: "فِي", transliteration: "Fee", meaning: "Mein", category: "Harf", frequency: "1701" },
  { arabic: "إِلَى", transliteration: "Ilaa", meaning: "Ki taraf / Tak", category: "Harf", frequency: "742" },
  { arabic: "أَرْض", transliteration: "Ard", meaning: "Zameen", category: "Ism", frequency: "461" },
  { arabic: "سَمَاء", transliteration: "Samaa", meaning: "Aasmaan", category: "Ism", frequency: "310" },
  { arabic: "يَوْم", transliteration: "Yawm", meaning: "Din", category: "Ism", frequency: "475" },
  { arabic: "نَاس", transliteration: "Naas", meaning: "Log (Insaan)", category: "Ism", frequency: "241" },
  { arabic: "عَلِمَ", transliteration: "Alima", meaning: "Jaana (Jaanna)", category: "Fael", frequency: "382" },
  { arabic: "آمَنَ", transliteration: "Aamana", meaning: "Imaan laaya (Yaqeen kiya)", category: "Fael", frequency: "537" },
  { arabic: "كِتَاب", transliteration: "Kitaab", meaning: "Kitaab (Book)", category: "Ism", frequency: "319" },
  { arabic: "رَحْمَة", transliteration: "Rahma", meaning: "Rehmat (Meherbani)", category: "Ism", frequency: "145" },
];

export interface Lesson {
  id: number;
  title: string;
  urduTitle: string;
  description: string;
  icon: string;
  topics: string[];
  level: "beginner" | "intermediate" | "advanced";
}

export const lessons: Lesson[] = [
  { id: 1, title: "Arabic Alphabet", urduTitle: "Arabi Huroof", description: "Arabi ke 28 huroof seekhein — unki awaaz aur likhaawat", icon: "✍️", topics: ["Huroof pehchaan", "Talaffuz", "Likhaawat"], level: "beginner" },
  { id: 2, title: "Harakat (Vowels)", urduTitle: "Harakaat (Zabar Zer Pesh)", description: "Fatha, Kasra, Damma — Arabi ki harakaat seekhein", icon: "🔤", topics: ["Fatha", "Kasra", "Damma", "Sukoon"], level: "beginner" },
  { id: 3, title: "Joining Letters", urduTitle: "Huroof Jodna", description: "Huroof ko alfaaz mein jodna seekhein", icon: "🔗", topics: ["Shuru", "Beech", "Aakhir", "Alag"], level: "beginner" },
  { id: 4, title: "Quranic Words", urduTitle: "Qurani Alfaaz", description: "Quran mein sabse zyada aane wale alfaaz", icon: "📖", topics: ["Naam", "Fael", "Harf"], level: "intermediate" },
  { id: 99, title: "Short Stories", urduTitle: "Choti Kahaniyaan", description: "Arabi samajhne ke liye aasaan kahaniyaan — har lafz ka matlab", icon: "📚", topics: ["Qissay", "Lafz ba Lafz", "Vocabulary"], level: "beginner" },
  { id: 5, title: "Basic Grammar", urduTitle: "Bunyaadi Grammar", description: "Arabi grammar ki bunyaad — Ism, Fael, Harf", icon: "📝", topics: ["Ism (Noun)", "Fael (Verb)", "Harf (Particle)"], level: "advanced" },
];
