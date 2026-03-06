import Header from "@/components/Header";
import { AITutor } from "@/components/AITutor";
import { Bot } from "lucide-react";

const AITutorPage = () => {
    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Page header — warm sand */}
            <div className="section-warm py-12">
                <div className="container max-w-4xl">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 rounded-2xl candy-pink flex items-center justify-center">
                            <Bot className="w-5 h-5 text-[hsl(220,50%,20%)]" strokeWidth={1.5} />
                        </div>
                        <div>
                            <span className="text-xs font-bold text-[hsl(220,50%,20%)]/50 uppercase tracking-wider">AI-Powered</span>
                            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">
                                AI Arabic Tutor
                            </h1>
                        </div>
                    </div>
                    <p className="text-muted-foreground mt-2 max-w-2xl">
                        Have questions? Need more examples? Practice your Arabic with our AI tutor powered by Google Gemini.
                    </p>
                </div>
            </div>

            <div className="container py-10 max-w-4xl">
                <AITutor />
            </div>
        </div>
    );
};

export default AITutorPage;
