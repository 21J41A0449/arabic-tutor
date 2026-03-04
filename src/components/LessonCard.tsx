import { Lesson } from "@/data/arabicAlphabet";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const levelColors = {
  beginner: "bg-emerald-deep/10 text-primary",
  intermediate: "bg-secondary/20 text-secondary-foreground",
  advanced: "bg-accent/20 text-accent-foreground",
};

const levelLabels = {
  beginner: "शुरुआती",
  intermediate: "मध्यम",
  advanced: "उन्नत",
};

const LessonCard = ({ lesson }: { lesson: Lesson }) => {
  const linkTo = lesson.id === 1 ? "/alphabet" : lesson.id === 4 ? "/vocabulary" : "#";

  return (
    <Link
      to={linkTo}
      className="card-hover group block rounded-xl border bg-card p-6 shadow-sm"
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-3xl">{lesson.icon}</span>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${levelColors[lesson.level]}`}>
          {levelLabels[lesson.level]}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
        {lesson.hindiTitle}
      </h3>
      <p className="text-xs text-muted-foreground mb-1 font-medium">{lesson.title}</p>
      <p className="text-sm text-muted-foreground hindi-text mb-4">{lesson.description}</p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {lesson.topics.map((topic) => (
          <span key={topic} className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground hindi-text">
            {topic}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
        शुरू करें <ArrowRight className="h-3.5 w-3.5" />
      </div>
    </Link>
  );
};

export default LessonCard;
