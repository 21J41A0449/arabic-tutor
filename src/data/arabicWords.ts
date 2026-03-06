export interface ArabicWord {
  id: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  category: "Noun" | "Verb" | "Adjective" | "Pronoun" | "Preposition" | "Greeting" | "Question" | "Family" | "Time" | "Place" | "Food" | "Nature";
  audioUrl?: string; // Optional for future expansion
}

export const arabicWords: ArabicWord[] = [
  // Pronouns
  { id: "w1", arabic: "أَنَا", transliteration: "Ana", meaning: "I (Main)", category: "Pronoun" },
  { id: "w2", arabic: "أَنْتَ", transliteration: "Anta", meaning: "You (Tum/Aap - Male)", category: "Pronoun" },
  { id: "w3", arabic: "أَنْتِ", transliteration: "Anti", meaning: "You (Tum/Aap - Female)", category: "Pronoun" },
  { id: "w4", arabic: "هُوَ", transliteration: "Huwa", meaning: "He (Wo - Male)", category: "Pronoun" },
  { id: "w5", arabic: "هِيَ", transliteration: "Hiya", meaning: "She (Wo - Female)", category: "Pronoun" },
  { id: "w6", arabic: "نَحْنُ", transliteration: "Nahnu", meaning: "We (Hum)", category: "Pronoun" },
  
  // Greetings / Essentials
  { id: "w7", arabic: "مَرْحَبًا", transliteration: "Marhaban", meaning: "Hello / Welcome", category: "Greeting" },
  { id: "w8", arabic: "شُكْرًا", transliteration: "Shukran", meaning: "Thank you (Shukriya)", category: "Greeting" },
  { id: "w9", arabic: "عَفْوًا", transliteration: "Afwan", meaning: "You're welcome / Excuse me", category: "Greeting" },
  { id: "w10", arabic: "نَعَم", transliteration: "Na'am", meaning: "Yes (Haan)", category: "Greeting" },
  { id: "w11", arabic: "لَا", transliteration: "Laa", meaning: "No (Nahi)", category: "Greeting" },
  { id: "w12", arabic: "السَّلَامُ عَلَيْكُمْ", transliteration: "As-salamu alaykum", meaning: "Peace be upon you", category: "Greeting" },

  // Question Words
  { id: "w13", arabic: "مَاذَا", transliteration: "Maadha / Ma", meaning: "What (Kya)", category: "Question" },
  { id: "w14", arabic: "مَنْ", transliteration: "Man", meaning: "Who (Kaun)", category: "Question" },
  { id: "w15", arabic: "أَيْنَ", transliteration: "Ayna", meaning: "Where (Kahan)", category: "Question" },
  { id: "w16", arabic: "مَتَى", transliteration: "Mataa", meaning: "When (Kab)", category: "Question" },
  { id: "w17", arabic: "لِمَاذَا", transliteration: "Limaadha", meaning: "Why (Kyun)", category: "Question" },
  { id: "w18", arabic: "كَيْفَ", transliteration: "Kayfa", meaning: "How (Kaise)", category: "Question" },

  // Common Verbs
  { id: "w19", arabic: "ذَهَبَ", transliteration: "Zahaba", meaning: "He went (Wo gaya)", category: "Verb" },
  { id: "w20", arabic: "جَاءَ", transliteration: "Jaa'a", meaning: "He came (Wo aaya)", category: "Verb" },
  { id: "w21", arabic: "أَكَلَ", transliteration: "Akala", meaning: "He ate (Usne khaya)", category: "Verb" },
  { id: "w22", arabic: "شَرِبَ", transliteration: "Shariba", meaning: "He drank (Usne piya)", category: "Verb" },
  { id: "w23", arabic: "قَرَأَ", transliteration: "Qara'a", meaning: "He read (Usne padha)", category: "Verb" },
  { id: "w24", arabic: "كَتَبَ", transliteration: "Kataba", meaning: "He wrote (Usne likha)", category: "Verb" },
  { id: "w25", arabic: "رَأَى", transliteration: "Ra'aa", meaning: "He saw (Usne dekha)", category: "Verb" },
  { id: "w26", arabic: "سَمِعَ", transliteration: "Sami'a", meaning: "He heard (Usne suna)", category: "Verb" },
  { id: "w27", arabic: "قَالَ", transliteration: "Qaala", meaning: "He said (Usne kaha)", category: "Verb" },
  { id: "w28", arabic: "يَفْعَلُ", transliteration: "Yaf'alu", meaning: "He does / is doing", category: "Verb" },

  // Prepositions
  { id: "w29", arabic: "فِي", transliteration: "Fee", meaning: "In / At (Mein)", category: "Preposition" },
  { id: "w30", arabic: "عَلَى", transliteration: "Alaa", meaning: "On (Par)", category: "Preposition" },
  { id: "w31", arabic: "مِنْ", transliteration: "Min", meaning: "From (Se)", category: "Preposition" },
  { id: "w32", arabic: "إِلَى", transliteration: "Ilaa", meaning: "To / Towards (Ki taraf)", category: "Preposition" },
  { id: "w33", arabic: "مَعَ", transliteration: "Ma'a", meaning: "With (Saath)", category: "Preposition" },
  { id: "w34", arabic: "بِـ", transliteration: "Bi-", meaning: "With / By / At", category: "Preposition" },
  { id: "w35", arabic: "لِـ", transliteration: "Li-", meaning: "For (Ke liye)", category: "Preposition" },

  // Common Nouns - Family
  { id: "w36", arabic: "أَب", transliteration: "Ab", meaning: "Father (Baap)", category: "Family" },
  { id: "w37", arabic: "أُمّ", transliteration: "Umm", meaning: "Mother (Maa)", category: "Family" },
  { id: "w38", arabic: "أَخ", transliteration: "Akh", meaning: "Brother (Bhai)", category: "Family" },
  { id: "w39", arabic: "أُخْت", transliteration: "Ukht", meaning: "Sister (Behan)", category: "Family" },
  { id: "w40", arabic: "وَلَد", transliteration: "Walad", meaning: "Boy / Son", category: "Family" },
  { id: "w41", arabic: "بِنْت", transliteration: "Bint", meaning: "Girl / Daughter", category: "Family" },
  { id: "w42", arabic: "رَجُل", transliteration: "Rajul", meaning: "Man (Aadmi)", category: "Family" },
  { id: "w43", arabic: "اِمْرَأَة", transliteration: "Imra'ah", meaning: "Woman (Aurat)", category: "Family" },

  // Common Nouns - Time
  { id: "w44", arabic: "يَوْم", transliteration: "Yawm", meaning: "Day (Din)", category: "Time" },
  { id: "w45", arabic: "لَيْل", transliteration: "Layl", meaning: "Night (Raat)", category: "Time" },
  { id: "w46", arabic: "صَبَاح", transliteration: "Sabaah", meaning: "Morning (Subah)", category: "Time" },
  { id: "w47", arabic: "مَسَاء", transliteration: "Masaa", meaning: "Evening (Shaam)", category: "Time" },
  { id: "w48", arabic: "الْيَوْم", transliteration: "Al-yawm", meaning: "Today (Aaj)", category: "Time" },
  { id: "w49", arabic: "غَدًا", transliteration: "Ghadan", meaning: "Tomorrow (Kal - aane wala)", category: "Time" },
  { id: "w50", arabic: "أَمْسِ", transliteration: "Amsi", meaning: "Yesterday (Kal - guzra hua)", category: "Time" },
  { id: "w51", arabic: "وَقْت", transliteration: "Waqt", meaning: "Time (Waqt)", category: "Time" },
  { id: "w52", arabic: "سَاعَة", transliteration: "Sa'ah", meaning: "Hour / Watch", category: "Time" },

  // Common Nouns - Place
  { id: "w53", arabic: "بَيْت", transliteration: "Bayt", meaning: "House (Ghar)", category: "Place" },
  { id: "w54", arabic: "مَسْجِد", transliteration: "Masjid", meaning: "Mosque", category: "Place" },
  { id: "w55", arabic: "مَدْرَسَة", transliteration: "Madrasah", meaning: "School", category: "Place" },
  { id: "w56", arabic: "سُوق", transliteration: "Suq", meaning: "Market (Bazaar)", category: "Place" },
  { id: "w57", arabic: "بَلَد", transliteration: "Balad", meaning: "Country / City", category: "Place" },
  { id: "w58", arabic: "مَكَان", transliteration: "Makaan", meaning: "Place (Jagah)", category: "Place" },
  
  // Common Nouns - Nature
  { id: "w59", arabic: "شَمْس", transliteration: "Shams", meaning: "Sun (Sooraj)", category: "Nature" },
  { id: "w60", arabic: "قَمَر", transliteration: "Qamar", meaning: "Moon (Chaand)", category: "Nature" },
  { id: "w61", arabic: "سَمَاء", transliteration: "Samaa'", meaning: "Sky (Aasmaan)", category: "Nature" },
  { id: "w62", arabic: "أَرْض", transliteration: "Ard", meaning: "Earth / Ground (Zameen)", category: "Nature" },
  { id: "w63", arabic: "مَاء", transliteration: "Maa'", meaning: "Water (Paani)", category: "Nature" },
  { id: "w64", arabic: "نَار", transliteration: "Naar", meaning: "Fire (Aag)", category: "Nature" },

  // Adjectives
  { id: "w65", arabic: "كَبِير", transliteration: "Kabeer", meaning: "Big / Great (Bada)", category: "Adjective" },
  { id: "w66", arabic: "صَغِير", transliteration: "Sagheer", meaning: "Small (Chhota)", category: "Adjective" },
  { id: "w67", arabic: "جَمِيل", transliteration: "Jameel", meaning: "Beautiful (Khoobsurat)", category: "Adjective" },
  { id: "w68", arabic: "جَدِيد", transliteration: "Jadeed", meaning: "New (Naya)", category: "Adjective" },
  { id: "w69", arabic: "قَدِيم", transliteration: "Qadeem", meaning: "Old (Purana)", category: "Adjective" },
  { id: "w70", arabic: "جَيِّد", transliteration: "Jayyid", meaning: "Good (Achha)", category: "Adjective" },
  { id: "w71", arabic: "سَيِّء", transliteration: "Sayyi'", meaning: "Bad (Bura)", category: "Adjective" },
  { id: "w72", arabic: "قَرِيب", transliteration: "Qareeb", meaning: "Near (Kareeb)", category: "Adjective" },
  { id: "w73", arabic: "بَعِيد", transliteration: "Ba'eed", meaning: "Far (Door)", category: "Adjective" },
  { id: "w74", arabic: "طَوِيل", transliteration: "Taweel", meaning: "Long / Tall (Lamba)", category: "Adjective" },

  // Food
  { id: "w75", arabic: "طَعَام", transliteration: "Ta'aam", meaning: "Food (Khana)", category: "Food" },
  { id: "w76", arabic: "خُبْز", transliteration: "Khubz", meaning: "Bread (Roti)", category: "Food" },
  { id: "w77", arabic: "لَحْم", transliteration: "Lahm", meaning: "Meat (Gosht)", category: "Food" },
  { id: "w78", arabic: "حَلِيب", transliteration: "Haleeb", meaning: "Milk (Doodh)", category: "Food" },
  { id: "w79", arabic: "مَاء", transliteration: "Maa'", meaning: "Water (Paani)", category: "Food" },
];
