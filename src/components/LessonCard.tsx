import { Lesson } from "@/data/arabicAlphabet";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Assign consistent candy colors based on lesson ID
const getCandyColor = (id: number) => {
  const colors = ["candy-blue", "candy-yellow", "candy-orange", "candy-teal", "candy-pink", "candy-mint"];
  return colors[(id - 1) % colors.length];
};

const LessonCard = ({ lesson }: { lesson: Lesson }) => {
  const linkTo = `/lesson/${lesson.id}`;
  const cardColor = lesson.id === 99 ? "candy-orange" : getCandyColor(lesson.id);

  return (
    <Link
      to={linkTo}
      className={`candy-card ${cardColor} flex flex-col group block`}
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-4xl filter drop-shadow-sm">{lesson.icon}</span>
        <span className="pill-badge text-[hsl(220,50%,20%)]/80 capitalize">
          Level: {lesson.level}
        </span>
      </div>

      <h3 className="text-xl font-extrabold text-[hsl(220,50%,20%)] mb-1">
        {lesson.urduTitle}
      </h3>
      <p className="text-sm font-bold text-[hsl(220,50%,20%)]/60 mb-2">{lesson.title}</p>
      <p className="text-sm text-[hsl(220,50%,20%)]/80 mb-6 flex-1 leading-relaxed">{lesson.description}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {lesson.topics.map((topic) => (
          <span key={topic} className="rounded-lg bg-white/40 px-2.5 py-1 text-xs font-semibold text-[hsl(220,50%,20%)]">
            {topic}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-1.5 text-sm font-bold text-[hsl(220,50%,20%)] group-hover:gap-2.5 transition-all">
        Shuru Karein <ArrowRight className="h-4 w-4" />
      </div>
    </Link>
  );
};

export default LessonCard;
