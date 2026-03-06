import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Star } from "lucide-react";

const quranTextLinesRight = [
  "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  "سُورَةٌ أَنزَلْنَاهَا وَفَرَضْنَاهَا",
  "وَأَنزَلْنَا فِيهَا آيَاتٍ بَيِّنَاتٍ",
  "لَّعَلَّكُمْ تَذَكَّرُونَ",
  "الزَّانِيَةُ وَالزَّانِي فَاجْلِدُوا",
  "كُلَّ وَاحِدٍ مِّنْهُمَا مِائَةَ جَلْدَةٍ",
  "وَلَا تَأْخُذْكُم بِهِمَا رَأْفَةٌ",
  "فِي دِينِ اللَّهِ إِن كُنتُمْ تُؤْمِنُونَ",
  "بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۖ وَلْيَشْهَدْ",
  "عَذَابَهُمَا طَائِفَةٌ مِّنَ الْمُؤْمِنِينَ",
  "الزَّانِي لَا يَنكِحُ إِلَّا زَانِيَةً"
];

const quranTextLinesLeft = [
  "مُشْرِكَةً وَالزَّانِيَةُ لَا يَنكِحُهَا",
  "إِلَّا زَانٍ أَوْ مُشْرِكٌ ۚ وَحُرِّمَ",
  "ذَٰلِكَ عَلَى الْمُؤْمِنِينَ",
  "وَالَّذِينَ يَرْمُونَ الْمُحْصَنَاتِ ثُمَّ",
  "لَمْ يَأْتُوا بِأَرْبَعَةِ شُهَدَاءَ",
  "فَاجْلِدُوهُمْ ثَمَانِينَ جَلْدَةً وَلَا",
  "تَقْبَلُوا لَهُمْ شَهَادَةً أَبَدًا ۚ",
  "وَأُولَٰئِكَ هُمُ الْفَاسِقُونَ",
  "إِلَّا الَّذِينَ تَابُوا مِن بَعْدِ",
  "ذَٰلِكَ وَأَصْلَحُوا فَإِنَّ اللَّهَ",
  "غَفُورٌ رَّحِيمٌ"
];

const PageContentLeft = () => (
  <div className="w-full h-full p-2 relative flex flex-col items-center bg-[#f9fafb]">
    <div className="absolute inset-1 border border-[hsl(45,80%,60%)]/30 rounded-md mr-1 border-r-0" />
    <div className="absolute inset-2 border-[1.5px] border-[hsl(45,80%,60%)]/20 rounded-sm mr-1 border-r-0" />

    <div className="w-full text-center mt-1 border-b border-[hsl(45,80%,50%)]/20 pb-1 mb-1.5">
      <span className="arabic-text text-sm font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#d97706] to-[#ca8a04]">الجزء ١٨</span>
    </div>

    <div className="flex flex-col gap-[3px] w-[90%] items-center mt-1">
      {quranTextLinesLeft.map((line, i) => (
        <span key={i} className="arabic-text text-[10px] leading-tight text-slate-700/80 text-center w-full block">
          {line}
        </span>
      ))}
    </div>

    <div className="absolute top-1.5 left-1.5 w-1 h-1 rounded-full bg-[hsl(45,80%,50%)]/70" />
    <div className="absolute bottom-1.5 left-1.5 w-1 h-1 rounded-full bg-[hsl(45,80%,50%)]/70" />
  </div>
);

const PageContentRight = () => (
  <div className="w-full h-full p-2 relative flex flex-col items-center bg-white">
    <div className="absolute inset-1 border border-[hsl(45,80%,60%)]/30 rounded-md ml-1 border-l-0" />
    <div className="absolute inset-2 border-[1.5px] border-[hsl(45,80%,60%)]/20 rounded-sm ml-1 border-l-0" />

    <div className="w-full text-center mt-1 border-b border-[hsl(45,80%,50%)]/20 pb-1 mb-1.5">
      <span className="arabic-text text-sm font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#d97706] to-[#ca8a04]">سُورَةُ النُّور</span>
    </div>

    <div className="flex flex-col gap-[3px] w-[90%] items-center mt-1">
      {quranTextLinesRight.map((line, i) => (
        <span key={i} className="arabic-text text-[10px] leading-tight text-slate-700/80 text-center w-full block">
          {line}
        </span>
      ))}
    </div>

    <div className="absolute top-1.5 right-1.5 w-1 h-1 rounded-full bg-[hsl(45,80%,50%)]/70" />
    <div className="absolute bottom-1.5 right-1.5 w-1 h-1 rounded-full bg-[hsl(45,80%,50%)]/70" />
  </div>
);

const TurnablePage = ({ num, z, delayOut, delayIn }: { num: number, z: number, delayOut: string, delayIn: string }) => (
  <div
    className={`absolute right-1/2 left-[2%] top-[2%] bottom-[2%] rounded-l-lg origin-right preserve-3d page-turn page-${num} border-l border-black/5`}
    style={{
      '--zBase': `${z}px`,
      '--delay-out': delayOut,
      '--delay-in': delayIn
    } as React.CSSProperties}
  >
    <div className="absolute inset-0 backface-hidden rounded-l-lg overflow-hidden bg-white shadow-[-1px_0_3px_rgba(0,0,0,0.05)] border-y border-[hsl(45,80%,50%)]/10">
      <PageContentLeft />
    </div>
    <div className="absolute inset-0 backface-hidden rounded-r-lg overflow-hidden bg-[#fefce8] border-y border-[hsl(45,80%,50%)]/10" style={{ transform: 'rotateY(180deg)' }}>
      <PageContentRight />
    </div>
  </div>
);

const InteractiveQuran3D = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img 
        src="/quran_illustration-removebgw.png" 
        alt="Arabic Learning Journey" 
        className="w-full h-auto object-cover max-h-[550px] drop-shadow-2xl"
      />
    </div>
  );
};

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(175 45% 85%) 0%, hsl(35 55% 90%) 50%, hsl(28 70% 88%) 100%)" }}>
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20" style={{ background: "hsl(207 75% 72%)", transform: "translate(40%, -40%)" }} />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-15" style={{ background: "hsl(45 80% 68%)", transform: "translate(-30%, 30%)" }} />

      <div className="container relative z-10 py-16 md:py-24 lg:py-28">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left — Text */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/40 backdrop-blur-sm px-5 py-2 mb-6 shadow-sm border border-white/50">
              <Star className="h-4 w-4 text-[hsl(220,50%,20%)]" />
              <span className="text-sm font-semibold text-[hsl(220,50%,20%)]">Bilkul shuru se seekhein</span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-[hsl(220,50%,20%)] mb-4 leading-[1.2] tracking-tight">
              Quran samajhne ke liye
            </h1>

            {/* Arabic Text Box with generous spacing to avoid overlap */}
            <div className="py-6 my-2">
              <span className="arabic-text text-4xl md:text-5xl lg:text-6xl leading-loose" style={{ color: "hsl(220 50% 20%)", opacity: 0.6 }}>
                اللُّغَةُ الْعَرَبِيَّة
              </span>
            </div>

            <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-[hsl(220,50%,20%)] mb-6 tracking-tight">
              Arabi Zabaan Seekhein
            </h2>

            <p className="text-sm md:text-base text-[hsl(220,50%,20%)]/70 max-w-md mb-8 leading-relaxed font-medium">
              Roman Urdu mein matlab ke saath Arabi huroof, alfaaz aur Qurani grammar seekhein. Shuru se Quran samajhne tak ka safar.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/alphabet"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[hsl(42,85%,58%)] px-7 py-3.5 text-sm font-bold text-[hsl(220,50%,20%)] hover:brightness-105 transition-all hover:scale-[1.03] active:scale-[0.98] shadow-sm"
              >
                <BookOpen className="h-4 w-4" />
                Arabi Huroof Shuru Karein
              </Link>
              <Link
                to="/quran"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[hsl(220,50%,20%)] px-7 py-3.5 text-sm font-bold text-white hover:bg-[hsl(220,50%,25%)] transition-all hover:scale-[1.03] active:scale-[0.98] shadow-sm"
              >
                Quran Explorer
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right — Custom Animated SVG Quran */}
          <div className="hidden md:flex justify-center items-center relative h-full">
            <InteractiveQuran3D />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
