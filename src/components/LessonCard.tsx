import { Lesson } from "@/data/arabicAlphabet";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const levelColors = {
  beginner: "bg-primary/10 text-primary border border-primary/20",
  intermediate: "bg-secondary/15 text-secondary-foreground border border-secondary/20",
  advanced: "bg-accent/15 text-accent-foreground border border-accent/20",
};

const levelLabels = {
  beginner: "Ibtidai",
  intermediate: "Darmiyani",
  advanced: "Ala",
};

const LessonCard = ({ lesson }: { lesson: Lesson }) => {
  const linkTo = lesson.id === 1 ? "/alphabet" : lesson.id === 4 ? "/vocabulary" : "#";

  return (
    <Link
      to={linkTo}
      className="group block rounded-2xl border bg-card p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex items-start justify-between mb-5">
        <span className="text-3xl">{lesson.icon}</span>
        <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${levelColors[lesson.level]}`}>
          {levelLabels[lesson.level]}
        </span>
      </div>

      <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors duration-200">
        {lesson.urduTitle}
      </h3>
      <p className="text-xs text-muted-foreground mb-1 font-medium">{lesson.title}</p>
      <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{lesson.description}</p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {lesson.topics.map((topic) => (
          <span key={topic} className="rounded-lg bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
            {topic}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-3 transition-all duration-300">
        Shuru Karein <ArrowRight className="h-4 w-4" />
      </div>
    </Link>
  );
};

export default LessonCard;
