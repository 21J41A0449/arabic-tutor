import Header from "@/components/Header";
import LessonCard from "@/components/LessonCard";
import { lessons } from "@/data/arabicAlphabet";

const LessonsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          पाठ्यक्रम — الدُّرُوس
        </h1>
        <p className="text-muted-foreground hindi-text mb-8 max-w-2xl">
          शुरुआत से क़ुरआन समझने तक — हर पाठ आपको एक कदम आगे ले जाएगा।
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
