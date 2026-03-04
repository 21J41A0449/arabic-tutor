import { ArabicLetter } from "@/data/arabicAlphabet";
import { useState } from "react";

interface AlphabetCardProps {
  letter: ArabicLetter;
  index: number;
}

const AlphabetCard = ({ letter, index }: AlphabetCardProps) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="card-hover cursor-pointer perspective-1000"
      onClick={() => setFlipped(!flipped)}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className={`relative transition-transform duration-500 ${flipped ? "[transform:rotateY(180deg)]" : ""}`} style={{ transformStyle: "preserve-3d" }}>
        {/* Front */}
        <div className="rounded-xl border bg-card p-5 text-center shadow-sm" style={{ backfaceVisibility: "hidden" }}>
          <div className="arabic-text text-5xl md:text-6xl text-primary mb-3 leading-none">
            {letter.letter}
          </div>
          <div className="text-sm font-semibold text-foreground">{letter.name}</div>
          <div className="text-xs text-muted-foreground hindi-text">{letter.hindiName}</div>
          <div className="mt-2 inline-block rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
            {letter.hindiSound}
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-xl border bg-primary p-5 text-center text-primary-foreground shadow-sm [transform:rotateY(180deg)]"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="arabic-text text-3xl mb-2">{letter.example}</div>
          <div className="text-sm font-medium hindi-text">{letter.exampleMeaning}</div>
          <div className="mt-2 text-xs text-primary-foreground/70">
            "{letter.transliteration}" — {letter.hindiSound}
          </div>
          <div className="mt-3 text-[10px] text-primary-foreground/50">टैप करें वापस जाने के लिए</div>
        </div>
      </div>
    </div>
  );
};

export default AlphabetCard;
