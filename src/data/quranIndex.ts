export interface SurahInfo {
    id: number;
    name: string;
    arabicName: string;
    englishName: string;
    totalVerses: number;
    revelationType: "Makki" | "Madani";
    versesInPara?: string; // e.g. "1-141" if only partial
}

export interface ParaInfo {
    paraNumber: number;
    arabicName: string;
    surahs: SurahInfo[];
}

export const quranParas: ParaInfo[] = [
    {
        paraNumber: 1,
        arabicName: "الم",
        surahs: [
            { id: 1, name: "Al-Fatiha", arabicName: "الفَاتِحَة", englishName: "The Opening", totalVerses: 7, revelationType: "Makki" },
            { id: 2, name: "Al-Baqarah", arabicName: "البَقَرَة", englishName: "The Cow", totalVerses: 286, revelationType: "Madani", versesInPara: "1-141" },
        ]
    },
    {
        paraNumber: 2,
        arabicName: "سَيَقُولُ",
        surahs: [
            { id: 2, name: "Al-Baqarah", arabicName: "البَقَرَة", englishName: "The Cow", totalVerses: 286, revelationType: "Madani", versesInPara: "142-252" },
        ]
    },
    {
        paraNumber: 3,
        arabicName: "تِلْكَ الرُّسُلُ",
        surahs: [
            { id: 2, name: "Al-Baqarah", arabicName: "البَقَرَة", englishName: "The Cow", totalVerses: 286, revelationType: "Madani", versesInPara: "253-286" },
            { id: 3, name: "Aal-E-Imran", arabicName: "آل عِمْرَان", englishName: "The Family of Imran", totalVerses: 200, revelationType: "Madani", versesInPara: "1-91" },
        ]
    },
    {
        paraNumber: 4,
        arabicName: "لَنْ تَنَالُوا",
        surahs: [
            { id: 3, name: "Aal-E-Imran", arabicName: "آل عِمْرَان", englishName: "The Family of Imran", totalVerses: 200, revelationType: "Madani", versesInPara: "92-200" },
            { id: 4, name: "An-Nisa", arabicName: "النِّسَاء", englishName: "The Women", totalVerses: 176, revelationType: "Madani", versesInPara: "1-23" },
        ]
    },
    {
        paraNumber: 5,
        arabicName: "وَالْمُحْصَنَاتُ",
        surahs: [
            { id: 4, name: "An-Nisa", arabicName: "النِّسَاء", englishName: "The Women", totalVerses: 176, revelationType: "Madani", versesInPara: "24-147" },
        ]
    },
    {
        paraNumber: 6,
        arabicName: "لَا يُحِبُّ اللَّهُ",
        surahs: [
            { id: 4, name: "An-Nisa", arabicName: "النِّسَاء", englishName: "The Women", totalVerses: 176, revelationType: "Madani", versesInPara: "148-176" },
            { id: 5, name: "Al-Ma'idah", arabicName: "المَائِدَة", englishName: "The Table Spread", totalVerses: 120, revelationType: "Madani", versesInPara: "1-81" },
        ]
    },
    {
        paraNumber: 7,
        arabicName: "وَإِذَا سَمِعُوا",
        surahs: [
            { id: 5, name: "Al-Ma'idah", arabicName: "المَائِدَة", englishName: "The Table Spread", totalVerses: 120, revelationType: "Madani", versesInPara: "82-120" },
            { id: 6, name: "Al-An'am", arabicName: "الأَنْعَام", englishName: "The Cattle", totalVerses: 165, revelationType: "Makki", versesInPara: "1-110" },
        ]
    },
    {
        paraNumber: 8,
        arabicName: "وَلَوْ أَنَّنَا",
        surahs: [
            { id: 6, name: "Al-An'am", arabicName: "الأَنْعَام", englishName: "The Cattle", totalVerses: 165, revelationType: "Makki", versesInPara: "111-165" },
            { id: 7, name: "Al-A'raf", arabicName: "الأَعْرَاف", englishName: "The Heights", totalVerses: 206, revelationType: "Makki", versesInPara: "1-87" },
        ]
    },
    {
        paraNumber: 9,
        arabicName: "قَالَ الْمَلَأُ",
        surahs: [
            { id: 7, name: "Al-A'raf", arabicName: "الأَعْرَاف", englishName: "The Heights", totalVerses: 206, revelationType: "Makki", versesInPara: "88-206" },
            { id: 8, name: "Al-Anfal", arabicName: "الأَنْفَال", englishName: "The Spoils of War", totalVerses: 75, revelationType: "Madani", versesInPara: "1-40" },
        ]
    },
    {
        paraNumber: 10,
        arabicName: "وَاعْلَمُوا",
        surahs: [
            { id: 8, name: "Al-Anfal", arabicName: "الأَنْفَال", englishName: "The Spoils of War", totalVerses: 75, revelationType: "Madani", versesInPara: "41-75" },
            { id: 9, name: "At-Tawbah", arabicName: "التَّوْبَة", englishName: "The Repentance", totalVerses: 129, revelationType: "Madani", versesInPara: "1-92" },
        ]
    },
    {
        paraNumber: 11,
        arabicName: "يَعْتَذِرُونَ",
        surahs: [
            { id: 9, name: "At-Tawbah", arabicName: "التَّوْبَة", englishName: "The Repentance", totalVerses: 129, revelationType: "Madani", versesInPara: "93-129" },
            { id: 10, name: "Yunus", arabicName: "يُونُس", englishName: "Jonah", totalVerses: 109, revelationType: "Makki" },
            { id: 11, name: "Hud", arabicName: "هُود", englishName: "Hud", totalVerses: 123, revelationType: "Makki", versesInPara: "1-5" },
        ]
    },
    {
        paraNumber: 12,
        arabicName: "وَمَا مِنْ دَابَّةٍ",
        surahs: [
            { id: 11, name: "Hud", arabicName: "هُود", englishName: "Hud", totalVerses: 123, revelationType: "Makki", versesInPara: "6-123" },
            { id: 12, name: "Yusuf", arabicName: "يُوسُف", englishName: "Joseph", totalVerses: 111, revelationType: "Makki", versesInPara: "1-52" },
        ]
    },
    {
        paraNumber: 13,
        arabicName: "وَمَا أُبَرِّئُ",
        surahs: [
            { id: 12, name: "Yusuf", arabicName: "يُوسُف", englishName: "Joseph", totalVerses: 111, revelationType: "Makki", versesInPara: "53-111" },
            { id: 13, name: "Ar-Ra'd", arabicName: "الرَّعْد", englishName: "The Thunder", totalVerses: 43, revelationType: "Madani" },
            { id: 14, name: "Ibrahim", arabicName: "إبرَاهِيم", englishName: "Abraham", totalVerses: 52, revelationType: "Makki" },
            { id: 15, name: "Al-Hijr", arabicName: "الحِجْر", englishName: "The Rocky Tract", totalVerses: 99, revelationType: "Makki", versesInPara: "1-1" },
        ]
    },
    {
        paraNumber: 14,
        arabicName: "رُبَمَا",
        surahs: [
            { id: 15, name: "Al-Hijr", arabicName: "الحِجْر", englishName: "The Rocky Tract", totalVerses: 99, revelationType: "Makki", versesInPara: "2-99" },
            { id: 16, name: "An-Nahl", arabicName: "النَّحْل", englishName: "The Bee", totalVerses: 128, revelationType: "Makki" },
        ]
    },
    {
        paraNumber: 15,
        arabicName: "سُبْحَانَ الَّذِي",
        surahs: [
            { id: 17, name: "Al-Isra", arabicName: "الإِسْرَاء", englishName: "The Night Journey", totalVerses: 111, revelationType: "Makki" },
            { id: 18, name: "Al-Kahf", arabicName: "الكَهْف", englishName: "The Cave", totalVerses: 110, revelationType: "Makki", versesInPara: "1-74" },
        ]
    },
    {
        paraNumber: 16,
        arabicName: "قَالَ أَلَمْ",
        surahs: [
            { id: 18, name: "Al-Kahf", arabicName: "الكَهْف", englishName: "The Cave", totalVerses: 110, revelationType: "Makki", versesInPara: "75-110" },
            { id: 19, name: "Maryam", arabicName: "مَرْيَم", englishName: "Mary", totalVerses: 98, revelationType: "Makki" },
            { id: 20, name: "Ta-Ha", arabicName: "طه", englishName: "Ta-Ha", totalVerses: 135, revelationType: "Makki", versesInPara: "1-135" },
        ]
    },
    {
        paraNumber: 17,
        arabicName: "اقْتَرَبَ",
        surahs: [
            { id: 21, name: "Al-Anbiya", arabicName: "الأَنْبِيَاء", englishName: "The Prophets", totalVerses: 112, revelationType: "Makki" },
            { id: 22, name: "Al-Hajj", arabicName: "الحَجّ", englishName: "The Pilgrimage", totalVerses: 78, revelationType: "Madani" },
        ]
    },
    {
        paraNumber: 18,
        arabicName: "قَدْ أَفْلَحَ",
        surahs: [
            { id: 23, name: "Al-Mu'minun", arabicName: "المُؤْمِنُون", englishName: "The Believers", totalVerses: 118, revelationType: "Makki" },
            { id: 24, name: "An-Nur", arabicName: "النُّور", englishName: "The Light", totalVerses: 64, revelationType: "Madani" },
            { id: 25, name: "Al-Furqan", arabicName: "الفُرْقَان", englishName: "The Criterion", totalVerses: 77, revelationType: "Makki", versesInPara: "1-20" },
        ]
    },
    {
        paraNumber: 19,
        arabicName: "وَقَالَ الَّذِينَ",
        surahs: [
            { id: 25, name: "Al-Furqan", arabicName: "الفُرْقَان", englishName: "The Criterion", totalVerses: 77, revelationType: "Makki", versesInPara: "21-77" },
            { id: 26, name: "Ash-Shu'ara", arabicName: "الشُّعَرَاء", englishName: "The Poets", totalVerses: 227, revelationType: "Makki" },
            { id: 27, name: "An-Naml", arabicName: "النَّمْل", englishName: "The Ant", totalVerses: 93, revelationType: "Makki", versesInPara: "1-55" },
        ]
    },
    {
        paraNumber: 20,
        arabicName: "أَمَّنْ خَلَقَ",
        surahs: [
            { id: 27, name: "An-Naml", arabicName: "النَّمْل", englishName: "The Ant", totalVerses: 93, revelationType: "Makki", versesInPara: "56-93" },
            { id: 28, name: "Al-Qasas", arabicName: "القَصَص", englishName: "The Stories", totalVerses: 88, revelationType: "Makki" },
            { id: 29, name: "Al-Ankabut", arabicName: "العَنْكَبُوت", englishName: "The Spider", totalVerses: 69, revelationType: "Makki", versesInPara: "1-45" },
        ]
    },
    {
        paraNumber: 21,
        arabicName: "اتْلُ مَا أُوحِيَ",
        surahs: [
            { id: 29, name: "Al-Ankabut", arabicName: "العَنْكَبُوت", englishName: "The Spider", totalVerses: 69, revelationType: "Makki", versesInPara: "46-69" },
            { id: 30, name: "Ar-Rum", arabicName: "الرُّوم", englishName: "The Romans", totalVerses: 60, revelationType: "Makki" },
            { id: 31, name: "Luqman", arabicName: "لُقْمَان", englishName: "Luqman", totalVerses: 34, revelationType: "Makki" },
            { id: 32, name: "As-Sajdah", arabicName: "السَّجْدَة", englishName: "The Prostration", totalVerses: 30, revelationType: "Makki" },
            { id: 33, name: "Al-Ahzab", arabicName: "الأَحْزَاب", englishName: "The Combined Forces", totalVerses: 73, revelationType: "Madani", versesInPara: "1-30" },
        ]
    },
    {
        paraNumber: 22,
        arabicName: "وَمَنْ يَقْنُتْ",
        surahs: [
            { id: 33, name: "Al-Ahzab", arabicName: "الأَحْزَاب", englishName: "The Combined Forces", totalVerses: 73, revelationType: "Madani", versesInPara: "31-73" },
            { id: 34, name: "Saba", arabicName: "سَبَأ", englishName: "Sheba", totalVerses: 54, revelationType: "Makki" },
            { id: 35, name: "Fatir", arabicName: "فَاطِر", englishName: "The Originator", totalVerses: 45, revelationType: "Makki" },
            { id: 36, name: "Ya-Sin", arabicName: "يس", englishName: "Ya-Sin", totalVerses: 83, revelationType: "Makki", versesInPara: "1-27" },
        ]
    },
    {
        paraNumber: 23,
        arabicName: "وَمَا لِيَ",
        surahs: [
            { id: 36, name: "Ya-Sin", arabicName: "يس", englishName: "Ya-Sin", totalVerses: 83, revelationType: "Makki", versesInPara: "28-83" },
            { id: 37, name: "As-Saffat", arabicName: "الصَّافَّات", englishName: "Those Ranged in Ranks", totalVerses: 182, revelationType: "Makki" },
            { id: 38, name: "Sad", arabicName: "ص", englishName: "The Letter Sad", totalVerses: 88, revelationType: "Makki" },
            { id: 39, name: "Az-Zumar", arabicName: "الزُّمَر", englishName: "The Groups", totalVerses: 75, revelationType: "Makki", versesInPara: "1-31" },
        ]
    },
    {
        paraNumber: 24,
        arabicName: "فَمَنْ أَظْلَمُ",
        surahs: [
            { id: 39, name: "Az-Zumar", arabicName: "الزُّمَر", englishName: "The Groups", totalVerses: 75, revelationType: "Makki", versesInPara: "32-75" },
            { id: 40, name: "Ghafir", arabicName: "غَافِر", englishName: "The Forgiver", totalVerses: 85, revelationType: "Makki" },
            { id: 41, name: "Fussilat", arabicName: "فُصِّلَت", englishName: "Explained in Detail", totalVerses: 54, revelationType: "Makki", versesInPara: "1-46" },
        ]
    },
    {
        paraNumber: 25,
        arabicName: "إِلَيْهِ يُرَدُّ",
        surahs: [
            { id: 41, name: "Fussilat", arabicName: "فُصِّلَت", englishName: "Explained in Detail", totalVerses: 54, revelationType: "Makki", versesInPara: "47-54" },
            { id: 42, name: "Ash-Shura", arabicName: "الشُّورَى", englishName: "The Consultation", totalVerses: 53, revelationType: "Makki" },
            { id: 43, name: "Az-Zukhruf", arabicName: "الزُّخْرُف", englishName: "The Gold Adornments", totalVerses: 89, revelationType: "Makki" },
            { id: 44, name: "Ad-Dukhan", arabicName: "الدُّخَان", englishName: "The Smoke", totalVerses: 59, revelationType: "Makki" },
            { id: 45, name: "Al-Jathiyah", arabicName: "الجَاثِيَة", englishName: "The Crouching", totalVerses: 37, revelationType: "Makki" },
        ]
    },
    {
        paraNumber: 26,
        arabicName: "حم",
        surahs: [
            { id: 46, name: "Al-Ahqaf", arabicName: "الأَحْقَاف", englishName: "The Wind-curved Sandhills", totalVerses: 35, revelationType: "Makki" },
            { id: 47, name: "Muhammad", arabicName: "مُحَمَّد", englishName: "Muhammad", totalVerses: 38, revelationType: "Madani" },
            { id: 48, name: "Al-Fath", arabicName: "الفَتْح", englishName: "The Victory", totalVerses: 29, revelationType: "Madani" },
            { id: 49, name: "Al-Hujurat", arabicName: "الحُجُرَات", englishName: "The Rooms", totalVerses: 18, revelationType: "Madani" },
            { id: 50, name: "Qaf", arabicName: "ق", englishName: "The Letter Qaf", totalVerses: 45, revelationType: "Makki" },
            { id: 51, name: "Adh-Dhariyat", arabicName: "الذَّارِيَات", englishName: "The Winnowing Winds", totalVerses: 60, revelationType: "Makki", versesInPara: "1-30" },
        ]
    },
    {
        paraNumber: 27,
        arabicName: "قَالَ فَمَا خَطْبُكُمْ",
        surahs: [
            { id: 51, name: "Adh-Dhariyat", arabicName: "الذَّارِيَات", englishName: "The Winnowing Winds", totalVerses: 60, revelationType: "Makki", versesInPara: "31-60" },
            { id: 52, name: "At-Tur", arabicName: "الطُّور", englishName: "The Mount", totalVerses: 49, revelationType: "Makki" },
            { id: 53, name: "An-Najm", arabicName: "النَّجْم", englishName: "The Star", totalVerses: 62, revelationType: "Makki" },
            { id: 54, name: "Al-Qamar", arabicName: "القَمَر", englishName: "The Moon", totalVerses: 55, revelationType: "Makki" },
            { id: 55, name: "Ar-Rahman", arabicName: "الرَّحْمَن", englishName: "The Most Gracious", totalVerses: 78, revelationType: "Madani" },
            { id: 56, name: "Al-Waqi'ah", arabicName: "الوَاقِعَة", englishName: "The Inevitable", totalVerses: 96, revelationType: "Makki" },
            { id: 57, name: "Al-Hadid", arabicName: "الحَدِيد", englishName: "The Iron", totalVerses: 29, revelationType: "Madani" },
        ]
    },
    {
        paraNumber: 28,
        arabicName: "قَدْ سَمِعَ اللَّهُ",
        surahs: [
            { id: 58, name: "Al-Mujadila", arabicName: "المُجَادِلَة", englishName: "The Pleading Woman", totalVerses: 22, revelationType: "Madani" },
            { id: 59, name: "Al-Hashr", arabicName: "الحَشْر", englishName: "The Exile", totalVerses: 24, revelationType: "Madani" },
            { id: 60, name: "Al-Mumtahanah", arabicName: "المُمْتَحَنَة", englishName: "She that is Examined", totalVerses: 13, revelationType: "Madani" },
            { id: 61, name: "As-Saff", arabicName: "الصَّفّ", englishName: "The Ranks", totalVerses: 14, revelationType: "Madani" },
            { id: 62, name: "Al-Jumu'ah", arabicName: "الجُمُعَة", englishName: "Friday", totalVerses: 11, revelationType: "Madani" },
            { id: 63, name: "Al-Munafiqun", arabicName: "المُنَافِقُون", englishName: "The Hypocrites", totalVerses: 11, revelationType: "Madani" },
            { id: 64, name: "At-Taghabun", arabicName: "التَّغَابُن", englishName: "The Mutual Disillusion", totalVerses: 18, revelationType: "Madani" },
            { id: 65, name: "At-Talaq", arabicName: "الطَّلَاق", englishName: "The Divorce", totalVerses: 12, revelationType: "Madani" },
            { id: 66, name: "At-Tahrim", arabicName: "التَّحْرِيم", englishName: "The Prohibition", totalVerses: 12, revelationType: "Madani" },
        ]
    },
    {
        paraNumber: 29,
        arabicName: "تَبَارَكَ الَّذِي",
        surahs: [
            { id: 67, name: "Al-Mulk", arabicName: "المُلْك", englishName: "The Sovereignty", totalVerses: 30, revelationType: "Makki" },
            { id: 68, name: "Al-Qalam", arabicName: "القَلَم", englishName: "The Pen", totalVerses: 52, revelationType: "Makki" },
            { id: 69, name: "Al-Haqqah", arabicName: "الحَاقَّة", englishName: "The Reality", totalVerses: 52, revelationType: "Makki" },
            { id: 70, name: "Al-Ma'arij", arabicName: "المَعَارِج", englishName: "The Ascending Stairways", totalVerses: 44, revelationType: "Makki" },
            { id: 71, name: "Nuh", arabicName: "نُوح", englishName: "Noah", totalVerses: 28, revelationType: "Makki" },
            { id: 72, name: "Al-Jinn", arabicName: "الجِنّ", englishName: "The Jinn", totalVerses: 28, revelationType: "Makki" },
            { id: 73, name: "Al-Muzzammil", arabicName: "المُزَّمِّل", englishName: "The Enshrouded One", totalVerses: 20, revelationType: "Makki" },
            { id: 74, name: "Al-Muddaththir", arabicName: "المُدَّثِّر", englishName: "The Cloaked One", totalVerses: 56, revelationType: "Makki" },
            { id: 75, name: "Al-Qiyamah", arabicName: "القِيَامَة", englishName: "The Resurrection", totalVerses: 40, revelationType: "Makki" },
            { id: 76, name: "Al-Insan", arabicName: "الإنْسَان", englishName: "The Man", totalVerses: 31, revelationType: "Madani" },
            { id: 77, name: "Al-Mursalat", arabicName: "المُرْسَلَات", englishName: "The Emissaries", totalVerses: 50, revelationType: "Makki" },
        ]
    },
    {
        paraNumber: 30,
        arabicName: "عَمَّ يَتَسَاءَلُونَ",
        surahs: [
            { id: 78, name: "An-Naba", arabicName: "النَّبَأ", englishName: "The Tidings", totalVerses: 40, revelationType: "Makki" },
            { id: 79, name: "An-Nazi'at", arabicName: "النَّازِعَات", englishName: "Those Who Drag Forth", totalVerses: 46, revelationType: "Makki" },
            { id: 80, name: "Abasa", arabicName: "عَبَسَ", englishName: "He Frowned", totalVerses: 42, revelationType: "Makki" },
            { id: 81, name: "At-Takwir", arabicName: "التَّكْوِير", englishName: "The Overthrowing", totalVerses: 29, revelationType: "Makki" },
            { id: 82, name: "Al-Infitar", arabicName: "الانْفِطَار", englishName: "The Cleaving", totalVerses: 19, revelationType: "Makki" },
            { id: 83, name: "Al-Mutaffifin", arabicName: "المُطَفِّفِين", englishName: "The Defrauding", totalVerses: 36, revelationType: "Makki" },
            { id: 84, name: "Al-Inshiqaq", arabicName: "الانْشِقَاق", englishName: "The Splitting Open", totalVerses: 25, revelationType: "Makki" },
            { id: 85, name: "Al-Buruj", arabicName: "البُرُوج", englishName: "The Mansions of the Stars", totalVerses: 22, revelationType: "Makki" },
            { id: 86, name: "At-Tariq", arabicName: "الطَّارِق", englishName: "The Morning Star", totalVerses: 17, revelationType: "Makki" },
            { id: 87, name: "Al-A'la", arabicName: "الأَعْلَى", englishName: "The Most High", totalVerses: 19, revelationType: "Makki" },
            { id: 88, name: "Al-Ghashiyah", arabicName: "الغَاشِيَة", englishName: "The Overwhelming", totalVerses: 26, revelationType: "Makki" },
            { id: 89, name: "Al-Fajr", arabicName: "الفَجْر", englishName: "The Dawn", totalVerses: 30, revelationType: "Makki" },
            { id: 90, name: "Al-Balad", arabicName: "البَلَد", englishName: "The City", totalVerses: 20, revelationType: "Makki" },
            { id: 91, name: "Ash-Shams", arabicName: "الشَّمْس", englishName: "The Sun", totalVerses: 15, revelationType: "Makki" },
            { id: 92, name: "Al-Layl", arabicName: "اللَّيْل", englishName: "The Night", totalVerses: 21, revelationType: "Makki" },
            { id: 93, name: "Ad-Duha", arabicName: "الضُّحَى", englishName: "The Morning Hours", totalVerses: 11, revelationType: "Makki" },
            { id: 94, name: "Ash-Sharh", arabicName: "الشَّرْح", englishName: "The Relief", totalVerses: 8, revelationType: "Makki" },
            { id: 95, name: "At-Tin", arabicName: "التِّين", englishName: "The Fig", totalVerses: 8, revelationType: "Makki" },
            { id: 96, name: "Al-Alaq", arabicName: "العَلَق", englishName: "The Clot", totalVerses: 19, revelationType: "Makki" },
            { id: 97, name: "Al-Qadr", arabicName: "القَدْر", englishName: "The Power", totalVerses: 5, revelationType: "Makki" },
            { id: 98, name: "Al-Bayyinah", arabicName: "البَيِّنَة", englishName: "The Clear Proof", totalVerses: 8, revelationType: "Madani" },
            { id: 99, name: "Az-Zalzalah", arabicName: "الزَّلْزَلَة", englishName: "The Earthquake", totalVerses: 8, revelationType: "Madani" },
            { id: 100, name: "Al-Adiyat", arabicName: "العَادِيَات", englishName: "The Chargers", totalVerses: 11, revelationType: "Makki" },
            { id: 101, name: "Al-Qari'ah", arabicName: "القَارِعَة", englishName: "The Calamity", totalVerses: 11, revelationType: "Makki" },
            { id: 102, name: "At-Takathur", arabicName: "التَّكَاثُر", englishName: "The Rivalry", totalVerses: 8, revelationType: "Makki" },
            { id: 103, name: "Al-Asr", arabicName: "العَصْر", englishName: "The Declining Day", totalVerses: 3, revelationType: "Makki" },
            { id: 104, name: "Al-Humazah", arabicName: "الهُمَزَة", englishName: "The Traducer", totalVerses: 9, revelationType: "Makki" },
            { id: 105, name: "Al-Fil", arabicName: "الفِيل", englishName: "The Elephant", totalVerses: 5, revelationType: "Makki" },
            { id: 106, name: "Quraysh", arabicName: "قُرَيْش", englishName: "Quraysh", totalVerses: 4, revelationType: "Makki" },
            { id: 107, name: "Al-Ma'un", arabicName: "المَاعُون", englishName: "The Small Kindnesses", totalVerses: 7, revelationType: "Makki" },
            { id: 108, name: "Al-Kawthar", arabicName: "الكَوْثَر", englishName: "The Abundance", totalVerses: 3, revelationType: "Makki" },
            { id: 109, name: "Al-Kafirun", arabicName: "الكَافِرُون", englishName: "The Disbelievers", totalVerses: 6, revelationType: "Makki" },
            { id: 110, name: "An-Nasr", arabicName: "النَّصر", englishName: "The Divine Support", totalVerses: 3, revelationType: "Madani" },
            { id: 111, name: "Al-Masad", arabicName: "المَسَد", englishName: "The Palm Fiber", totalVerses: 5, revelationType: "Makki" },
            { id: 112, name: "Al-Ikhlas", arabicName: "الإخْلَاص", englishName: "The Sincerity", totalVerses: 4, revelationType: "Makki" },
            { id: 113, name: "Al-Falaq", arabicName: "الفَلَق", englishName: "The Daybreak", totalVerses: 5, revelationType: "Makki" },
            { id: 114, name: "An-Naas", arabicName: "النَّاس", englishName: "The Mankind", totalVerses: 6, revelationType: "Makki" },
        ]
    },
];
