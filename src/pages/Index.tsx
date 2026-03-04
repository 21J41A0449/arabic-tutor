import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AlphabetCard from "@/components/AlphabetCard";
import LessonCard from "@/components/LessonCard";
import { arabicAlphabet, lessons, quranicVocabulary } from "@/data/arabicAlphabet";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Heart } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />

      {/* Alphabet Preview */}
      <section className="container py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Arabi Huroof
            </h2>
            <p className="text-muted-foreground mt-1">28 huroof — Tap karke misaal dekhein</p>
          </div>
          <Link to="/alphabet" className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            Sab dekhein <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-8 gap-3">
          {arabicAlphabet.slice(0, 16).map((letter, i) => (
            <AlphabetCard key={letter.name} letter={letter} index={i} />
          ))}
        </div>

        <Link to="/alphabet" className="sm:hidden flex items-center justify-center gap-1 mt-6 text-sm font-medium text-primary">
          Sab 28 huroof dekhein <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>

      {/* Vocabulary Preview */}
      <section className="bg-muted/50 py-16">
        <div className="container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Qurani Alfaaz
              </h2>
              <p className="text-muted-foreground mt-1">Sabse zyada aane wale alfaaz — Roman Urdu matlab ke saath</p>
            </div>
            <Link to="/vocabulary" className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              Sab dekhein <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quranicVocabulary.slice(0, 8).map((word) => (
              <div key={word.arabic} className="card-hover rounded-xl border bg-card p-4 shadow-sm">
                <div className="arabic-text text-3xl text-primary mb-2">{word.arabic}</div>
                <div className="text-sm font-medium text-foreground">{word.transliteration}</div>
                <div className="text-sm text-muted-foreground">{word.meaning}</div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">{word.category}</span>
                  <span className="text-[11px] text-muted-foreground">Quran mein {word.frequency} baar</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lessons */}
      <section className="container py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Nisaab (Course)</h2>
        <p className="text-muted-foreground mb-8">Shuru se Quran samajhne tak — qadam ba qadam asbaaq</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-primary py-10">
        <div className="container text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <BookOpen className="h-5 w-5 text-secondary" />
            <span className="text-lg font-semibold text-primary-foreground">Quran Arabi Seekhein</span>
          </div>
          <p className="text-sm text-primary-foreground/60 max-w-md mx-auto">
            Quran ko samajhne ke liye Arabi zabaan seekhne ka sabse aasaan tareeka — Roman Urdu mein
          </p>
          <p className="mt-4 text-xs text-primary-foreground/40 flex items-center justify-center gap-1">
            Made with <Heart className="h-3 w-3 text-secondary" /> for Quran learners
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
