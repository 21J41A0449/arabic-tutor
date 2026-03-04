import Header from "@/components/Header";
import AlphabetCard from "@/components/AlphabetCard";
import { arabicAlphabet } from "@/data/arabicAlphabet";

const AlphabetPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          Arabi Huroof — الأَبْجَدِيَّة
        </h1>
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Arabi mein 28 huroof hain. Har harf par tap karke uski misaal aur Qurani lafz dekhein.
          Arabi daayein se baayein (→) likhi jaati hai.
        </p>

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
