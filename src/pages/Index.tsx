import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AlphabetCard from "@/components/AlphabetCard";
import { arabicAlphabet, lessons } from "@/data/arabicAlphabet";
import { arabicWords } from "@/data/arabicWords";
import { arabicSentences } from "@/data/arabicSentences";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Heart, MessageSquareText, Sparkles, Pen, Languages, BookMarked, Bot } from "lucide-react";

const Index = () => {
  const journeyItems = [
    { to: "/alphabet", step: "Step 1", title: "Letters", desc: "Learn the 28 Arabic alphabets and pronunciation.", color: "candy-blue", icon: Pen },
    { to: "/vocabulary", step: "Step 2", title: "Words", desc: "Build vocabulary with categorized common words.", color: "candy-yellow", icon: Languages },
    { to: "/sentences", step: "Step 3", title: "Sentences", desc: "Frame sentences and understand grammar rules.", color: "candy-orange", icon: MessageSquareText },
    { to: "/quran", step: "Quran", title: "Explorer", desc: "Read Surahs with Roman Urdu & AI tafseer.", color: "candy-teal", icon: BookMarked },
    { to: "/ai-tutor", step: "AI", title: "Tutor", desc: "Practice with our Gemini-powered AI Assistant.", color: "candy-pink", icon: Bot },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />

      {/* Learning Journey — Candy cards */}
      <section className="container py-16">
        <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mb-2">Your Learning Journey</h2>
        <p className="text-muted-foreground mb-8 max-w-lg">Follow these steps to master Arabic from scratch and understand the Quran.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          {journeyItems.map((item) => (
            <Link key={item.to} to={item.to} className={`${item.color} candy-card flex flex-col group`}>
              <item.icon className="w-8 h-8 text-[hsl(220,50%,20%)] mb-4 opacity-70" strokeWidth={1.5} />
              <span className="text-xs font-bold text-[hsl(220,50%,20%)]/50 uppercase tracking-wider mb-1">{item.step}</span>
              <h3 className="text-xl font-bold text-[hsl(220,50%,20%)] mb-1">{item.title}</h3>
              <p className="text-sm text-[hsl(220,50%,20%)]/60 leading-relaxed">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Alphabet Preview — on warm sand bg */}
      <section className="section-warm py-16">
        <div className="container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">Arabic Letters</h2>
              <p className="text-muted-foreground mt-1">28 letters — Tap to see examples</p>
            </div>
            <Link to="/alphabet" className="hidden sm:flex items-center gap-1.5 rounded-full bg-[hsl(220,50%,20%)] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[hsl(220,50%,25%)] transition-colors">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-8 gap-3">
            {arabicAlphabet.slice(0, 16).map((letter, i) => (
              <AlphabetCard key={letter.name} letter={letter} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Vocabulary Preview — navy section with white text */}
      <section className="section-navy py-16">
        <div className="container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white">Common Words</h2>
              <p className="text-white/60 mt-1">Essential words classified by category</p>
            </div>
            <Link to="/vocabulary" className="hidden sm:flex items-center gap-1.5 rounded-full bg-[hsl(42,85%,58%)] text-[hsl(220,50%,20%)] px-5 py-2.5 text-sm font-semibold hover:brightness-105 transition-all">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {arabicWords.slice(0, 8).map((word, i) => {
              const colors = ["candy-blue", "candy-yellow", "candy-orange", "candy-pink", "candy-teal", "candy-mint", "candy-coral", "candy-purple"];
              return (
                <div key={word.id} className={`${colors[i % colors.length]} candy-card`}>
                  <div className="arabic-text text-3xl text-[hsl(220,50%,20%)] mb-3 text-right">{word.arabic}</div>
                  <div className="text-sm font-bold text-[hsl(220,50%,20%)]">{word.transliteration}</div>
                  <div className="text-sm text-[hsl(220,50%,20%)]/60">{word.meaning}</div>
                  <div className="mt-3">
                    <span className="pill-badge text-[hsl(220,50%,20%)]">{word.category}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sentences Preview */}
      <section className="section-teal py-16">
        <div className="container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">Frame Sentences</h2>
              <p className="text-muted-foreground mt-1">Learn to speak and understand complete meaning</p>
            </div>
            <Link to="/sentences" className="hidden sm:flex items-center gap-1.5 rounded-full bg-[hsl(220,50%,20%)] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[hsl(220,50%,25%)] transition-colors">
              Explore sentences <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {arabicSentences.slice(0, 4).map((sentence, i) => {
              const colors = ["candy-yellow", "candy-blue", "candy-orange", "candy-pink"];
              return (
                <div key={sentence.id} className={`${colors[i % colors.length]} candy-card`}>
                  <div className="arabic-text text-2xl md:text-3xl text-[hsl(220,50%,20%)] mb-3 text-right leading-loose">{sentence.arabic}</div>
                  <div className="text-sm font-bold text-[hsl(220,50%,20%)]">{sentence.transliteration}</div>
                  <div className="text-sm text-[hsl(220,50%,20%)]/60 mt-1">{sentence.englishMeaning}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer Anime Banner */}
      <section className="w-full flex flex-col items-center justify-center border-t border-slate-100 bg-[#f8faf9]">
        
        {/* Full Horizon Image */}
        <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] bg-[#b2cdc8]">
          <img 
            src="/footer_illustration.png" 
            alt="Arabic Learning Village" 
            className="w-full h-full object-cover object-center"
          />
        </div>
        
        {/* CTA Content placed completely below the image */}
        <div className="w-full py-16 px-8 text-center flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a384c] mb-6">
            Safar Shuru Karein
          </h2>
          <Link
            to="/alphabet"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[hsl(42,85%,58%)] px-8 py-4 text-base font-bold text-[hsl(220,50%,20%)] hover:brightness-105 transition-all shadow-xl hover:scale-105 active:scale-95"
          >
            Start Learning
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="section-navy py-12">
        <div className="container text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <BookOpen className="h-5 w-5 text-[hsl(42,85%,58%)]" />
            <span className="text-lg font-bold text-white">Quran Arabi Seekhein</span>
          </div>
          <p className="text-sm text-white/50 max-w-md mx-auto">
            Learn Arabic step-by-step from letters to sentences with our AI-powered tools.
          </p>
          <p className="mt-4 text-xs text-white/30 flex items-center justify-center gap-1">
            Made with <Heart className="h-3 w-3 text-[hsl(42,85%,58%)]" /> for Arabic learners
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
