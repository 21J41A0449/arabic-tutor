import Header from "@/components/Header";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { AIExampleGenerator } from "@/components/AIExampleGenerator";
import { arabicStories, ArabicStory } from "@/data/arabicStories";
import { BookText, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { useState } from "react";

const StoryCard = ({ story }: { story: ArabicStory }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showVocab, setShowVocab] = useState(false);

  const levelColor = story.level === "Beginner" 
    ? "bg-emerald-100 text-emerald-700" 
    : story.level === "Intermediate" 
    ? "bg-amber-100 text-amber-700" 
    : "bg-rose-100 text-rose-700";

  return (
    <div className="rounded-2xl border bg-card shadow-sm overflow-hidden transition-all hover:shadow-md">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/30 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <BookText className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-base font-bold text-foreground">{story.title}</h4>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${levelColor}`}>
                {story.level}
              </span>
            </div>
            <p className="arabic-text text-lg text-primary mt-0.5">{story.titleArabic}</p>
          </div>
        </div>
        {isOpen ? <ChevronUp className="w-5 h-5 text-muted-foreground shrink-0" /> : <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />}
      </button>

      {isOpen && (
        <div className="border-t">
          <div className="p-5 space-y-5">
            {story.paragraphs.map((p, i) => (
              <div key={i} className="p-4 rounded-xl bg-muted/30 border space-y-2">
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-xs font-bold text-primary mt-1">
                    {i + 1}
                  </span>
                  <div className="flex-1 space-y-2">
                    <p className="arabic-text text-xl md:text-2xl text-primary leading-loose" dir="rtl">
                      {p.arabic}
                    </p>
                    <p className="text-sm text-muted-foreground italic">
                      {p.transliteration}
                    </p>
                    <p className="text-sm text-foreground font-medium">
                      {p.english}
                    </p>

                    {p.words && p.words.length > 0 && (
                      <div className="pt-2 border-t border-dashed border-primary/15 mt-2">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Word-by-Word:</p>
                        <div className="flex flex-wrap gap-2" dir="rtl">
                          {p.words.map((w, wi) => (
                            <div key={wi} className="flex flex-col items-center px-2.5 py-1.5 rounded-lg bg-primary/5 border border-primary/10 min-w-[56px]">
                              <span className="arabic-text text-base text-primary font-semibold">{w.arabic}</span>
                              <span className="text-[10px] text-muted-foreground mt-0.5 text-center leading-tight" dir="ltr">{w.meaning}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t">
            <button
              onClick={() => setShowVocab(!showVocab)}
              className="w-full flex items-center justify-between p-4 hover:bg-muted/20 transition-colors"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Sparkles className="w-4 h-4" />
                Key Vocabulary ({story.vocabulary.length} words)
              </div>
              {showVocab ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
            </button>

            {showVocab && (
              <div className="px-5 pb-5">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {story.vocabulary.map((v, i) => (
                    <div key={i} className="p-3 rounded-xl bg-primary/5 border border-primary/10 text-center space-y-1">
                      <p className="arabic-text text-xl text-primary">{v.arabic}</p>
                      <p className="text-xs text-muted-foreground italic">{v.transliteration}</p>
                      <p className="text-xs font-semibold text-foreground">{v.meaning}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ─── Lesson content data ───────────────────────────────────────
interface LessonSection {
    title: string;
    content: string;
    items?: { arabic: string; transliteration: string; meaning: string; note?: string }[];
}

interface LessonContent {
    id: number;
    title: string;
    subtitle: string;
    icon: string;
    level: string;
    sections: LessonSection[];
    nextLesson?: { id: number; title: string };
    prevLesson?: { id: number; title: string };
}

const lessonContents: LessonContent[] = [
    {
        id: 1,
        title: "Arabic Alphabet",
        subtitle: "Learn the 28 Arabic letters — their sounds, shapes, and how to write them.",
        icon: "✍️",
        level: "Beginner",
        nextLesson: { id: 2, title: "Harakat (Vowels)" },
        sections: [
            {
                title: "Introduction",
                content: "Arabic is written from right to left. There are 28 letters, and most of them change shape depending on whether they appear at the beginning, middle, or end of a word."
            },
            {
                title: "The First 7 Letters",
                content: "Let's start with the first seven letters. Pay attention to their sound and shape.",
                items: [
                    { arabic: "ا", transliteration: "Alif", meaning: "A sound", note: "Alif is a tall vertical line. It can carry a vowel sound." },
                    { arabic: "ب", transliteration: "Ba", meaning: "B sound", note: "Ba has one dot below." },
                    { arabic: "ت", transliteration: "Ta", meaning: "T sound", note: "Ta has two dots above." },
                    { arabic: "ث", transliteration: "Tha", meaning: "Th (soft) sound", note: "Tha has three dots above." },
                    { arabic: "ج", transliteration: "Jim", meaning: "J sound", note: "Jim has one dot below in the middle." },
                    { arabic: "ح", transliteration: "Ha", meaning: "H (deep throat) sound", note: "Ha has no dots." },
                    { arabic: "خ", transliteration: "Kha", meaning: "Kh sound", note: "Kha has one dot above." },
                ]
            },
            {
                title: "Letters 8–14",
                content: "Continue with the next set of letters.",
                items: [
                    { arabic: "د", transliteration: "Dal", meaning: "D sound" },
                    { arabic: "ذ", transliteration: "Dhal", meaning: "Dh / Z (soft) sound" },
                    { arabic: "ر", transliteration: "Ra", meaning: "R sound" },
                    { arabic: "ز", transliteration: "Zay", meaning: "Z sound" },
                    { arabic: "س", transliteration: "Sin", meaning: "S sound" },
                    { arabic: "ش", transliteration: "Shin", meaning: "Sh sound" },
                    { arabic: "ص", transliteration: "Sad", meaning: "S (heavy) sound" },
                ]
            },
            {
                title: "Letters 15–21",
                content: "These letters include some unique Arabic sounds not found in English.",
                items: [
                    { arabic: "ض", transliteration: "Dad", meaning: "D (heavy) sound" },
                    { arabic: "ط", transliteration: "Taa", meaning: "T (heavy) sound" },
                    { arabic: "ظ", transliteration: "Dhaa", meaning: "Z (heavy) sound" },
                    { arabic: "ع", transliteration: "Ain", meaning: "A deep throat sound unique to Arabic" },
                    { arabic: "غ", transliteration: "Ghain", meaning: "Gh sound" },
                    { arabic: "ف", transliteration: "Fa", meaning: "F sound" },
                    { arabic: "ق", transliteration: "Qaf", meaning: "Q (deep) sound" },
                ]
            },
            {
                title: "Letters 22–28",
                content: "The final set of Arabic letters.",
                items: [
                    { arabic: "ك", transliteration: "Kaf", meaning: "K sound" },
                    { arabic: "ل", transliteration: "Lam", meaning: "L sound" },
                    { arabic: "م", transliteration: "Mim", meaning: "M sound" },
                    { arabic: "ن", transliteration: "Nun", meaning: "N sound" },
                    { arabic: "ه", transliteration: "Ha", meaning: "H (light) sound" },
                    { arabic: "و", transliteration: "Waw", meaning: "W / long U sound" },
                    { arabic: "ي", transliteration: "Ya", meaning: "Y / long I sound" },
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Harakat (Vowels)",
        subtitle: "Arabic vowel marks (Fatha, Kasra, Damma) that give letters their pronunciation.",
        icon: "🔤",
        level: "Beginner",
        prevLesson: { id: 1, title: "Arabic Alphabet" },
        nextLesson: { id: 3, title: "Joining Letters" },
        sections: [
            {
                title: "What are Harakat?",
                content: "Arabic doesn't have separate vowel letters like A, E, I, O, U. Instead, small marks (diacritics) are placed above or below consonants to indicate vowel sounds. These marks are called Harakat."
            },
            {
                title: "Fatha (فَتْحَة) — The 'A' Sound",
                content: "Fatha is a small diagonal line placed ABOVE a letter. It gives the letter an 'a' sound (like 'a' in car).",
                items: [
                    { arabic: "بَ", transliteration: "Ba", meaning: "B + a = Ba" },
                    { arabic: "تَ", transliteration: "Ta", meaning: "T + a = Ta" },
                    { arabic: "كَ", transliteration: "Ka", meaning: "K + a = Ka" },
                    { arabic: "فَ", transliteration: "Fa", meaning: "F + a = Fa" },
                ]
            },
            {
                title: "Kasra (كَسْرَة) — The 'I' Sound",
                content: "Kasra is a small diagonal line placed BELOW a letter. It gives the letter an 'i' sound (like 'i' in sit).",
                items: [
                    { arabic: "بِ", transliteration: "Bi", meaning: "B + i = Bi" },
                    { arabic: "تِ", transliteration: "Ti", meaning: "T + i = Ti" },
                    { arabic: "كِ", transliteration: "Ki", meaning: "K + i = Ki" },
                    { arabic: "فِ", transliteration: "Fi", meaning: "F + i = Fi" },
                ]
            },
            {
                title: "Damma (ضَمَّة) — The 'U' Sound",
                content: "Damma is a small curl placed ABOVE a letter. It gives the letter a 'u' sound (like 'u' in put).",
                items: [
                    { arabic: "بُ", transliteration: "Bu", meaning: "B + u = Bu" },
                    { arabic: "تُ", transliteration: "Tu", meaning: "T + u = Tu" },
                    { arabic: "كُ", transliteration: "Ku", meaning: "K + u = Ku" },
                    { arabic: "فُ", transliteration: "Fu", meaning: "F + u = Fu" },
                ]
            },
            {
                title: "Sukoon (سُكُون) — No Vowel",
                content: "Sukoon is a small circle placed ABOVE a letter. It means the letter has NO vowel sound and is 'stopped'.",
                items: [
                    { arabic: "بْ", transliteration: "b", meaning: "Just the 'b' sound, stopped" },
                    { arabic: "كْ", transliteration: "k", meaning: "Just the 'k' sound, stopped" },
                    { arabic: "مْ", transliteration: "m", meaning: "Just the 'm' sound, stopped" },
                ]
            },
            {
                title: "Tanween (تَنْوِين) — Double Vowels",
                content: "Tanween adds an 'n' sound to the end of a word. There are three types: Fathatan (an), Kasratan (in), Dammatan (un).",
                items: [
                    { arabic: "كِتَابًا", transliteration: "Kitaaban", meaning: "Fathatan — adds 'an' sound" },
                    { arabic: "كِتَابٍ", transliteration: "Kitaabin", meaning: "Kasratan — adds 'in' sound" },
                    { arabic: "كِتَابٌ", transliteration: "Kitaabun", meaning: "Dammatan — adds 'un' sound" },
                ]
            }
        ]
    },
    {
        id: 3,
        title: "Joining Letters",
        subtitle: "Learn how Arabic letters connect together to form words.",
        icon: "🔗",
        level: "Beginner",
        prevLesson: { id: 2, title: "Harakat (Vowels)" },
        nextLesson: { id: 4, title: "Quranic Words" },
        sections: [
            {
                title: "How Letters Join",
                content: "In Arabic, most letters connect to the letters next to them (like cursive English). Each letter can have up to 4 forms: Isolated, Initial (start), Medial (middle), and Final (end). 6 letters (ا د ذ ر ز و) only connect to the letter before them, never to the letter after."
            },
            {
                title: "Non-Connecting Letters",
                content: "These 6 letters never connect to the letter that comes after them. They always 'break' the connection.",
                items: [
                    { arabic: "ا", transliteration: "Alif", meaning: "Connects from right only" },
                    { arabic: "د", transliteration: "Dal", meaning: "Connects from right only" },
                    { arabic: "ذ", transliteration: "Dhal", meaning: "Connects from right only" },
                    { arabic: "ر", transliteration: "Ra", meaning: "Connects from right only" },
                    { arabic: "ز", transliteration: "Zay", meaning: "Connects from right only" },
                    { arabic: "و", transliteration: "Waw", meaning: "Connects from right only" },
                ]
            },
            {
                title: "Example: Building the Word 'بسم'",
                content: "Let's trace how ب + س + م join to form بسم (Bism = name).",
                items: [
                    { arabic: "بـ", transliteration: "Ba (initial)", meaning: "Ba at the start connects forward" },
                    { arabic: "ـسـ", transliteration: "Sin (medial)", meaning: "Sin in the middle connects both ways" },
                    { arabic: "ـم", transliteration: "Mim (final)", meaning: "Mim at the end connects back only" },
                    { arabic: "بسم", transliteration: "Bism", meaning: "The complete joined word = 'name'" },
                ]
            },
            {
                title: "Example: Building the Word 'كتب'",
                content: "Let's trace how ك + ت + ب join to form كتب (Kataba = he wrote).",
                items: [
                    { arabic: "كـ", transliteration: "Kaf (initial)", meaning: "Kaf at the start" },
                    { arabic: "ـتـ", transliteration: "Ta (medial)", meaning: "Ta in the middle" },
                    { arabic: "ـب", transliteration: "Ba (final)", meaning: "Ba at the end" },
                    { arabic: "كتب", transliteration: "Kataba", meaning: "The complete joined word = 'he wrote'" },
                ]
            },
            {
                title: "Example: Break with Non-Connectors",
                content: "Watch how the non-connector 'ر' (Ra) breaks the chain in the word 'درس' (Darasa = he studied).",
                items: [
                    { arabic: "د", transliteration: "Dal (isolated/initial)", meaning: "Dal doesn't connect forward" },
                    { arabic: "ر", transliteration: "Ra", meaning: "Ra also doesn't connect forward — connection breaks" },
                    { arabic: "ـس", transliteration: "Sin (final)", meaning: "Sin connects back to Ra" },
                    { arabic: "درس", transliteration: "Darasa", meaning: "Complete word = 'he studied'" },
                ]
            }
        ]
    },
    {
        id: 4,
        title: "Quranic Words",
        subtitle: "The most frequently used words in the Quran. Knowing these covers a large portion of the Quran.",
        icon: "📖",
        level: "Intermediate",
        prevLesson: { id: 3, title: "Joining Letters" },
        nextLesson: { id: 5, title: "Basic Grammar" },
        sections: [
            {
                title: "Why Learn Quranic Vocabulary?",
                content: "The Quran uses about 77,000 words in total but only around 2,000 unique root words. In fact, just the top 100 most frequent words cover almost 50% of the entire Quran! By learning these high-frequency words, you can start understanding much of the Quran."
            },
            {
                title: "Top Nouns (Ism - اسم)",
                content: "These nouns appear throughout the Quran hundreds of times.",
                items: [
                    { arabic: "اللّٰه", transliteration: "Allah", meaning: "God (2699 times)" },
                    { arabic: "رَبّ", transliteration: "Rabb", meaning: "Lord / Sustainer (980 times)" },
                    { arabic: "كِتَاب", transliteration: "Kitaab", meaning: "Book (319 times)" },
                    { arabic: "أَرْض", transliteration: "Ard", meaning: "Earth / Ground (461 times)" },
                    { arabic: "سَمَاء", transliteration: "Samaa", meaning: "Sky / Heaven (310 times)" },
                    { arabic: "يَوْم", transliteration: "Yawm", meaning: "Day (475 times)" },
                    { arabic: "نَاس", transliteration: "Naas", meaning: "People / Mankind (241 times)" },
                    { arabic: "نَفْس", transliteration: "Nafs", meaning: "Soul / Self (295 times)" },
                    { arabic: "قَلْب", transliteration: "Qalb", meaning: "Heart (132 times)" },
                    { arabic: "عِلْم", transliteration: "Ilm", meaning: "Knowledge (105 times)" },
                ]
            },
            {
                title: "Top Verbs (Fael - فعل)",
                content: "Arabic is a verb-heavy language. These are the most common Quranic verbs.",
                items: [
                    { arabic: "قَالَ", transliteration: "Qaala", meaning: "He said (1722 times)" },
                    { arabic: "كَانَ", transliteration: "Kaana", meaning: "He was (1390 times)" },
                    { arabic: "آمَنَ", transliteration: "Aamana", meaning: "He believed (537 times)" },
                    { arabic: "عَلِمَ", transliteration: "Alima", meaning: "He knew (382 times)" },
                    { arabic: "جَعَلَ", transliteration: "Ja'ala", meaning: "He made / placed (346 times)" },
                    { arabic: "جَاءَ", transliteration: "Jaa'a", meaning: "He came (278 times)" },
                    { arabic: "رَأَى", transliteration: "Ra'aa", meaning: "He saw (271 times)" },
                    { arabic: "أَرَادَ", transliteration: "Araada", meaning: "He wanted (139 times)" },
                ]
            },
            {
                title: "Top Particles (Harf - حرف)",
                content: "Particles are short connecting words like prepositions and conjunctions.",
                items: [
                    { arabic: "مِنْ", transliteration: "Min", meaning: "From (3226 times)" },
                    { arabic: "فِي", transliteration: "Fee", meaning: "In (1701 times)" },
                    { arabic: "عَلَى", transliteration: "Alaa", meaning: "On / Upon (1445 times)" },
                    { arabic: "إِلَى", transliteration: "Ilaa", meaning: "To / Towards (742 times)" },
                    { arabic: "إِنَّ", transliteration: "Inna", meaning: "Indeed / Verily (1604 times)" },
                    { arabic: "لَا", transliteration: "Laa", meaning: "No / Not (1738 times)" },
                ]
            }
        ]
    },
    {
        id: 5,
        title: "Basic Grammar",
        subtitle: "The foundation of Arabic grammar — understand the 3 building blocks: Ism, Fael, Harf.",
        icon: "📝",
        level: "Advanced",
        prevLesson: { id: 4, title: "Quranic Words" },
        sections: [
            {
                title: "The 3 Types of Arabic Words",
                content: "Every single word in Arabic falls into one of three categories: Ism (Noun), Fael (Verb), or Harf (Particle). Once you can identify which type a word is, you unlock the grammar of the entire language."
            },
            {
                title: "1. Ism (اسم) — Noun",
                content: "An Ism is a word that gives the meaning of a person, place, thing, idea, or description. Unlike English, adjectives are also considered Ism in Arabic. An Ism can be recognized by: (1) It accepts 'Al-' (ال) at the beginning, (2) It can have Tanween at the end, (3) It can be preceded by a preposition.",
                items: [
                    { arabic: "كِتَابٌ", transliteration: "Kitaabun", meaning: "A book", note: "Has tanween (-un), it's an Ism!" },
                    { arabic: "الْكِتَابُ", transliteration: "Al-Kitaabu", meaning: "The book", note: "Has 'Al-', it's an Ism!" },
                    { arabic: "جَمِيلٌ", transliteration: "Jameelun", meaning: "Beautiful", note: "An adjective, but still an Ism in Arabic" },
                    { arabic: "مُسْلِمٌ", transliteration: "Muslimun", meaning: "A Muslim", note: "Person = Ism" },
                ]
            },
            {
                title: "2. Fael (فعل) — Verb",
                content: "A Fael is a word that tells you about an action AND is linked to time. Arabic verbs come in 3 tenses: Past (Maadi), Present/Future (Mudaari), and Command (Amr).",
                items: [
                    { arabic: "كَتَبَ", transliteration: "Kataba", meaning: "He wrote (Past)", note: "Past tense verb" },
                    { arabic: "يَكْتُبُ", transliteration: "Yaktubu", meaning: "He writes / is writing (Present)", note: "Present tense verb" },
                    { arabic: "اُكْتُبْ", transliteration: "Uktub", meaning: "Write! (Command)", note: "Command verb" },
                    { arabic: "ذَهَبَ", transliteration: "Zahaba", meaning: "He went", note: "Past tense" },
                    { arabic: "يَذْهَبُ", transliteration: "Yazhhabu", meaning: "He goes", note: "Present tense" },
                ]
            },
            {
                title: "3. Harf (حرف) — Particle",
                content: "A Harf is a word that has no meaning on its own; it only makes sense when used with other words. Prepositions, conjunctions, and other connecting words are Harf.",
                items: [
                    { arabic: "فِي", transliteration: "Fee", meaning: "In", note: "'In' means nothing alone; needs a noun after it." },
                    { arabic: "مِنْ", transliteration: "Min", meaning: "From" },
                    { arabic: "إِلَى", transliteration: "Ilaa", meaning: "To / Towards" },
                    { arabic: "وَ", transliteration: "Wa", meaning: "And" },
                    { arabic: "ثُمَّ", transliteration: "Thumma", meaning: "Then" },
                    { arabic: "إِنَّ", transliteration: "Inna", meaning: "Indeed / Verily" },
                ]
            },
            {
                title: "The Nominal Sentence (Jumla Ismiyya)",
                content: "An Arabic sentence that starts with a noun. It has two parts: Mubtada (Subject) + Khabar (Predicate). Example: 'الكتابُ جميلٌ' (Al-Kitaabu Jameelun = The book is beautiful).",
                items: [
                    { arabic: "الْكِتَابُ", transliteration: "Al-Kitaabu", meaning: "The book (Subject - Mubtada)" },
                    { arabic: "جَمِيلٌ", transliteration: "Jameelun", meaning: "Beautiful (Predicate - Khabar)", note: "Notice: there is no 'is' in Arabic! The sentence 'The book beautiful' means 'The book IS beautiful'." },
                ]
            },
            {
                title: "The Verbal Sentence (Jumla Fi'liyya)",
                content: "An Arabic sentence that starts with a verb. Structure: Verb + Subject (Faa'il) + Object (Maf'ool bih). Example: 'كَتَبَ الطالبُ الدرسَ' (Katabal-Taalibu ad-Darsa = The student wrote the lesson).",
                items: [
                    { arabic: "كَتَبَ", transliteration: "Kataba", meaning: "He wrote (Verb)" },
                    { arabic: "الطَّالِبُ", transliteration: "At-Taalibu", meaning: "The student (Subject/Doer)" },
                    { arabic: "الدَّرْسَ", transliteration: "Ad-Darsa", meaning: "The lesson (Object)" },
                ]
            }
        ]
    }
];

// ─── Component ─────────────────────────────────────────────────
const LessonDetailPage = () => {
    const { id } = useParams();
    const lesson = lessonContents.find(l => l.id === Number(id));

    if (Number(id) === 99) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <div className="section-warm border-b border-white/40">
                    <div className="container py-8 max-w-4xl">
                        <div className="flex items-center gap-2 text-sm text-[hsl(220,50%,20%)]/60 font-medium mb-6">
                            <Link to="/lessons" className="hover:text-[hsl(220,50%,20%)] transition-colors">Course</Link>
                            <span>/</span>
                            <span className="text-[hsl(220,50%,20%)]">Short Stories</span>
                        </div>
                        <div className="flex items-center gap-3 mb-3">
                            <span className="text-4xl filter drop-shadow-sm">📚</span>
                            <span className="pill-badge text-[hsl(220,50%,20%)] bg-white/50 backdrop-blur-md uppercase">Level: Beginner</span>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mb-2">Short Stories</h1>
                        <p className="text-xl text-[hsl(220,50%,20%)]/70 font-semibold">Arabi samajhne ke liye aasaan kahaniyaan — har lafz ka matlab.</p>
                    </div>
                </div>
                <div className="container py-12 max-w-4xl space-y-4">
                    {arabicStories.map((story) => (
                        <StoryCard key={story.id} story={story} />
                    ))}
                    
                    <div className="flex items-center justify-between mt-12 pt-8 border-t">
                        <Link to="/lesson/4" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                            <ArrowLeft className="w-4 h-4" /> Quranic Words
                        </Link>
                        <Link to="/lesson/5" className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                            Basic Grammar <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    if (!lesson) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <div className="container py-20 text-center">
                    <h1 className="text-3xl font-bold mb-4">Lesson Not Found</h1>
                    <Link to="/lessons" className="text-primary hover:underline">← Back to Course</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />
            {/* Breadcrumbs & Header — warm sand style */}
            <div className="section-warm border-b border-white/40">
                <div className="container py-8 max-w-4xl">
                    <div className="flex items-center gap-2 text-sm text-[hsl(220,50%,20%)]/60 font-medium mb-6">
                        <Link to="/lessons" className="hover:text-[hsl(220,50%,20%)] transition-colors">Course</Link>
                        <span>/</span>
                        <span className="text-[hsl(220,50%,20%)]">Lesson {lesson.id}</span>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-3">
                                <span className="text-4xl filter drop-shadow-sm">{lesson.icon}</span>
                                <span className="pill-badge text-[hsl(220,50%,20%)] bg-white/50 backdrop-blur-md uppercase">Level: {lesson.level}</span>
                            </div>
                            <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mb-2">{lesson.title}</h1>
                            <p className="text-xl text-[hsl(220,50%,20%)]/70 font-semibold">{lesson.subtitle}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container py-12 max-w-4xl">
                {/* Sections */}
                <div className="space-y-10">
                    {lesson.sections.map((section, idx) => (
                        <div key={idx} className="rounded-xl border bg-card p-6 md:p-8 shadow-sm">
                            <div className="flex items-start gap-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                                    <CheckCircle2 className="w-4 h-4 text-primary" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold text-foreground">{section.title}</h2>
                                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{section.content}</p>
                                </div>
                            </div>

                            {section.items && section.items.length > 0 && (
                                <div className="mt-4 grid sm:grid-cols-2 gap-3 pl-11">
                                    {section.items.map((item, i) => (
                                        <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border">
                                            <span className="arabic-text text-2xl text-primary shrink-0 leading-none mt-1">{item.arabic}</span>
                                            <div className="min-w-0">
                                                <div className="text-sm font-semibold text-foreground">{item.transliteration}</div>
                                                <div className="text-xs text-muted-foreground">{item.meaning}</div>
                                                {item.note && <div className="text-xs text-primary/80 mt-1 italic">{item.note}</div>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Only show AI generator for lessons where more examples make sense (not fixed content like letters/vowels) */}
                            {lesson.id >= 4 && (
                              <AIExampleGenerator
                                prompt={`For the Arabic lesson topic "${section.title}" (from the lesson "${lesson.title}"), generate 5 additional examples with Arabic text, transliteration, English meaning, and a brief explanation. Keep it beginner-friendly.`}
                                buttonLabel="✨ Generate More Examples"
                                title={`More Examples: ${section.title}`}
                              />
                            )}
                        </div>
                    ))}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-12 pt-8 border-t">
                    {lesson.prevLesson ? (
                        <Link to={`/lesson/${lesson.prevLesson.id}`} className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                            <ArrowLeft className="w-4 h-4" /> {lesson.prevLesson.title}
                        </Link>
                    ) : <div />}
                    {lesson.nextLesson ? (
                        <Link to={`/lesson/${lesson.nextLesson.id}`} className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                            {lesson.nextLesson.title} <ArrowRight className="w-4 h-4" />
                        </Link>
                    ) : <div />}
                </div>
            </div>
        </div>
    );
};

export default LessonDetailPage;
