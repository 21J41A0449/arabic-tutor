import { useState } from "react";
import { getAIResponse } from "@/lib/gemini";
import { Sparkles, Loader2, X } from "lucide-react";
import { toast } from "sonner";

interface AIExampleGeneratorProps {
    prompt: string;
    buttonLabel?: string;
    title?: string;
}

// Parse AI text into structured items
interface ParsedItem {
    arabic: string;
    transliteration: string;
    meaning: string;
    note?: string;
}

function parseAIResponse(text: string): ParsedItem[] {
    const items: ParsedItem[] = [];
    // Split by numbered lines (1. 2. 3. etc) or double newlines
    const blocks = text.split(/\n(?=\d+[\.\)]\s)/).filter(b => b.trim());

    for (const block of blocks) {
        const lines = block.split("\n").map(l => l.replace(/^\d+[\.\)]\s*/, "").trim()).filter(l => l);
        let arabic = "";
        let transliteration = "";
        let meaning = "";
        let note = "";

        for (const line of lines) {
            const cleanLine = line.replace(/\*\*/g, "").replace(/\*/g, "").trim();

            // Detect Arabic text (contains Arabic Unicode characters)
            const hasArabic = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(cleanLine);

            if (hasArabic && !arabic) {
                // Extract just the Arabic part
                const arabicMatch = cleanLine.match(/([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\s\u064B-\u065F\u0670]+)/);
                if (arabicMatch) {
                    arabic = arabicMatch[1].trim();
                    // If the rest of the line has non-Arabic text, that might be transliteration
                    const rest = cleanLine.replace(arabicMatch[1], "").replace(/^[\s\-–—:]+/, "").trim();
                    if (rest && !transliteration) transliteration = rest;
                } else {
                    arabic = cleanLine;
                }
            } else if (/transliterat/i.test(cleanLine) || /pronunciation/i.test(cleanLine)) {
                transliteration = cleanLine.replace(/^(transliteration|pronunciation)\s*[:=\-–]\s*/i, "").trim();
            } else if (/meaning/i.test(cleanLine) || /english/i.test(cleanLine) || /translation/i.test(cleanLine)) {
                meaning = cleanLine.replace(/^(meaning|english|english meaning|translation)\s*[:=\-–]\s*/i, "").trim();
            } else if (/note/i.test(cleanLine) || /tip/i.test(cleanLine) || /explanation/i.test(cleanLine)) {
                note = cleanLine.replace(/^(note|tip|explanation|grammar note)\s*[:=\-–]\s*/i, "").trim();
            } else if (!transliteration && !hasArabic && /^[A-Za-z]/.test(cleanLine) && cleanLine.length < 80) {
                transliteration = cleanLine;
            } else if (!meaning) {
                meaning = cleanLine;
            } else if (!note) {
                note = cleanLine;
            }
        }

        if (arabic || transliteration || meaning) {
            items.push({ arabic, transliteration, meaning, note: note || undefined });
        }
    }

    return items;
}

export const AIExampleGenerator = ({ prompt, buttonLabel = "Generate More Examples with AI", title = "AI Generated Examples" }: AIExampleGeneratorProps) => {
    const [result, setResult] = useState<string | null>(null);
    const [parsedItems, setParsedItems] = useState<ParsedItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const envKey = import.meta.env.VITE_GEMINI_API_KEY || "";
    const hasKey = Boolean(envKey);

    // Enhance the prompt to get structured output
    const enhancedPrompt = `${prompt}

IMPORTANT FORMAT INSTRUCTIONS:
For each example, use this EXACT format (number each item):

1. Arabic: [Arabic text in large clear script with diacritics]
Transliteration: [How to pronounce in English letters]
Meaning: [English meaning]
Note: [Any grammar note or usage tip]

2. Arabic: [next Arabic text]
Transliteration: [pronunciation]
Meaning: [meaning]
Note: [note]

Continue this pattern. Make the Arabic text complete with full diacritical marks (harakat). Each item must be on its own numbered line.`;

    const generate = async () => {
        if (!hasKey) {
            toast.error("API Key Missing in .env.local.");
            return;
        }
        setIsOpen(true);
        setIsLoading(true);
        setParsedItems([]);
        try {
            const response = await getAIResponse(enhancedPrompt, envKey);
            if (response) {
                setResult(response);
                const items = parseAIResponse(response);
                setParsedItems(items);
            } else {
                setResult("No response generated.");
            }
        } catch (err: any) {
            toast.error(err.message || "AI generation failed.");
            setResult(null);
        } finally {
            setIsLoading(false);
        }
    };

    const close = () => {
        setIsOpen(false);
        setResult(null);
        setParsedItems([]);
    };

    return (
        <div className="mt-6">
            <button
                onClick={generate}
                disabled={isLoading}
                className="group flex items-center gap-2 rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 hover:bg-primary/10 hover:border-primary/50 px-5 py-3 text-sm font-medium text-primary transition-all w-full justify-center disabled:opacity-50"
            >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 group-hover:scale-110 transition-transform" />}
                {isLoading ? "Generating..." : buttonLabel}
            </button>

            {isOpen && (
                <div className="mt-4 rounded-xl border bg-card shadow-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="flex items-center justify-between px-5 py-3 border-b bg-muted/50">
                        <div className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-primary" />
                            <span className="text-sm font-semibold">{title}</span>
                        </div>
                        <button onClick={close} className="p-1 rounded-md hover:bg-muted transition-colors">
                            <X className="w-4 h-4 text-muted-foreground" />
                        </button>
                    </div>
                    <div className="p-5">
                        {isLoading ? (
                            <div className="flex flex-col items-center gap-3 py-8 text-muted-foreground">
                                <Loader2 className="w-6 h-6 animate-spin text-primary" />
                                <span className="text-sm">AI is generating examples for you...</span>
                            </div>
                        ) : parsedItems.length > 0 ? (
                            <div className="grid sm:grid-cols-2 gap-3">
                                {parsedItems.map((item, i) => (
                                    <div key={i} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 border">
                                        <div className="min-w-0 w-full">
                                            {item.arabic && (
                                                <div className="arabic-text text-2xl md:text-3xl text-primary mb-2 leading-relaxed text-right" dir="rtl">
                                                    {item.arabic}
                                                </div>
                                            )}
                                            {item.transliteration && (
                                                <div className="text-sm font-semibold text-foreground">{item.transliteration}</div>
                                            )}
                                            {item.meaning && (
                                                <div className="text-sm text-muted-foreground mt-0.5">{item.meaning}</div>
                                            )}
                                            {item.note && (
                                                <div className="text-xs text-primary/80 mt-2 italic bg-primary/5 rounded px-2 py-1">{item.note}</div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : result ? (
                            /* Fallback: render as styled text with better Arabic handling */
                            <div className="space-y-4 ai-content">
                                {result.split("\n").map((line, i) => {
                                    const trimmed = line.trim();
                                    if (!trimmed) return null;
                                    const hasArabic = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(trimmed);
                                    if (hasArabic) {
                                        return (
                                            <div key={i} className="arabic-text text-2xl md:text-3xl text-primary leading-relaxed text-right py-1" dir="rtl">
                                                {trimmed.replace(/\*\*/g, "").replace(/\*/g, "")}
                                            </div>
                                        );
                                    }
                                    const isBold = trimmed.startsWith("**") || /^\d+[\.\)]/.test(trimmed);
                                    return (
                                        <div key={i} className={`text-sm leading-relaxed ${isBold ? "font-semibold text-foreground mt-3" : "text-muted-foreground"}`}>
                                            {trimmed.replace(/\*\*/g, "").replace(/\*/g, "")}
                                        </div>
                                    );
                                })}
                            </div>
                        ) : null}
                    </div>
                    {!isLoading && result && (
                        <div className="px-5 py-3 border-t bg-muted/30">
                            <button
                                onClick={generate}
                                className="text-xs text-primary hover:underline flex items-center gap-1"
                            >
                                <Sparkles className="w-3 h-3" /> Generate different examples
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
