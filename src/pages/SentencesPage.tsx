import Header from "@/components/Header";
import { arabicSentences } from "@/data/arabicSentences";
import { useState } from "react";
import { Search, MessageSquareText } from "lucide-react";
import { AIExampleGenerator } from "@/components/AIExampleGenerator";

const categories = ["All", "Basic", "Greetings", "Questions", "Actions", "Islamic"];
const candyColors = ["candy-yellow", "candy-blue", "candy-orange", "candy-pink", "candy-teal", "candy-mint"];

const SentencesPage = () => {
    const [active, setActive] = useState("All");
    const [search, setSearch] = useState("");

    const filtered = arabicSentences.filter((s) => {
        const matchCat = active === "All" || s.category === active;
        const matchSearch = !search || s.englishMeaning.toLowerCase().includes(search.toLowerCase()) || s.urduMeaning.toLowerCase().includes(search.toLowerCase()) || s.arabic.includes(search);
        return matchCat && matchSearch;
    });

    const aiPrompt = active === "All"
        ? "Generate 8 Arabic sentences for a beginner learner. For each sentence provide: 1) Arabic text, 2) Transliteration, 3) English meaning, 4) Word-by-word breakdown. Include a mix of greetings, questions, and simple statements. Format clearly with headers for each sentence."
        : `Generate 6 Arabic sentences in the category: "${active}". For each sentence provide: 1) Arabic text, 2) Transliteration, 3) English meaning, 4) Word-by-word breakdown. Format clearly with headers for each sentence.`;

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Page header — warm sand */}
            <div className="section-warm py-12">
                <div className="container">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 rounded-2xl candy-orange flex items-center justify-center">
                            <MessageSquareText className="w-5 h-5 text-[hsl(220,50%,20%)]" strokeWidth={1.5} />
                        </div>
                        <div>
                            <span className="text-xs font-bold text-[hsl(220,50%,20%)]/50 uppercase tracking-wider">Step 3</span>
                            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">
                                Arabic Sentences — الْجُمَل
                            </h1>
                        </div>
                    </div>
                    <p className="text-muted-foreground mt-2 max-w-2xl">
                        Learn how to frame sentences. Combine your knowledge of alphabets and words to speak and understand complete thoughts in Arabic.
                    </p>
                </div>
            </div>

            <div className="container py-10">
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                    <div className="relative flex-1 max-w-xs">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search sentences..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-full border bg-card pl-9 pr-4 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActive(cat)}
                                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${active === cat
                                    ? "bg-[hsl(220,50%,20%)] text-white"
                                    : "bg-white text-muted-foreground hover:bg-muted"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Sentence cards — candy style */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filtered.map((sentence, i) => (
                        <div key={sentence.id} className={`${candyColors[i % candyColors.length]} rounded-3xl overflow-hidden flex flex-col transition-transform hover:scale-[1.02]`}>
                            <div className="p-6 flex-1">
                                <span className="pill-badge text-[hsl(220,50%,20%)] mb-4 inline-block">{sentence.category}</span>

                                <div className="arabic-text text-3xl text-[hsl(220,50%,20%)] mb-4 leading-relaxed text-right" dir="rtl">
                                    {sentence.arabic}
                                </div>

                                <div className="text-base font-bold text-[hsl(220,50%,20%)]">{sentence.transliteration}</div>
                                <div className="text-sm text-[hsl(220,50%,20%)]/70 mt-1">{sentence.englishMeaning}</div>
                                <div className="text-sm text-[hsl(220,50%,20%)]/50 italic mt-0.5">{sentence.urduMeaning}</div>

                                {sentence.grammarNote && (
                                    <div className="mt-4 p-3 bg-white/30 rounded-2xl text-sm text-[hsl(220,50%,20%)]/70">
                                        <span className="font-bold text-[hsl(220,50%,20%)]">Note: </span>
                                        {sentence.grammarNote}
                                    </div>
                                )}
                            </div>

                            <div className="bg-white/20 px-6 py-4">
                                <div className="text-[10px] font-bold text-[hsl(220,50%,20%)]/40 mb-2 tracking-wider uppercase">Word Breakdown</div>
                                <div className="flex flex-wrap gap-2 text-right justify-start" dir="rtl">
                                    {sentence.breakdown.map((word, wi) => (
                                        <div key={wi} className="bg-white/40 rounded-full px-3 py-1 flex items-center gap-1.5">
                                            <span className="arabic-text text-base text-[hsl(220,50%,20%)]">{word.arabic}</span>
                                            <span className="text-[10px] text-[hsl(220,50%,20%)]/60" dir="ltr">= {word.meaning}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                        No sentences found. Try a different search.
                    </div>
                )}

                <AIExampleGenerator
                    prompt={aiPrompt}
                    buttonLabel={active === "All" ? "✨ Generate More Sentences with AI" : `✨ Generate More "${active}" Sentences with AI`}
                    title={active === "All" ? "AI-Generated Sentences" : `AI-Generated ${active} Sentences`}
                />
            </div>
        </div>
    );
};

export default SentencesPage;
