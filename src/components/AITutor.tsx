import { useState } from "react";
import { getAIResponse } from "@/lib/gemini";
import { Send, Loader2, Bot, User, KeyRound } from "lucide-react";
import { toast } from "sonner";

export const AITutor = () => {
    const [messages, setMessages] = useState<{ role: "user" | "ai"; content: string }[]>([
        { role: "ai", content: "Assalamu alaikum! I am your AI Arabic Tutor. Ask me any question about Arabic grammar, vocabulary, or ask for example sentences!" }
    ]);
    const [input, setInput] = useState("");
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    const isKeyAvailable = Boolean(apiKey);
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = async () => {
        if (!input.trim() || !apiKey) return;

        const userMsg = input;
        setInput("");
        setMessages(prev => [...prev, { role: "user", content: userMsg }]);
        setIsLoading(true);

        try {
            // Build context from previous messages if needed, here we simplify to just prompt
            const response = await getAIResponse(userMsg, apiKey);
            if (response) {
                setMessages(prev => [...prev, { role: "ai", content: response }]);
            }
        } catch (error: any) {
            toast.error(error.message || "Failed to get AI response.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100dvh-200px)] md:h-[600px] border rounded-xl overflow-hidden bg-card text-foreground shadow-sm mt-6">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b bg-muted/50">
                <div className="flex items-center gap-2">
                    <Bot className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold">AI Assistant</h3>
                </div>
                {!isKeyAvailable && (
                    <span className="text-xs text-destructive flex items-center gap-1">
                        <KeyRound className="w-3 h-3" /> API Key Missing in .env.local
                    </span>
                )}
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                        {msg.role === "ai" && (
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <Bot className="w-4 h-4 text-primary" />
                            </div>
                        )}
                        <div className={`p-3 rounded-2xl max-w-[80%] whitespace-pre-wrap text-sm ${
              msg.role === "user" 
                ? "bg-primary text-primary-foreground rounded-tr-none" 
                : "bg-muted text-foreground rounded-tl-none border"
            }`}>
                            {msg.content}
                        </div>
                        {msg.role === "user" && (
                            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
                                <User className="w-4 h-4 text-foreground/70" />
                            </div>
                        )}
                    </div>
                ))}
                {isLoading && (
                    <div className="flex gap-3 justify-start">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <Bot className="w-4 h-4 text-primary" />
                        </div>
                        <div className="p-3 rounded-2xl bg-muted rounded-tl-none border flex items-center">
                            <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t bg-background">
                <form
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                    className="flex gap-2"
                >
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={isKeyAvailable ? "Ask a question..." : "Enter API key first..."}
                        disabled={!isKeyAvailable || isLoading}
                        className="flex-1 rounded-full border bg-muted/50 text-foreground px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || !isKeyAvailable || isLoading}
                        className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-50 transition-colors hover:bg-primary/90"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </form>
            </div>
        </div>
    );
};
