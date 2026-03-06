export interface WordBreakdown {
    arabic: string;
    transliteration: string;
    meaning: string;
}

export interface ArabicSentence {
    id: string;
    arabic: string;
    transliteration: string;
    englishMeaning: string;
    urduMeaning: string;
    breakdown: WordBreakdown[];
    category: "Basic" | "Greetings" | "Questions" | "Actions" | "Islamic";
    grammarNote?: string;
}

export const arabicSentences: ArabicSentence[] = [
    // Greetings & Basics
    {
        id: "s1",
        category: "Greetings",
        arabic: "كَيْفَ حَالُكَ؟",
        transliteration: "Kayfa haluka?",
        englishMeaning: "How are you? (to a male)",
        urduMeaning: "Aap kaise hain?",
        breakdown: [
            { arabic: "كَيْفَ", transliteration: "Kayfa", meaning: "How" },
            { arabic: "حَالُ", transliteration: "Halu", meaning: "Condition/State" },
            { arabic: "كَ", transliteration: "-ka", meaning: "Your (male)" }
        ],
        grammarNote: "To a female, say 'Kayfa haluki?' (-ki suffix)."
    },
    {
        id: "s2",
        category: "Greetings",
        arabic: "أَنَا بِخَيْرٍ، شُكْرًا",
        transliteration: "Ana bi-khayr, shukran",
        englishMeaning: "I am fine, thank you.",
        urduMeaning: "Main theek hoon, shukriya.",
        breakdown: [
            { arabic: "أَنَا", transliteration: "Ana", meaning: "I" },
            { arabic: "بِـ", transliteration: "bi-", meaning: "with/in" },
            { arabic: "خَيْرٍ", transliteration: "khayr", meaning: "goodness" },
            { arabic: "شُكْرًا", transliteration: "shukran", meaning: "thank you" }
        ]
    },
    {
        id: "s3",
        category: "Basic",
        arabic: "مَا اسْمُكَ؟",
        transliteration: "Ma ismuka?",
        englishMeaning: "What is your name? (to a male)",
        urduMeaning: "Aapka naam kya hai?",
        breakdown: [
            { arabic: "مَا", transliteration: "Ma", meaning: "What" },
            { arabic: "اسْمُ", transliteration: "Ismu", meaning: "Name" },
            { arabic: "كَ", transliteration: "-ka", meaning: "Your (male)" }
        ]
    },
    {
        id: "s4",
        category: "Basic",
        arabic: "اسْمِي مُحَمَّد",
        transliteration: "Ismee Muhammad",
        englishMeaning: "My name is Muhammad.",
        urduMeaning: "Mera naam Muhammad hai.",
        breakdown: [
            { arabic: "اسْمِ", transliteration: "Ism", meaning: "Name" },
            { arabic: "ـي", transliteration: "-ee", meaning: "My" },
            { arabic: "مُحَمَّد", transliteration: "Muhammad", meaning: "Muhammad" }
        ],
        grammarNote: "The suffix (-ee) added to a noun means 'my'. Ism (name) -> Ismee (my name)."
    },

    // Actions
    {
        id: "s5",
        category: "Actions",
        arabic: "أَنَا أَذْهَبُ إِلَى الْمَسْجِدِ",
        transliteration: "Ana adhhabu ilal-masjid",
        englishMeaning: "I am going to the mosque.",
        urduMeaning: "Main masjid ja raha hoon.",
        breakdown: [
            { arabic: "أَنَا", transliteration: "Ana", meaning: "I" },
            { arabic: "أَذْهَبُ", transliteration: "adhhabu", meaning: "am going" },
            { arabic: "إِلَى", transliteration: "ila", meaning: "to" },
            { arabic: "الْـ", transliteration: "al-", meaning: "the" },
            { arabic: "مَسْجِدِ", transliteration: "masjid", meaning: "mosque" }
        ],
        grammarNote: "Verbs change based on the pronoun. 'I go' is 'أَذْهَبُ', 'He goes' is 'يَذْهَبُ'."
    },
    {
        id: "s6",
        category: "Actions",
        arabic: "هُوَ يَقْرَأُ الْقُرْآنَ",
        transliteration: "Huwa yaqra'ul-Quran",
        englishMeaning: "He is reading the Quran.",
        urduMeaning: "Wo Quran padh raha hai.",
        breakdown: [
            { arabic: "هُوَ", transliteration: "Huwa", meaning: "He" },
            { arabic: "يَقْرَأُ", transliteration: "yaqra'u", meaning: "is reading/reads" },
            { arabic: "الْقُرْآنَ", transliteration: "al-Quran", meaning: "the Quran" }
        ]
    },
    {
        id: "s7",
        category: "Actions",
        arabic: "نَحْنُ نَأْكُلُ الطَّعَامَ",
        transliteration: "Nahnu na'kulut-ta'aam",
        englishMeaning: "We are eating food.",
        urduMeaning: "Hum khana kha rahe hain.",
        breakdown: [
            { arabic: "نَحْنُ", transliteration: "Nahnu", meaning: "We" },
            { arabic: "نَأْكُلُ", transliteration: "na'kulu", meaning: "are eating/eat" },
            { arabic: "الطَّعَامَ", transliteration: "al-ta'aam", meaning: "the food" }
        ]
    },

    // Questions
    {
        id: "s8",
        category: "Questions",
        arabic: "أَيْنَ تَعِيشُ؟",
        transliteration: "Ayna ta'eeshu?",
        englishMeaning: "Where do you live? (to a male)",
        urduMeaning: "Aap kahan rehte hain?",
        breakdown: [
            { arabic: "أَيْنَ", transliteration: "Ayna", meaning: "Where" },
            { arabic: "تَعِيشُ", transliteration: "ta'eeshu", meaning: "you live" }
        ]
    },
    {
        id: "s9",
        category: "Questions",
        arabic: "هَلْ تَتَحَدَّثُ الْعَرَبِيَّةَ؟",
        transliteration: "Hal tatahaddathul-Arabiyyah?",
        englishMeaning: "Do you speak Arabic?",
        urduMeaning: "Kya aap Arabi bolte hain?",
        breakdown: [
            { arabic: "هَلْ", transliteration: "Hal", meaning: "Do/Is/Are (Makes a yes/no question)" },
            { arabic: "تَتَحَدَّثُ", transliteration: "tatahaddathu", meaning: "you speak" },
            { arabic: "الْعَرَبِيَّةَ", transliteration: "al-Arabiyyah", meaning: "the Arabic (language)" }
        ],
        grammarNote: "'Hal' is placed at the beginning of a sentence to formulate a Yes/No question."
    },

    // Descriptions
    {
        id: "s10",
        category: "Basic",
        arabic: "هَذَا كِتَابٌ جَدِيدٌ",
        transliteration: "Hadha kitaabun jadeedun",
        englishMeaning: "This is a new book.",
        urduMeaning: "Ye ek nayi kitaab hai.",
        breakdown: [
            { arabic: "هَذَا", transliteration: "Hadha", meaning: "This (masculine)" },
            { arabic: "كِتَابٌ", transliteration: "kitaabun", meaning: "a book" },
            { arabic: "جَدِيدٌ", transliteration: "jadeedun", meaning: "new" }
        ],
        grammarNote: "In Arabic, the adjective comes AFTER the noun it describes. So 'new book' becomes 'book new'."
    },
    {
        id: "s11",
        category: "Basic",
        arabic: "الْبَيْتُ كَبِيرٌ وَجَمِيلٌ",
        transliteration: "Al-baytu kabeerun wa-jameelun",
        englishMeaning: "The house is big and beautiful.",
        urduMeaning: "Ghar bada aur khoobsurat hai.",
        breakdown: [
            { arabic: "الْبَيْتُ", transliteration: "Al-baytu", meaning: "The house" },
            { arabic: "كَبِيرٌ", transliteration: "kabeerun", meaning: "big" },
            { arabic: "وَ", transliteration: "wa", meaning: "and" },
            { arabic: "جَمِيلٌ", transliteration: "jameelun", meaning: "beautiful" }
        ]
    },

    // Islamic Context
    {
        id: "s12",
        category: "Islamic",
        arabic: "اللّٰهُ أَكْبَرُ",
        transliteration: "Allahu Akbar",
        englishMeaning: "Allah is the greatest.",
        urduMeaning: "Allah sabse bada hai.",
        breakdown: [
            { arabic: "اللّٰهُ", transliteration: "Allahu", meaning: "Allah" },
            { arabic: "أَكْبَرُ", transliteration: "Akbaru", meaning: "Greatest" }
        ]
    },
    {
        id: "s13",
        category: "Islamic",
        arabic: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
        transliteration: "Bismillahir-Rahmanir-Raheem",
        englishMeaning: "In the name of Allah, the Most Gracious, the Most Merciful.",
        urduMeaning: "Allah ke naam se jo bada meherbaan, nihayat reham wala hai.",
        breakdown: [
            { arabic: "بِـ", transliteration: "Bi-", meaning: "In/With" },
            { arabic: "اسْمِ", transliteration: "ism", meaning: "name" },
            { arabic: "اللَّهِ", transliteration: "Allah", meaning: "Allah" },
            { arabic: "الرَّحْمَنِ", transliteration: "ar-Rahman", meaning: "the Most Gracious" },
            { arabic: "الرَّحِيمِ", transliteration: "ar-Raheem", meaning: "the Most Merciful" }
        ]
    }
];
