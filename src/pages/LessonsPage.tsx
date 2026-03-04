import Header from "@/components/Header";
import LessonCard from "@/components/LessonCard";
import { lessons } from "@/data/arabicAlphabet";

const LessonsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          Nisaab — الدُّرُوس
        </h1>
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Shuru se Quran samajhne tak — har sabaq aapko ek qadam aage le jaayega.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LessonsPage;
