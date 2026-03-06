import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AlphabetPage from "./pages/AlphabetPage";
import VocabularyPage from "./pages/VocabularyPage";
import SentencesPage from "./pages/SentencesPage";
import AITutorPage from "./pages/AITutorPage";
import LessonsPage from "./pages/LessonsPage";
import LessonDetailPage from "./pages/LessonDetailPage";
import QuranExplorerPage from "./pages/QuranExplorerPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/alphabet" element={<AlphabetPage />} />
          <Route path="/vocabulary" element={<VocabularyPage />} />
          <Route path="/sentences" element={<SentencesPage />} />
          <Route path="/ai-tutor" element={<AITutorPage />} />
          <Route path="/lessons" element={<LessonsPage />} />
          <Route path="/lesson/:id" element={<LessonDetailPage />} />
          <Route path="/quran" element={<QuranExplorerPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
