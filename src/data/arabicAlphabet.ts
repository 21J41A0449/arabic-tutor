export interface ArabicLetter {
  letter: string;
  name: string;
  transliteration: string;
  hindiName: string;
  hindiSound: string;
  position: "initial" | "medial" | "final" | "isolated";
  example: string;
  exampleMeaning: string;
}

export const arabicAlphabet: ArabicLetter[] = [
  { letter: "ا", name: "Alif", transliteration: "a", hindiName: "अलिफ़", hindiSound: "अ", position: "isolated", example: "اللّٰه", exampleMeaning: "अल्लाह (ईश्वर)" },
  { letter: "ب", name: "Ba", transliteration: "b", hindiName: "बा", hindiSound: "ब", position: "isolated", example: "بِسْمِ", exampleMeaning: "बिस्मि (नाम से)" },
  { letter: "ت", name: "Ta", transliteration: "t", hindiName: "ता", hindiSound: "त", position: "isolated", example: "تَوْبَة", exampleMeaning: "तौबा (पश्चाताप)" },
  { letter: "ث", name: "Tha", transliteration: "th", hindiName: "सा", hindiSound: "स (हल्का)", position: "isolated", example: "ثَوَاب", exampleMeaning: "सवाब (पुण्य)" },
  { letter: "ج", name: "Jim", transliteration: "j", hindiName: "जीम", hindiSound: "ज", position: "isolated", example: "جَنَّة", exampleMeaning: "जन्नत (स्वर्ग)" },
  { letter: "ح", name: "Ha", transliteration: "ḥ", hindiName: "हा", hindiSound: "ह (गहरा)", position: "isolated", example: "حَمْد", exampleMeaning: "हम्द (प्रशंसा)" },
  { letter: "خ", name: "Kha", transliteration: "kh", hindiName: "ख़ा", hindiSound: "ख़", position: "isolated", example: "خَيْر", exampleMeaning: "ख़ैर (भलाई)" },
  { letter: "د", name: "Dal", transliteration: "d", hindiName: "दाल", hindiSound: "द", position: "isolated", example: "دِين", exampleMeaning: "दीन (धर्म)" },
  { letter: "ذ", name: "Dhal", transliteration: "dh", hindiName: "ज़ाल", hindiSound: "ज़ (हल्का)", position: "isolated", example: "ذِكْر", exampleMeaning: "ज़िक्र (स्मरण)" },
  { letter: "ر", name: "Ra", transliteration: "r", hindiName: "रा", hindiSound: "र", position: "isolated", example: "رَحْمَة", exampleMeaning: "रहमत (दया)" },
  { letter: "ز", name: "Zay", transliteration: "z", hindiName: "ज़ा", hindiSound: "ज़", position: "isolated", example: "زَكَاة", exampleMeaning: "ज़कात (दान)" },
  { letter: "س", name: "Sin", transliteration: "s", hindiName: "सीन", hindiSound: "स", position: "isolated", example: "سَلَام", exampleMeaning: "सलाम (शांति)" },
  { letter: "ش", name: "Shin", transliteration: "sh", hindiName: "शीन", hindiSound: "श", position: "isolated", example: "شُكْر", exampleMeaning: "शुक्र (धन्यवाद)" },
  { letter: "ص", name: "Sad", transliteration: "ṣ", hindiName: "स्वाद", hindiSound: "स (भारी)", position: "isolated", example: "صَلَاة", exampleMeaning: "सलात (नमाज़)" },
  { letter: "ض", name: "Dad", transliteration: "ḍ", hindiName: "दाद", hindiSound: "द (भारी)", position: "isolated", example: "ضَلَال", exampleMeaning: "ज़लाल (भटकाव)" },
  { letter: "ط", name: "Taa", transliteration: "ṭ", hindiName: "तोए", hindiSound: "त (भारी)", position: "isolated", example: "طَهَارَة", exampleMeaning: "तहारत (पवित्रता)" },
  { letter: "ظ", name: "Dhaa", transliteration: "ẓ", hindiName: "ज़ोए", hindiSound: "ज़ (भारी)", position: "isolated", example: "ظُلْم", exampleMeaning: "ज़ुल्म (अत्याचार)" },
  { letter: "ع", name: "Ain", transliteration: "ʿ", hindiName: "ऐन", hindiSound: "अ (गहरा)", position: "isolated", example: "عِلْم", exampleMeaning: "इल्म (ज्ञान)" },
  { letter: "غ", name: "Ghain", transliteration: "gh", hindiName: "ग़ैन", hindiSound: "ग़", position: "isolated", example: "غَفُور", exampleMeaning: "ग़फ़ूर (क्षमाशील)" },
  { letter: "ف", name: "Fa", transliteration: "f", hindiName: "फ़ा", hindiSound: "फ़", position: "isolated", example: "فَجْر", exampleMeaning: "फ़ज्र (सुबह)" },
  { letter: "ق", name: "Qaf", transliteration: "q", hindiName: "क़ाफ़", hindiSound: "क़", position: "isolated", example: "قُرْآن", exampleMeaning: "क़ुरआन" },
  { letter: "ك", name: "Kaf", transliteration: "k", hindiName: "काफ़", hindiSound: "क", position: "isolated", example: "كِتَاب", exampleMeaning: "किताब (पुस्तक)" },
  { letter: "ل", name: "Lam", transliteration: "l", hindiName: "लाम", hindiSound: "ल", position: "isolated", example: "لَيْل", exampleMeaning: "लैल (रात)" },
  { letter: "م", name: "Mim", transliteration: "m", hindiName: "मीम", hindiSound: "म", position: "isolated", example: "مُسْلِم", exampleMeaning: "मुस्लिम" },
  { letter: "ن", name: "Nun", transliteration: "n", hindiName: "नून", hindiSound: "न", position: "isolated", example: "نُور", exampleMeaning: "नूर (प्रकाश)" },
  { letter: "ه", name: "Ha", transliteration: "h", hindiName: "हा", hindiSound: "ह", position: "isolated", example: "هُدَى", exampleMeaning: "हुदा (मार्गदर्शन)" },
  { letter: "و", name: "Waw", transliteration: "w", hindiName: "वाव", hindiSound: "व", position: "isolated", example: "وَحْي", exampleMeaning: "वह्य (प्रकाशना)" },
  { letter: "ي", name: "Ya", transliteration: "y", hindiName: "या", hindiSound: "य", position: "isolated", example: "يَوْم", exampleMeaning: "यौम (दिन)" },
];

export interface QuranicWord {
  arabic: string;
  transliteration: string;
  hindi: string;
  category: string;
  frequency: string;
}

export const quranicVocabulary: QuranicWord[] = [
  { arabic: "اللّٰه", transliteration: "Allah", hindi: "अल्लाह (ईश्वर)", category: "नाम", frequency: "2699" },
  { arabic: "رَبّ", transliteration: "Rabb", hindi: "रब (पालनहार)", category: "नाम", frequency: "980" },
  { arabic: "قَالَ", transliteration: "Qaala", hindi: "कहा", category: "क्रिया", frequency: "1722" },
  { arabic: "كَانَ", transliteration: "Kaana", hindi: "था/हुआ", category: "क्रिया", frequency: "1390" },
  { arabic: "عَلَى", transliteration: "Alaa", hindi: "पर/ऊपर", category: "हर्फ़", frequency: "1445" },
  { arabic: "مِنْ", transliteration: "Min", hindi: "से/में से", category: "हर्फ़", frequency: "3226" },
  { arabic: "فِي", transliteration: "Fee", hindi: "में", category: "हर्फ़", frequency: "1701" },
  { arabic: "إِلَى", transliteration: "Ilaa", hindi: "की ओर/तक", category: "हर्फ़", frequency: "742" },
  { arabic: "أَرْض", transliteration: "Ard", hindi: "ज़मीन (पृथ्वी)", category: "संज्ञा", frequency: "461" },
  { arabic: "سَمَاء", transliteration: "Samaa", hindi: "आसमान", category: "संज्ञा", frequency: "310" },
  { arabic: "يَوْم", transliteration: "Yawm", hindi: "दिन", category: "संज्ञा", frequency: "475" },
  { arabic: "نَاس", transliteration: "Naas", hindi: "लोग (मनुष्य)", category: "संज्ञा", frequency: "241" },
  { arabic: "عَلِمَ", transliteration: "Alima", hindi: "जाना (जानना)", category: "क्रिया", frequency: "382" },
  { arabic: "آمَنَ", transliteration: "Aamana", hindi: "ईमान लाया (विश्वास किया)", category: "क्रिया", frequency: "537" },
  { arabic: "كِتَاب", transliteration: "Kitaab", hindi: "किताब (पुस्तक)", category: "संज्ञा", frequency: "319" },
  { arabic: "رَحْمَة", transliteration: "Rahma", hindi: "रहमत (दया)", category: "संज्ञा", frequency: "145" },
];

export interface Lesson {
  id: number;
  title: string;
  hindiTitle: string;
  description: string;
  icon: string;
  topics: string[];
  level: "beginner" | "intermediate" | "advanced";
}

export const lessons: Lesson[] = [
  { id: 1, title: "Arabic Alphabet", hindiTitle: "अरबी वर्णमाला", description: "अरबी के 28 अक्षर सीखें — उनकी आवाज़ और लिखावट", icon: "✍️", topics: ["अक्षर पहचान", "उच्चारण", "लिखावट"], level: "beginner" },
  { id: 2, title: "Harakat (Vowels)", hindiTitle: "हरकात (स्वर चिह्न)", description: "फ़तहा, कसरा, ज़म्मा — अरबी स्वर चिह्न सीखें", icon: "🔤", topics: ["फ़तहा", "कसरा", "ज़म्मा", "सुकून"], level: "beginner" },
  { id: 3, title: "Joining Letters", hindiTitle: "अक्षर जोड़ना", description: "अक्षरों को शब्दों में जोड़ना सीखें", icon: "🔗", topics: ["शुरू", "बीच", "आख़िर", "अलग"], level: "beginner" },
  { id: 4, title: "Quranic Words", hindiTitle: "क़ुरआनी शब्द", description: "क़ुरआन में सबसे ज़्यादा आने वाले शब्द", icon: "📖", topics: ["नाम", "क्रिया", "हर्फ़"], level: "intermediate" },
  { id: 5, title: "Surah Al-Fatiha", hindiTitle: "सूरह अल-फ़ातिहा", description: "क़ुरआन की पहली सूरह — शब्द दर शब्द अर्थ", icon: "🕌", topics: ["तर्जुमा", "तफ़सीर", "ग्रामर"], level: "intermediate" },
  { id: 6, title: "Basic Grammar", hindiTitle: "बुनियादी व्याकरण", description: "अरबी व्याकरण की बुनियाद — इस्म, फ़ेल, हर्फ़", icon: "📝", topics: ["इस्म (संज्ञा)", "फ़ेल (क्रिया)", "हर्फ़ (अव्यय)"], level: "advanced" },
];
