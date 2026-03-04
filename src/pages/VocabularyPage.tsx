import Header from "@/components/Header";
import { quranicVocabulary } from "@/data/arabicAlphabet";
import { useState } from "react";
import { Search } from "lucide-react";

const categories = ["Sab", "Naam", "Fael", "Harf", "Ism"];

const VocabularyPage = () => {
  const [active, setActive] = useState("Sab");
  const [search, setSearch] = useState("");

  const filtered = quranicVocabulary.filter((w) => {
    const matchCat = active === "Sab" || w.category === active;
    const matchSearch = !search || w.meaning.toLowerCase().includes(search.toLowerCase()) || w.transliteration.toLowerCase().includes(search.toLowerCase()) || w.arabic.includes(search);
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          Qurani Alfaaz — المُفْرَدَات
        </h1>
        <p className="text-muted-foreground mb-6 max-w-2xl">
          Quran mein sabse zyada istemaal hone wale alfaaz. Inhe yaad karne se Quran ka bada hissa samajh aane lagega.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Lafz dhoondein..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border bg-card pl-9 pr-4 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((word) => (
            <div key={word.arabic} className="card-hover rounded-xl border bg-card p-5 shadow-sm">
              <div className="arabic-text text-4xl text-primary mb-3 leading-tight">{word.arabic}</div>
              <div className="text-base font-semibold text-foreground">{word.transliteration}</div>
              <div className="text-sm text-muted-foreground mt-1">{word.meaning}</div>
              <div className="mt-3 flex items-center justify-between">
                <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground font-medium">{word.category}</span>
                <span className="text-xs text-muted-foreground">Quran mein {word.frequency} baar</span>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            Koi lafz nahi mila. Doosre lafz se dhoondein.
          </div>
        )}
      </div>
    </div>
  );
};

export default VocabularyPage;
