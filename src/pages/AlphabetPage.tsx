import Header from "@/components/Header";
import AlphabetCard from "@/components/AlphabetCard";
import { arabicAlphabet } from "@/data/arabicAlphabet";

const AlphabetPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          अरबी वर्णमाला — الأَبْجَدِيَّة
        </h1>
        <p className="text-muted-foreground hindi-text mb-8 max-w-2xl">
          अरबी में 28 अक्षर हैं। हर अक्षर पर टैप करके उसका उदाहरण और क़ुरआनी शब्द देखें।
          अरबी दाएं से बाएं (→) लिखी जाती है।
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
