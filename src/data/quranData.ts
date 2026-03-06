export interface QuranVerse {
    verseNumber: number;
    arabic: string;
    romanUrdu: string;
    english: string;
}

export interface QuranSurah {
    id: number;
    name: string;
    arabicName: string;
    englishName: string;
    revelationType: "Makki" | "Madani";
    totalVerses: number;
    paraNumber: number;
    verses: QuranVerse[];
}

export const quranSurahs: QuranSurah[] = [
    {
        id: 1,
        name: "Al-Fatiha",
        arabicName: "الفَاتِحَة",
        englishName: "The Opening",
        revelationType: "Makki",
        totalVerses: 7,
        paraNumber: 1,
        verses: [
            { verseNumber: 1, arabic: "بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ", romanUrdu: "Allah ke naam se jo bada meherbaan, nihayat reham wala hai.", english: "In the name of Allah, the Most Gracious, the Most Merciful." },
            { verseNumber: 2, arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", romanUrdu: "Sab tareef Allah ke liye hai jo tamam jahano ka paalanhaar hai.", english: "All praise is due to Allah, Lord of the worlds." },
            { verseNumber: 3, arabic: "الرَّحْمَـٰنِ الرَّحِيمِ", romanUrdu: "Bada meherbaan, nihayat reham wala.", english: "The Most Gracious, the Most Merciful." },
            { verseNumber: 4, arabic: "مَالِكِ يَوْمِ الدِّينِ", romanUrdu: "Roz-e-jaza ka maalik hai.", english: "Master of the Day of Judgment." },
            { verseNumber: 5, arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", romanUrdu: "Hum teri hi ibadat karte hain aur tujh hi se madad maangte hain.", english: "You alone we worship, and You alone we ask for help." },
            { verseNumber: 6, arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", romanUrdu: "Hume seedha raasta dikha.", english: "Guide us on the Straight Path." },
            { verseNumber: 7, arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", romanUrdu: "Un logon ka raasta jin par tu ne inaam kiya, na un ka jinpar ghazab hua aur na gumraahon ka.", english: "The path of those You have blessed, not of those who earned anger, nor of those who went astray." },
        ]
    },
    {
        id: 112,
        name: "Al-Ikhlas",
        arabicName: "الإخْلَاص",
        englishName: "The Sincerity",
        revelationType: "Makki",
        totalVerses: 4,
        paraNumber: 30,
        verses: [
            { verseNumber: 1, arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ", romanUrdu: "Keh dijiye: wo Allah ek hai.", english: "Say: He is Allah, the One." },
            { verseNumber: 2, arabic: "اللَّهُ الصَّمَدُ", romanUrdu: "Allah be-niyaaz hai.", english: "Allah, the Eternal Refuge." },
            { verseNumber: 3, arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ", romanUrdu: "Na us ki koi aulaad hai aur na wo kisi ki aulaad hai.", english: "He neither begets nor is born." },
            { verseNumber: 4, arabic: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", romanUrdu: "Aur na koi uska hamsar hai.", english: "Nor is there to Him any equivalent." },
        ]
    },
    {
        id: 113,
        name: "Al-Falaq",
        arabicName: "الفَلَق",
        englishName: "The Daybreak",
        revelationType: "Makki",
        totalVerses: 5,
        paraNumber: 30,
        verses: [
            { verseNumber: 1, arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", romanUrdu: "Keh dijiye: main subah ke Rabb ki panah maangta hoon.", english: "Say: I seek refuge in the Lord of daybreak." },
            { verseNumber: 2, arabic: "مِن شَرِّ مَا خَلَقَ", romanUrdu: "Har us cheez ke shar se jo Us ne paida ki.", english: "From the evil of that which He created." },
            { verseNumber: 3, arabic: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ", romanUrdu: "Aur andheri raat ke shar se jab wo chhaa jaaye.", english: "And from the evil of darkness when it settles." },
            { verseNumber: 4, arabic: "وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ", romanUrdu: "Aur ganth lagaane waliyon ki phoonk ke shar se.", english: "And from the evil of the blowers in knots." },
            { verseNumber: 5, arabic: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ", romanUrdu: "Aur hasad karne wale ke shar se jab wo hasad kare.", english: "And from the evil of an envier when he envies." },
        ]
    },
    {
        id: 114,
        name: "An-Naas",
        arabicName: "النَّاس",
        englishName: "The Mankind",
        revelationType: "Makki",
        totalVerses: 6,
        paraNumber: 30,
        verses: [
            { verseNumber: 1, arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ", romanUrdu: "Keh dijiye: main logon ke Rabb ki panah chahta hoon.", english: "Say: I seek refuge in the Lord of mankind." },
            { verseNumber: 2, arabic: "مَلِكِ النَّاسِ", romanUrdu: "Jo logon ka Baadshah hai.", english: "The Sovereign of mankind." },
            { verseNumber: 3, arabic: "إِلَـٰهِ النَّاسِ", romanUrdu: "Jo logon ka Ma'bood hai.", english: "The God of mankind." },
            { verseNumber: 4, arabic: "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ", romanUrdu: "Chupke chupke waswasa daalne wale ke shar se.", english: "From the evil of the retreating whisperer." },
            { verseNumber: 5, arabic: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ", romanUrdu: "Jo logon ke dil mein waswasa daalta hai.", english: "Who whispers in the breasts of mankind." },
            { verseNumber: 6, arabic: "مِنَ الْجِنَّةِ وَالنَّاسِ", romanUrdu: "Chahay wo jinaat mein se ho ya insaanon mein se.", english: "From among the jinn and mankind." },
        ]
    },
    {
        id: 110,
        name: "An-Nasr",
        arabicName: "النَّصر",
        englishName: "The Victory",
        revelationType: "Madani",
        totalVerses: 3,
        paraNumber: 30,
        verses: [
            { verseNumber: 1, arabic: "إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ", romanUrdu: "Jab Allah ki madad aaye aur fatah ho jaaye.", english: "When the victory of Allah has come and the conquest." },
            { verseNumber: 2, arabic: "وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا", romanUrdu: "Aur tum dekho ke log Allah ke deen mein fouj dar fouj daakhil ho rahe hain.", english: "And you see the people entering into the religion of Allah in multitudes." },
            { verseNumber: 3, arabic: "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا", romanUrdu: "To apne Rabb ki hamd ke saath tasbeeh karo aur Us se maghfirat maango. Be-shak wo tauba qubool karne wala hai.", english: "Then exalt with praise of your Lord and ask His forgiveness. Indeed, He is ever accepting of repentance." },
        ]
    },
    {
        id: 111,
        name: "Al-Masad",
        arabicName: "المَسَد",
        englishName: "The Palm Fiber",
        revelationType: "Makki",
        totalVerses: 5,
        paraNumber: 30,
        verses: [
            { verseNumber: 1, arabic: "تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ", romanUrdu: "Abu Lahab ke dono haath toot gaye aur wo tabah ho gaya.", english: "May the hands of Abu Lahab be ruined, and ruined is he." },
            { verseNumber: 2, arabic: "مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ", romanUrdu: "Na uska maal uske kaam aaya aur na uski kamai.", english: "His wealth will not avail him or that which he gained." },
            { verseNumber: 3, arabic: "سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ", romanUrdu: "Anqareeb wo bhadakti hui aag mein daakhil hoga.", english: "He will burn in a Fire of blazing flame." },
            { verseNumber: 4, arabic: "وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ", romanUrdu: "Aur uski biwi bhi, jo lakdiyan dhone wali hai.", english: "And his wife, the carrier of firewood." },
            { verseNumber: 5, arabic: "فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ", romanUrdu: "Uski gardan mein khajoor ki chhaal ki rassi hogi.", english: "Around her neck is a rope of palm fiber." },
        ]
    },
    {
        id: 109,
        name: "Al-Kafirun",
        arabicName: "الكَافِرُون",
        englishName: "The Disbelievers",
        revelationType: "Makki",
        totalVerses: 6,
        paraNumber: 30,
        verses: [
            { verseNumber: 1, arabic: "قُلْ يَا أَيُّهَا الْكَافِرُونَ", romanUrdu: "Keh dijiye: Aye kaafiro!", english: "Say: O disbelievers." },
            { verseNumber: 2, arabic: "لَا أَعْبُدُ مَا تَعْبُدُونَ", romanUrdu: "Main us ki ibadat nahi karta jis ki tum ibadat karte ho.", english: "I do not worship what you worship." },
            { verseNumber: 3, arabic: "وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ", romanUrdu: "Aur na tum us ki ibadat karte ho jis ki main ibadat karta hoon.", english: "Nor are you worshippers of what I worship." },
            { verseNumber: 4, arabic: "وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ", romanUrdu: "Aur na main us ki ibadat karne wala hoon jis ki tum ibadat karte ho.", english: "Nor will I be a worshipper of what you worship." },
            { verseNumber: 5, arabic: "وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ", romanUrdu: "Aur na tum us ki ibadat karne wale ho jis ki main ibadat karta hoon.", english: "Nor will you be worshippers of what I worship." },
            { verseNumber: 6, arabic: "لَكُمْ دِينُكُمْ وَلِيَ دِينِ", romanUrdu: "Tumhara deen tumhare liye aur mera deen mere liye.", english: "For you is your religion, and for me is my religion." },
        ]
    },
    {
        id: 108,
        name: "Al-Kawthar",
        arabicName: "الكَوْثَر",
        englishName: "The Abundance",
        revelationType: "Makki",
        totalVerses: 3,
        paraNumber: 30,
        verses: [
            { verseNumber: 1, arabic: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ", romanUrdu: "Be-shak hum ne aapko Kausar ata ki.", english: "Indeed, We have granted you Al-Kawthar." },
            { verseNumber: 2, arabic: "فَصَلِّ لِرَبِّكَ وَانْحَرْ", romanUrdu: "Pas apne Rabb ke liye namaaz padhiye aur qurbaani dijiye.", english: "So pray to your Lord and sacrifice." },
            { verseNumber: 3, arabic: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ", romanUrdu: "Be-shak aapka dushman hi bay-nishaan hai.", english: "Indeed, your enemy is the one cut off." },
        ]
    },
    {
        id: 2,
        name: "Al-Baqarah (Ayat 1-5)",
        arabicName: "البَقَرَة",
        englishName: "The Cow (Verses 1-5)",
        revelationType: "Madani",
        totalVerses: 5,
        paraNumber: 1,
        verses: [
            { verseNumber: 1, arabic: "الم", romanUrdu: "Alif Laam Meem.", english: "Alif Lam Meem." },
            { verseNumber: 2, arabic: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ", romanUrdu: "Ye wo kitaab hai jismein koi shak nahi, parhezgaaron ke liye hidayat hai.", english: "This is the Book about which there is no doubt, a guidance for those conscious of Allah." },
            { verseNumber: 3, arabic: "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ", romanUrdu: "Jo ghayb par imaan laate hain, namaaz qaim karte hain, aur jo kuch hum ne unhe diya hai usmein se kharch karte hain.", english: "Who believe in the unseen, establish prayer, and spend out of what We have provided for them." },
            { verseNumber: 4, arabic: "وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ وَمَا أُنزِلَ مِن قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ", romanUrdu: "Aur jo imaan laate hain us par jo aap par naazil kiya gaya aur jo aap se pehle naazil kiya gaya, aur aakhirat par yaqeen rakhte hain.", english: "And who believe in what has been revealed to you and what was revealed before you, and of the Hereafter they are certain." },
            { verseNumber: 5, arabic: "أُولَـٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ ۖ وَأُولَـٰئِكَ هُمُ الْمُفْلِحُونَ", romanUrdu: "Yahi log apne Rabb ki taraf se hidayat par hain, aur yahi log kaamyaab hain.", english: "Those are upon guidance from their Lord, and it is those who are successful." },
        ]
    },
    {
        id: 103,
        name: "Al-Asr",
        arabicName: "العَصر",
        englishName: "The Time",
        revelationType: "Makki",
        totalVerses: 3,
        paraNumber: 30,
        verses: [
            { verseNumber: 1, arabic: "وَالْعَصْرِ", romanUrdu: "Zamane ki qasam.", english: "By time." },
            { verseNumber: 2, arabic: "إِنَّ الْإِنسَانَ لَفِي خُسْرٍ", romanUrdu: "Be-shak insaan nuqsaan mein hai.", english: "Indeed, mankind is in loss." },
            { verseNumber: 3, arabic: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ", romanUrdu: "Siwaaye un logon ke jo imaan laaye aur nek amal kiye, aur ek doosre ko haq ki aur sabar ki naseehat karte rahe.", english: "Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience." },
        ]
    },
];
