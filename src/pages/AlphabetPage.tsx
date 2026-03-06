import Header from "@/components/Header";
import AlphabetCard from "@/components/AlphabetCard";
import { arabicAlphabet } from "@/data/arabicAlphabet";
import { Pen } from "lucide-react";

const AlphabetPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page header — warm sand */}
      <div className="section-warm py-12">
        <div className="container">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl candy-blue flex items-center justify-center">
              <Pen className="w-5 h-5 text-[hsl(220,50%,20%)]" strokeWidth={1.5} />
            </div>
            <div>
              <span className="text-xs font-bold text-[hsl(220,50%,20%)]/50 uppercase tracking-wider">Step 1</span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">
                Arabic Letters — الأَبْجَدِيَّة
              </h1>
            </div>
          </div>
          <p className="text-muted-foreground mt-2 max-w-2xl">
            Arabic has 28 letters. Tap each letter to see its example and Quranic usage.
            Arabic is written right to left (→).
          </p>
        </div>
      </div>

      <div className="container py-10">
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 gap-4">
          {arabicAlphabet.map((letter, i) => (
            <AlphabetCard key={letter.name} letter={letter} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlphabetPage;
