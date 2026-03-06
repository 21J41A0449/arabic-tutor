import Header from "@/components/Header";
import { arabicWords } from "@/data/arabicWords";
import { useState } from "react";
import { Search, Languages } from "lucide-react";
import { AIExampleGenerator } from "@/components/AIExampleGenerator";

const categories = ["All", ...Array.from(new Set(arabicWords.map(w => w.category)))];
const candyColors = ["candy-blue", "candy-yellow", "candy-orange", "candy-pink", "candy-teal", "candy-mint", "candy-coral", "candy-purple"];

const VocabularyPage = () => {
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = arabicWords.filter((w) => {
    const matchCat = active === "All" || w.category === active;
    const matchSearch = !search || w.meaning.toLowerCase().includes(search.toLowerCase()) || w.transliteration.toLowerCase().includes(search.toLowerCase()) || w.arabic.includes(search);
    return matchCat && matchSearch;
  });

  const aiPrompt = active === "All"
    ? "Generate 15 essential Arabic vocabulary words for beginners. Include a mix of nouns, verbs, and adjectives. For each word show: Arabic word, transliteration, and English meaning. Format as a clear numbered list."
    : `Generate 10 more Arabic words in the category: "${active}". For each word show: Arabic word, transliteration, and English meaning. Make them practical and commonly used. Format as a numbered list.`;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page header — warm sand */}
      <div className="section-warm py-12">
        <div className="container">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl candy-yellow flex items-center justify-center">
              <Languages className="w-5 h-5 text-[hsl(220,50%,20%)]" strokeWidth={1.5} />
            </div>
            <div>
              <span className="text-xs font-bold text-[hsl(220,50%,20%)]/50 uppercase tracking-wider">Step 2</span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">
                Arabic Words — المُفْرَدَات
              </h1>
            </div>
          </div>
          <p className="text-muted-foreground mt-2 max-w-2xl">
            A comprehensive vocabulary list categorized by type. Expand your Arabic vocabulary to start building sentences.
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
              placeholder="Search words..."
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

        {/* Word cards — candy colors */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((word, i) => (
            <div key={word.id} className={`${candyColors[i % candyColors.length]} candy-card`}>
              <div className="arabic-text text-4xl text-[hsl(220,50%,20%)] mb-3 leading-tight text-right">{word.arabic}</div>
              <div className="text-base font-bold text-[hsl(220,50%,20%)]">{word.transliteration}</div>
              <div className="text-sm text-[hsl(220,50%,20%)]/60 mt-0.5">{word.meaning}</div>
              <div className="mt-4">
                <span className="pill-badge text-[hsl(220,50%,20%)]">{word.category}</span>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No words found matching your search.
          </div>
        )}

        <AIExampleGenerator
          prompt={aiPrompt}
          buttonLabel={active === "All" ? "✨ Generate More Words with AI" : `✨ Generate More "${active}" Words with AI`}
          title={active === "All" ? "AI-Generated Vocabulary" : `AI-Generated ${active} Words`}
        />
      </div>
    </div>
  );
};

export default VocabularyPage;
