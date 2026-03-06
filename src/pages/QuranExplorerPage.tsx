import Header from "@/components/Header";
import { quranParas } from "@/data/quranIndex";
import { useState, useEffect } from "react";
import { Search, BookOpen, ChevronDown, ChevronUp, Loader2 } from "lucide-react";
import { toast } from "sonner";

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

let cachedQuranData: QuranSurah[] | null = null;

// Per-Surah Static Data Component (Replacing AI)
const SurahStaticTranslation = ({ surahName, surahId, englishName, totalVerses, quranData, versesInPara }: { surahName: string; surahId: number; englishName: string; totalVerses: number; quranData: QuranSurah[] | null; versesInPara?: string }) => {
    const [isOpen, setIsOpen] = useState(false);

    // Get the manual data we have written in complete_quran.json
    const preloadedSurah = quranData?.find(s => s.id === surahId);
    const hasData = preloadedSurah && preloadedSurah.verses && preloadedSurah.verses.length > 0;

    return (
        <div className="mt-3">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="group flex items-center gap-2 text-sm text-primary hover:text-primary/80 font-medium transition-colors"
                disabled={!quranData || !hasData}
            >
                {!quranData ? <Loader2 className="w-3.5 h-3.5 animate-spin mr-1" /> : <BookOpen className="w-3.5 h-3.5" />}
                {!quranData ? "Loading Quran Data..." : isOpen ? "Hide Translation" : hasData ? "Show Translation (Arabic + Roman Urdu + English)" : "Translation coming soon..."}
            </button>

            {isOpen && hasData && preloadedSurah && (
                <div className="mt-3 space-y-3">
                    {preloadedSurah.verses.map((verse) => (
                        <div key={verse.verseNumber} className="p-4 rounded-lg border bg-muted/30">
                            <div className="flex items-start gap-3">
                                <span className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-xs font-bold text-primary">{verse.verseNumber}</span>
                                <div className="flex-1 space-y-2">
                                    <div className="arabic-text text-2xl md:text-3xl text-primary leading-loose text-right" dir="rtl">{verse.arabic}</div>
                                    <div className="text-sm text-foreground bg-secondary/30 rounded px-3 py-1.5 border-l-3 border-primary/30">
                                        <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Roman Urdu: </span>
                                        {verse.romanUrdu || <span className="text-muted-foreground/50 italic">Translation pending...</span>}
                                    </div>
                                    <div className="text-sm text-muted-foreground italic">{verse.english}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// Main page
const QuranExplorerPage = () => {
    const [search, setSearch] = useState("");
    const [expandedPara, setExpandedPara] = useState<number | null>(30); // Para 30 open by default (shorter surahs)
    const [quranData, setQuranData] = useState<QuranSurah[] | null>(cachedQuranData);

    useEffect(() => {
        if (!quranData) {
            fetch('/complete_quran.json')
                .then(res => res.json())
                .then(data => {
                    cachedQuranData = data;
                    setQuranData(data);
                })
                .catch(err => {
                    console.error("Failed to load massive quran data:", err);
                    toast.error("Failed to load Quran text offline.");
                });
        }
    }, [quranData]);

    const filtered = quranParas.filter((para) => {
        if (!search) return true;
        const q = search.toLowerCase();
        if (`para ${para.paraNumber}`.includes(q) || `${para.paraNumber}` === q) return true;
        return para.surahs.some(s => s.name.toLowerCase().includes(q) || s.englishName.toLowerCase().includes(q) || s.arabicName.includes(search));
    });

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Page header — warm sand */}
            <div className="section-warm py-12">
                <div className="container max-w-5xl">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 rounded-2xl candy-teal flex items-center justify-center">
                            <BookOpen className="w-5 h-5 text-[hsl(220,50%,20%)]" strokeWidth={1.5} />
                        </div>
                        <div>
                            <span className="text-xs font-bold text-[hsl(220,50%,20%)]/50 uppercase tracking-wider">Quran Learning</span>
                            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">
                                Quran Explorer — القُرْآن
                            </h1>
                        </div>
                    </div>
                    <p className="text-muted-foreground mt-2 max-w-2xl">
                        Browse all 30 Paras of the Quran. Click any Para to see its Surahs with verse-by-verse translations in Arabic, Roman Urdu, and English — all available offline.
                    </p>
                </div>
            </div>

            <div className="container py-10 max-w-5xl">
                {/* Search */}
                <div className="relative max-w-md mb-8">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search by Para number or Surah name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-full border bg-card pl-9 pr-4 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                </div>

                {/* Para List */}
                <div className="space-y-3">
                    {filtered.map((para) => (
                        <div key={para.paraNumber} className="rounded-xl border bg-card shadow-sm overflow-hidden">
                            {/* Para Header */}
                            <button
                                onClick={() => setExpandedPara(expandedPara === para.paraNumber ? null : para.paraNumber)}
                                className="w-full flex items-center justify-between p-4 md:p-5 hover:bg-muted/30 transition-colors text-left"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                        <span className="text-lg font-bold text-primary">{para.paraNumber}</span>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <h3 className="text-lg font-semibold text-foreground">Para {para.paraNumber}</h3>
                                            <span className="arabic-text text-lg text-primary">{para.arabicName}</span>
                                        </div>
                                        <span className="text-xs text-muted-foreground">
                                            {para.surahs.length} Surah{para.surahs.length > 1 ? "s" : ""}: {para.surahs.map(s => s.name).join(", ")}
                                        </span>
                                    </div>
                                </div>
                                {expandedPara === para.paraNumber ? <ChevronUp className="w-5 h-5 text-muted-foreground shrink-0" /> : <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />}
                            </button>

                            {/* Surahs inside this Para */}
                            {expandedPara === para.paraNumber && (
                                <div className="border-t divide-y">
                                    {para.surahs.map((surah, idx) => (
                                        <div key={`${surah.id}-${idx}`} className="p-4 md:p-5">
                                            {/* Surah subheading */}
                                            <div className="flex items-center gap-3 mb-1">
                                                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
                                                    <span className="text-sm font-bold text-emerald-600">{surah.id}</span>
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 flex-wrap">
                                                        <h4 className="text-base font-semibold text-foreground">{surah.name}</h4>
                                                        <span className="arabic-text text-lg text-primary">{surah.arabicName}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
                                                        <span>{surah.englishName}</span>
                                                        <span>•</span>
                                                        <span>{surah.totalVerses} Ayaat</span>
                                                        {surah.versesInPara && (
                                                            <>
                                                                <span>•</span>
                                                                <span className="text-primary font-medium">Ayat {surah.versesInPara} in this Para</span>
                                                            </>
                                                        )}
                                                        <span>•</span>
                                                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${surah.revelationType === 'Makki' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                                                            {surah.revelationType}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Static Translation component for this Surah */}
                                            <div className="ml-12">
                                                <SurahStaticTranslation
                                                    surahName={surah.name}
                                                    surahId={surah.id}
                                                    englishName={surah.englishName}
                                                    totalVerses={surah.totalVerses}
                                                    versesInPara={surah.versesInPara}
                                                    quranData={quranData}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                        No Paras or Surahs found matching your search.
                    </div>
                )}
            </div>
        </div>
    );
};

export default QuranExplorerPage;
