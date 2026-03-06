export interface WordBreakdown {
  arabic: string;
  meaning: string;
}

export interface StoryParagraph {
  arabic: string;
  transliteration: string;
  english: string;
  words: WordBreakdown[];
}

export interface ArabicStory {
  id: number;
  title: string;
  titleArabic: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  paragraphs: StoryParagraph[];
  vocabulary: {
    arabic: string;
    transliteration: string;
    meaning: string;
  }[];
}

export const arabicStories: ArabicStory[] = [
  {
    id: 1,
    title: "The Boy and the Tree",
    titleArabic: "الوَلَدُ وَالشَّجَرَة",
    level: "Beginner",
    paragraphs: [
      {
        arabic: "كَانَ هُنَاكَ وَلَدٌ صَغِيرٌ اسْمُهُ أَحْمَدُ.",
        transliteration: "Kāna hunāka waladun ṣaghīrun ismuhu Aḥmad.",
        english: "There was a small boy. His name was Ahmad.",
        words: [
          { arabic: "كَانَ", meaning: "was / there was" },
          { arabic: "هُنَاكَ", meaning: "there" },
          { arabic: "وَلَدٌ", meaning: "a boy" },
          { arabic: "صَغِيرٌ", meaning: "small" },
          { arabic: "اسْمُهُ", meaning: "his name" },
          { arabic: "أَحْمَدُ", meaning: "Ahmad (name)" },
        ]
      },
      {
        arabic: "كَانَ أَحْمَدُ يُحِبُّ شَجَرَةً كَبِيرَةً فِي الحَدِيقَةِ.",
        transliteration: "Kāna Aḥmadu yuḥibbu shajaratan kabīratan fī al-ḥadīqah.",
        english: "Ahmad loved a big tree in the garden.",
        words: [
          { arabic: "كَانَ", meaning: "was" },
          { arabic: "أَحْمَدُ", meaning: "Ahmad" },
          { arabic: "يُحِبُّ", meaning: "loves / used to love" },
          { arabic: "شَجَرَةً", meaning: "a tree" },
          { arabic: "كَبِيرَةً", meaning: "big" },
          { arabic: "فِي", meaning: "in" },
          { arabic: "الحَدِيقَةِ", meaning: "the garden" },
        ]
      },
      {
        arabic: "كُلَّ يَوْمٍ يَجْلِسُ تَحْتَ الشَّجَرَةِ وَيَقْرَأُ القُرْآنَ.",
        transliteration: "Kulla yawmin yajlisu taḥta ash-shajarati wa yaqra'u al-Qur'ān.",
        english: "Every day he would sit under the tree and read the Quran.",
        words: [
          { arabic: "كُلَّ", meaning: "every" },
          { arabic: "يَوْمٍ", meaning: "day" },
          { arabic: "يَجْلِسُ", meaning: "he sits" },
          { arabic: "تَحْتَ", meaning: "under" },
          { arabic: "الشَّجَرَةِ", meaning: "the tree" },
          { arabic: "وَ", meaning: "and" },
          { arabic: "يَقْرَأُ", meaning: "he reads" },
          { arabic: "القُرْآنَ", meaning: "the Quran" },
        ]
      },
      {
        arabic: "قَالَ أَحْمَدُ: الحَمْدُ لِلَّهِ عَلَى هَذِهِ الشَّجَرَةِ الجَمِيلَةِ!",
        transliteration: "Qāla Aḥmadu: Al-ḥamdu lillāhi ʿalā hādhihi ash-shajarati al-jamīlah!",
        english: "Ahmad said: Praise be to Allah for this beautiful tree!",
        words: [
          { arabic: "قَالَ", meaning: "he said" },
          { arabic: "الحَمْدُ", meaning: "praise" },
          { arabic: "لِلَّهِ", meaning: "to/for Allah" },
          { arabic: "عَلَى", meaning: "for / upon" },
          { arabic: "هَذِهِ", meaning: "this (feminine)" },
          { arabic: "الشَّجَرَةِ", meaning: "the tree" },
          { arabic: "الجَمِيلَةِ", meaning: "the beautiful" },
        ]
      }
    ],
    vocabulary: [
      { arabic: "وَلَدٌ", transliteration: "walad", meaning: "boy" },
      { arabic: "صَغِيرٌ", transliteration: "ṣaghīr", meaning: "small" },
      { arabic: "شَجَرَة", transliteration: "shajarah", meaning: "tree" },
      { arabic: "كَبِيرَة", transliteration: "kabīrah", meaning: "big" },
      { arabic: "حَدِيقَة", transliteration: "ḥadīqah", meaning: "garden" },
      { arabic: "يَجْلِسُ", transliteration: "yajlisu", meaning: "he sits" },
      { arabic: "يَقْرَأُ", transliteration: "yaqra'u", meaning: "he reads" },
    ]
  },
  {
    id: 2,
    title: "Going to the Masjid",
    titleArabic: "الذَّهَابُ إِلَى المَسْجِدِ",
    level: "Beginner",
    paragraphs: [
      {
        arabic: "فِي كُلِّ يَوْمِ جُمُعَةٍ، يَذْهَبُ عُمَرُ إِلَى المَسْجِدِ مَعَ أَبِيهِ.",
        transliteration: "Fī kulli yawmi jumuʿah, yadh'habu ʿUmaru ilā al-masjidi maʿa abīhi.",
        english: "Every Friday, Umar goes to the masjid with his father.",
        words: [
          { arabic: "فِي", meaning: "in / on" },
          { arabic: "كُلِّ", meaning: "every" },
          { arabic: "يَوْمِ", meaning: "day" },
          { arabic: "جُمُعَةٍ", meaning: "Friday" },
          { arabic: "يَذْهَبُ", meaning: "he goes" },
          { arabic: "عُمَرُ", meaning: "Umar (name)" },
          { arabic: "إِلَى", meaning: "to" },
          { arabic: "المَسْجِدِ", meaning: "the mosque" },
          { arabic: "مَعَ", meaning: "with" },
          { arabic: "أَبِيهِ", meaning: "his father" },
        ]
      },
      {
        arabic: "يَلْبَسُ عُمَرُ ثَوْبًا أَبْيَضَ نَظِيفًا.",
        transliteration: "Yalbasu ʿUmaru thawban abyaḍa naẓīfan.",
        english: "Umar wears a clean white garment.",
        words: [
          { arabic: "يَلْبَسُ", meaning: "he wears" },
          { arabic: "عُمَرُ", meaning: "Umar" },
          { arabic: "ثَوْبًا", meaning: "a garment" },
          { arabic: "أَبْيَضَ", meaning: "white" },
          { arabic: "نَظِيفًا", meaning: "clean" },
        ]
      },
      {
        arabic: "يُصَلِّي عُمَرُ خَلْفَ الإِمَامِ وَيَسْتَمِعُ إِلَى الخُطْبَةِ.",
        transliteration: "Yuṣallī ʿUmaru khalfa al-imāmi wa yastamiʿu ilā al-khuṭbah.",
        english: "Umar prays behind the Imam and listens to the sermon.",
        words: [
          { arabic: "يُصَلِّي", meaning: "he prays" },
          { arabic: "خَلْفَ", meaning: "behind" },
          { arabic: "الإِمَامِ", meaning: "the Imam" },
          { arabic: "وَ", meaning: "and" },
          { arabic: "يَسْتَمِعُ", meaning: "he listens" },
          { arabic: "إِلَى", meaning: "to" },
          { arabic: "الخُطْبَةِ", meaning: "the sermon" },
        ]
      },
      {
        arabic: "بَعْدَ الصَّلَاةِ، يَقُولُ عُمَرُ: جَزَاكَ اللَّهُ خَيْرًا يَا أَبِي!",
        transliteration: "Baʿda aṣ-ṣalāti, yaqūlu ʿUmaru: Jazāka Allāhu khayran yā abī!",
        english: "After the prayer, Umar says: May Allah reward you, father!",
        words: [
          { arabic: "بَعْدَ", meaning: "after" },
          { arabic: "الصَّلَاةِ", meaning: "the prayer" },
          { arabic: "يَقُولُ", meaning: "he says" },
          { arabic: "جَزَاكَ", meaning: "may He reward you" },
          { arabic: "اللَّهُ", meaning: "Allah" },
          { arabic: "خَيْرًا", meaning: "good / goodness" },
          { arabic: "يَا", meaning: "O (calling)" },
          { arabic: "أَبِي", meaning: "my father" },
        ]
      }
    ],
    vocabulary: [
      { arabic: "مَسْجِد", transliteration: "masjid", meaning: "mosque" },
      { arabic: "جُمُعَة", transliteration: "jumuʿah", meaning: "Friday" },
      { arabic: "يَذْهَبُ", transliteration: "yadh'habu", meaning: "he goes" },
      { arabic: "ثَوْب", transliteration: "thawb", meaning: "garment" },
      { arabic: "أَبْيَض", transliteration: "abyaḍ", meaning: "white" },
      { arabic: "يُصَلِّي", transliteration: "yuṣallī", meaning: "he prays" },
      { arabic: "خُطْبَة", transliteration: "khuṭbah", meaning: "sermon" },
    ]
  },
  {
    id: 3,
    title: "Fatima's School Day",
    titleArabic: "يَوْمُ فَاطِمَةَ فِي المَدْرَسَةِ",
    level: "Beginner",
    paragraphs: [
      {
        arabic: "تَسْتَيْقِظُ فَاطِمَةُ فِي الصَّبَاحِ البَاكِرِ.",
        transliteration: "Tastayqiẓu Fāṭimatu fī aṣ-ṣabāḥi al-bākir.",
        english: "Fatima wakes up early in the morning.",
        words: [
          { arabic: "تَسْتَيْقِظُ", meaning: "she wakes up" },
          { arabic: "فَاطِمَةُ", meaning: "Fatima (name)" },
          { arabic: "فِي", meaning: "in" },
          { arabic: "الصَّبَاحِ", meaning: "the morning" },
          { arabic: "البَاكِرِ", meaning: "the early" },
        ]
      },
      {
        arabic: "تَأْكُلُ فُطُورَهَا وَتَشْرَبُ الحَلِيبَ.",
        transliteration: "Ta'kulu fuṭūrahā wa tashrabu al-ḥalīb.",
        english: "She eats her breakfast and drinks milk.",
        words: [
          { arabic: "تَأْكُلُ", meaning: "she eats" },
          { arabic: "فُطُورَهَا", meaning: "her breakfast" },
          { arabic: "وَ", meaning: "and" },
          { arabic: "تَشْرَبُ", meaning: "she drinks" },
          { arabic: "الحَلِيبَ", meaning: "the milk" },
        ]
      },
      {
        arabic: "تَذْهَبُ فَاطِمَةُ إِلَى المَدْرَسَةِ وَتَتَعَلَّمُ اللُّغَةَ العَرَبِيَّةَ.",
        transliteration: "Tadh'habu Fāṭimatu ilā al-madrasati wa tataʿallamu al-lughata al-ʿarabiyyah.",
        english: "Fatima goes to school and learns the Arabic language.",
        words: [
          { arabic: "تَذْهَبُ", meaning: "she goes" },
          { arabic: "فَاطِمَةُ", meaning: "Fatima" },
          { arabic: "إِلَى", meaning: "to" },
          { arabic: "المَدْرَسَةِ", meaning: "the school" },
          { arabic: "وَ", meaning: "and" },
          { arabic: "تَتَعَلَّمُ", meaning: "she learns" },
          { arabic: "اللُّغَةَ", meaning: "the language" },
          { arabic: "العَرَبِيَّةَ", meaning: "the Arabic" },
        ]
      },
      {
        arabic: "تَقُولُ فَاطِمَةُ: أَنَا أُحِبُّ اللُّغَةَ العَرَبِيَّةَ لِأَنَّهَا لُغَةُ القُرْآنِ!",
        transliteration: "Taqūlu Fāṭimatu: Anā uḥibbu al-lughata al-ʿarabiyyata li'annahā lughatu al-Qur'ān!",
        english: "Fatima says: I love the Arabic language because it is the language of the Quran!",
        words: [
          { arabic: "تَقُولُ", meaning: "she says" },
          { arabic: "أَنَا", meaning: "I" },
          { arabic: "أُحِبُّ", meaning: "I love" },
          { arabic: "اللُّغَةَ", meaning: "the language" },
          { arabic: "العَرَبِيَّةَ", meaning: "the Arabic" },
          { arabic: "لِأَنَّهَا", meaning: "because it" },
          { arabic: "لُغَةُ", meaning: "language of" },
          { arabic: "القُرْآنِ", meaning: "the Quran" },
        ]
      }
    ],
    vocabulary: [
      { arabic: "تَسْتَيْقِظُ", transliteration: "tastayqiẓu", meaning: "she wakes up" },
      { arabic: "صَبَاح", transliteration: "ṣabāḥ", meaning: "morning" },
      { arabic: "فُطُور", transliteration: "fuṭūr", meaning: "breakfast" },
      { arabic: "حَلِيب", transliteration: "ḥalīb", meaning: "milk" },
      { arabic: "مَدْرَسَة", transliteration: "madrasah", meaning: "school" },
      { arabic: "لُغَة", transliteration: "lughah", meaning: "language" },
      { arabic: "تَتَعَلَّمُ", transliteration: "tataʿallamu", meaning: "she learns" },
    ]
  },
  {
    id: 4,
    title: "The Kind Neighbor",
    titleArabic: "الجَارُ الطَّيِّبُ",
    level: "Intermediate",
    paragraphs: [
      {
        arabic: "يَسْكُنُ خَالِدٌ فِي بَيْتٍ صَغِيرٍ. وَلَهُ جَارٌ اسْمُهُ إِبْرَاهِيمُ.",
        transliteration: "Yaskunu Khālidun fī baytin ṣaghīr. Wa lahu jārun ismuhu Ibrāhīm.",
        english: "Khalid lives in a small house. He has a neighbor named Ibrahim.",
        words: [
          { arabic: "يَسْكُنُ", meaning: "he lives" },
          { arabic: "خَالِدٌ", meaning: "Khalid (name)" },
          { arabic: "فِي", meaning: "in" },
          { arabic: "بَيْتٍ", meaning: "a house" },
          { arabic: "صَغِيرٍ", meaning: "small" },
          { arabic: "وَلَهُ", meaning: "and he has" },
          { arabic: "جَارٌ", meaning: "a neighbor" },
          { arabic: "اسْمُهُ", meaning: "his name" },
          { arabic: "إِبْرَاهِيمُ", meaning: "Ibrahim (name)" },
        ]
      },
      {
        arabic: "كَانَ إِبْرَاهِيمُ رَجُلًا كَرِيمًا. يُسَاعِدُ النَّاسَ دَائِمًا.",
        transliteration: "Kāna Ibrāhīmu rajulan karīman. Yusāʿidu an-nāsa dā'iman.",
        english: "Ibrahim was a generous man. He always helped people.",
        words: [
          { arabic: "كَانَ", meaning: "was" },
          { arabic: "رَجُلًا", meaning: "a man" },
          { arabic: "كَرِيمًا", meaning: "generous" },
          { arabic: "يُسَاعِدُ", meaning: "he helps" },
          { arabic: "النَّاسَ", meaning: "the people" },
          { arabic: "دَائِمًا", meaning: "always" },
        ]
      },
      {
        arabic: "ذَاتَ يَوْمٍ مَرِضَ خَالِدٌ. فَجَاءَ إِبْرَاهِيمُ بِالطَّعَامِ وَالدَّوَاءِ.",
        transliteration: "Dhāta yawmin mariḍa Khālidun. Fa-jā'a Ibrāhīmu biṭ-ṭaʿāmi wad-dawā'.",
        english: "One day Khalid became sick. So Ibrahim came with food and medicine.",
        words: [
          { arabic: "ذَاتَ", meaning: "one (time)" },
          { arabic: "يَوْمٍ", meaning: "day" },
          { arabic: "مَرِضَ", meaning: "he became sick" },
          { arabic: "فَجَاءَ", meaning: "so he came" },
          { arabic: "بِالطَّعَامِ", meaning: "with the food" },
          { arabic: "وَالدَّوَاءِ", meaning: "and the medicine" },
        ]
      },
      {
        arabic: "قَالَ النَّبِيُّ ﷺ: خَيْرُ الجِيرَانِ عِنْدَ اللَّهِ خَيْرُهُمْ لِجَارِهِ.",
        transliteration: "Qāla an-Nabiyyu ﷺ: Khayru al-jīrāni ʿinda Allāhi khayruhum li-jārih.",
        english: "The Prophet ﷺ said: The best neighbor in the sight of Allah is the best to his neighbor.",
        words: [
          { arabic: "قَالَ", meaning: "he said" },
          { arabic: "النَّبِيُّ", meaning: "the Prophet" },
          { arabic: "خَيْرُ", meaning: "best of" },
          { arabic: "الجِيرَانِ", meaning: "the neighbors" },
          { arabic: "عِنْدَ", meaning: "in the sight of" },
          { arabic: "اللَّهِ", meaning: "Allah" },
          { arabic: "خَيْرُهُمْ", meaning: "the best of them" },
          { arabic: "لِجَارِهِ", meaning: "to his neighbor" },
        ]
      }
    ],
    vocabulary: [
      { arabic: "بَيْت", transliteration: "bayt", meaning: "house" },
      { arabic: "جَار", transliteration: "jār", meaning: "neighbor" },
      { arabic: "كَرِيم", transliteration: "karīm", meaning: "generous" },
      { arabic: "يُسَاعِدُ", transliteration: "yusāʿidu", meaning: "he helps" },
      { arabic: "مَرِضَ", transliteration: "mariḍa", meaning: "he became sick" },
      { arabic: "طَعَام", transliteration: "ṭaʿām", meaning: "food" },
      { arabic: "دَوَاء", transliteration: "dawā'", meaning: "medicine" },
    ]
  },
  {
    id: 5,
    title: "The Lost Cat",
    titleArabic: "القِطَّةُ الضَّائِعَةُ",
    level: "Beginner",
    paragraphs: [
      {
        arabic: "عِنْدَ زَيْنَبَ قِطَّةٌ جَمِيلَةٌ. اسْمُهَا لُؤْلُؤَةُ.",
        transliteration: "ʿInda Zaynaba qiṭṭatun jamīlah. Ismuhā Lu'lu'ah.",
        english: "Zaynab has a beautiful cat. Her name is Lu'lu'ah (Pearl).",
        words: [
          { arabic: "عِنْدَ", meaning: "at / has" },
          { arabic: "زَيْنَبَ", meaning: "Zaynab (name)" },
          { arabic: "قِطَّةٌ", meaning: "a cat" },
          { arabic: "جَمِيلَةٌ", meaning: "beautiful" },
          { arabic: "اسْمُهَا", meaning: "her name" },
          { arabic: "لُؤْلُؤَةُ", meaning: "Pearl (name)" },
        ]
      },
      {
        arabic: "فِي يَوْمٍ مِنَ الأَيَّامِ ضَاعَتِ القِطَّةُ. حَزِنَتْ زَيْنَبُ كَثِيرًا.",
        transliteration: "Fī yawmin min al-ayyāmi ḍāʿat al-qiṭṭah. Ḥazinat Zaynabu kathīran.",
        english: "One day the cat got lost. Zaynab was very sad.",
        words: [
          { arabic: "فِي", meaning: "in" },
          { arabic: "يَوْمٍ", meaning: "a day" },
          { arabic: "مِنَ", meaning: "from" },
          { arabic: "الأَيَّامِ", meaning: "the days" },
          { arabic: "ضَاعَتِ", meaning: "got lost" },
          { arabic: "القِطَّةُ", meaning: "the cat" },
          { arabic: "حَزِنَتْ", meaning: "she became sad" },
          { arabic: "كَثِيرًا", meaning: "a lot / very much" },
        ]
      },
      {
        arabic: "بَحَثَتْ زَيْنَبُ فِي كُلِّ مَكَانٍ. ثُمَّ دَعَتِ اللَّهَ أَنْ يُعِيدَ قِطَّتَهَا.",
        transliteration: "Baḥathat Zaynabu fī kulli makān. Thumma daʿat Allāha an yuʿīda qiṭṭatahā.",
        english: "Zaynab searched everywhere. Then she prayed to Allah to return her cat.",
        words: [
          { arabic: "بَحَثَتْ", meaning: "she searched" },
          { arabic: "فِي", meaning: "in" },
          { arabic: "كُلِّ", meaning: "every" },
          { arabic: "مَكَانٍ", meaning: "place" },
          { arabic: "ثُمَّ", meaning: "then" },
          { arabic: "دَعَتِ", meaning: "she prayed / called" },
          { arabic: "اللَّهَ", meaning: "Allah" },
          { arabic: "أَنْ", meaning: "that (to)" },
          { arabic: "يُعِيدَ", meaning: "He returns" },
          { arabic: "قِطَّتَهَا", meaning: "her cat" },
        ]
      },
      {
        arabic: "وَجَدَتْ زَيْنَبُ القِطَّةَ تَحْتَ الشَّجَرَةِ! قَالَتْ: الحَمْدُ لِلَّهِ!",
        transliteration: "Wajadat Zaynabu al-qiṭṭata taḥta ash-shajarah! Qālat: Al-ḥamdu lillāh!",
        english: "Zaynab found the cat under the tree! She said: Praise be to Allah!",
        words: [
          { arabic: "وَجَدَتْ", meaning: "she found" },
          { arabic: "القِطَّةَ", meaning: "the cat" },
          { arabic: "تَحْتَ", meaning: "under" },
          { arabic: "الشَّجَرَةِ", meaning: "the tree" },
          { arabic: "قَالَتْ", meaning: "she said" },
          { arabic: "الحَمْدُ", meaning: "praise" },
          { arabic: "لِلَّهِ", meaning: "to/for Allah" },
        ]
      }
    ],
    vocabulary: [
      { arabic: "قِطَّة", transliteration: "qiṭṭah", meaning: "cat" },
      { arabic: "جَمِيلَة", transliteration: "jamīlah", meaning: "beautiful" },
      { arabic: "ضَاعَتْ", transliteration: "ḍāʿat", meaning: "got lost" },
      { arabic: "حَزِنَتْ", transliteration: "ḥazinat", meaning: "she became sad" },
      { arabic: "بَحَثَتْ", transliteration: "baḥathat", meaning: "she searched" },
      { arabic: "دَعَتْ", transliteration: "daʿat", meaning: "she prayed/called" },
      { arabic: "وَجَدَتْ", transliteration: "wajadat", meaning: "she found" },
    ]
  },
  {
    id: 6,
    title: "The Merciful Farmer",
    titleArabic: "الفَلَّاحُ الرَّحِيمُ",
    level: "Intermediate",
    paragraphs: [
      {
        arabic: "كَانَ هُنَاكَ فَلَّاحٌ اسْمُهُ يُوسُفُ. كَانَ يَعْمَلُ فِي حَقْلِهِ كُلَّ يَوْمٍ.",
        transliteration: "Kāna hunāka fallāḥun ismuhu Yūsuf. Kāna yaʿmalu fī ḥaqlihī kulla yawm.",
        english: "There was a farmer named Yusuf. He worked in his field every day.",
        words: [
          { arabic: "كَانَ", meaning: "was / there was" },
          { arabic: "هُنَاكَ", meaning: "there" },
          { arabic: "فَلَّاحٌ", meaning: "a farmer" },
          { arabic: "اسْمُهُ", meaning: "his name" },
          { arabic: "يُوسُفُ", meaning: "Yusuf (name)" },
          { arabic: "يَعْمَلُ", meaning: "he works" },
          { arabic: "فِي", meaning: "in" },
          { arabic: "حَقْلِهِ", meaning: "his field" },
          { arabic: "كُلَّ", meaning: "every" },
          { arabic: "يَوْمٍ", meaning: "day" },
        ]
      },
      {
        arabic: "رَأَى يُوسُفُ عُصْفُورًا صَغِيرًا عِنْدَ البِئْرِ. كَانَ العُصْفُورُ عَطْشَانَ.",
        transliteration: "Ra'ā Yūsufu ʿuṣfūran ṣaghīran ʿinda al-bi'r. Kāna al-ʿuṣfūru ʿaṭshān.",
        english: "Yusuf saw a small bird near the well. The bird was thirsty.",
        words: [
          { arabic: "رَأَى", meaning: "he saw" },
          { arabic: "عُصْفُورًا", meaning: "a bird" },
          { arabic: "صَغِيرًا", meaning: "small" },
          { arabic: "عِنْدَ", meaning: "near / at" },
          { arabic: "البِئْرِ", meaning: "the well" },
          { arabic: "كَانَ", meaning: "was" },
          { arabic: "العُصْفُورُ", meaning: "the bird" },
          { arabic: "عَطْشَانَ", meaning: "thirsty" },
        ]
      },
      {
        arabic: "أَخَذَ يُوسُفُ مَاءً فِي يَدِهِ وَسَقَى العُصْفُورَ.",
        transliteration: "Akhadha Yūsufu mā'an fī yadihī wa saqā al-ʿuṣfūr.",
        english: "Yusuf took water in his hand and gave the bird a drink.",
        words: [
          { arabic: "أَخَذَ", meaning: "he took" },
          { arabic: "مَاءً", meaning: "water" },
          { arabic: "فِي", meaning: "in" },
          { arabic: "يَدِهِ", meaning: "his hand" },
          { arabic: "وَ", meaning: "and" },
          { arabic: "سَقَى", meaning: "he gave a drink" },
          { arabic: "العُصْفُورَ", meaning: "the bird" },
        ]
      },
      {
        arabic: "قَالَ النَّبِيُّ ﷺ: فِي كُلِّ ذَاتِ كَبِدٍ رَطْبَةٍ أَجْرٌ.",
        transliteration: "Qāla an-Nabiyyu ﷺ: Fī kulli dhāti kabidin raṭbatin ajr.",
        english: "The Prophet ﷺ said: In every living creature there is a reward (for helping it).",
        words: [
          { arabic: "قَالَ", meaning: "he said" },
          { arabic: "النَّبِيُّ", meaning: "the Prophet" },
          { arabic: "فِي", meaning: "in" },
          { arabic: "كُلِّ", meaning: "every" },
          { arabic: "ذَاتِ", meaning: "possessor of" },
          { arabic: "كَبِدٍ", meaning: "liver (= living thing)" },
          { arabic: "رَطْبَةٍ", meaning: "moist (= alive)" },
          { arabic: "أَجْرٌ", meaning: "a reward" },
        ]
      }
    ],
    vocabulary: [
      { arabic: "فَلَّاح", transliteration: "fallāḥ", meaning: "farmer" },
      { arabic: "حَقْل", transliteration: "ḥaql", meaning: "field" },
      { arabic: "عُصْفُور", transliteration: "ʿuṣfūr", meaning: "bird" },
      { arabic: "بِئْر", transliteration: "bi'r", meaning: "well" },
      { arabic: "عَطْشَان", transliteration: "ʿaṭshān", meaning: "thirsty" },
      { arabic: "مَاء", transliteration: "mā'", meaning: "water" },
      { arabic: "سَقَى", transliteration: "saqā", meaning: "he gave a drink" },
    ]
  }
];
