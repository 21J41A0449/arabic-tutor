import Header from "@/components/Header";
import LessonCard from "@/components/LessonCard";
import { lessons } from "@/data/arabicAlphabet";
import { BookOpen } from "lucide-react";

const LessonsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page header — warm sand */}
      <div className="section-warm py-12">
        <div className="container">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl candy-purple flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-[hsl(220,50%,20%)]" strokeWidth={1.5} />
            </div>
            <div>
              <span className="text-xs font-bold text-[hsl(220,50%,20%)]/50 uppercase tracking-wider">Curriculum</span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">
                Course — الدُّرُوس
              </h1>
            </div>
          </div>
          <p className="text-muted-foreground mt-2 max-w-2xl">
            Shuru se Quran samajhne tak — har sabaq aapko ek qadam aage le jaayega. Follow the curriculum step by step.
          </p>
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="container py-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LessonsPage;
