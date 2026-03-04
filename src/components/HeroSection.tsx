import heroBanner from "@/assets/hero-banner.jpg";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Star } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBanner} alt="Islamic geometric pattern" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-background" />
      </div>

      <div className="container relative z-10 py-20 md:py-32 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 mb-6">
          <Star className="h-3.5 w-3.5 text-secondary" />
          <span className="text-xs font-medium text-primary-foreground/90">बिल्कुल शुरुआत से सीखें</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4 leading-tight">
          क़ुरआन समझने के लिए
          <br />
          <span className="arabic-text text-secondary text-5xl md:text-7xl lg:text-8xl">
            اللُّغَةُ الْعَرَبِيَّة
          </span>
          <br />
          अरबी भाषा सीखें
        </h1>

        <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8 hindi-text">
          हिंदी में अर्थ के साथ अरबी वर्णमाला, शब्दावली और क़ुरआनी व्याकरण सीखें।
          शुरुआत से क़ुरआन समझने तक का सफ़र।
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/alphabet"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-secondary px-8 py-3.5 text-sm font-semibold text-secondary-foreground shadow-lg hover:bg-secondary/90 transition-all hover:shadow-xl"
          >
            <BookOpen className="h-4 w-4" />
            अरबी वर्णमाला शुरू करें
          </Link>
          <Link
            to="/vocabulary"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 px-8 py-3.5 text-sm font-semibold text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/20 transition-all"
          >
            क़ुरआनी शब्द सीखें
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-6 max-w-md mx-auto">
          {[
            { num: "28", label: "अरबी अक्षर" },
            { num: "100+", label: "क़ुरआनी शब्द" },
            { num: "6", label: "पाठ" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-secondary">{stat.num}</div>
              <div className="text-xs text-primary-foreground/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
