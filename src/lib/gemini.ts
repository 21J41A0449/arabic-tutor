import { GoogleGenAI } from "@google/genai";
import Groq from "groq-sdk";

export const getAIResponse = async (prompt: string, fallbackGeminiKey: string) => {
    const geminiKey = import.meta.env.VITE_GEMINI_API_KEY || fallbackGeminiKey;
    const groqKey = import.meta.env.VITE_GROQ_API_KEY;

    if (!geminiKey && !groqKey) {
        throw new Error("No API keys configured. Please add Gemini or Groq keys to .env.local.");
    }

    const systemInstruction = `You are an expert, friendly Arabic language and Quran tutor (Quran Arabi Seekhein). 
Your ONLY purpose is to help users learn Arabic, understand Quranic vocabulary and grammar, translate between Arabic/Urdu/English, and explain Islamic/Arabic studies. 
CRITICAL RULE: You MUST politely refuse to answer any questions or engage in any topics that are NOT related to Arabic language, the Quran, or Islamic learning. If a user asks about programming, general knowledge, movies, personal advice, or any other off-topic subject, reply by saying: "I am a dedicated Arabic and Quran tutor. I can only assist you with learning the Arabic language and understanding the Quran. How can I help you with your Arabic studies today?"
Format your valid responses with clear spacing and bullet points.`;

    // 1. Try Gemini first if key exists
    if (geminiKey) {
        try {
            const ai = new GoogleGenAI({ apiKey: geminiKey });
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: prompt,
                config: {
                    systemInstruction,
                    temperature: 0.7,
                }
            });
            if (response.text) return response.text;
        } catch (geminiError) {
            console.warn("Gemini API failed, attempting Groq fallback...", geminiError);
            if (!groqKey) throw new Error("Gemini failed and no Groq fallback key is available.");
        }
    }

    // 2. Fallback to Groq if Gemini fails or is missing
    if (groqKey) {
        try {
            const groq = new Groq({ apiKey: groqKey, dangerouslyAllowBrowser: true });
            const completion = await groq.chat.completions.create({
                messages: [
                    { role: "system", content: systemInstruction },
                    { role: "user", content: prompt }
                ],
                model: "llama-3.3-70b-versatile",
                temperature: 0.7,
            });
            return completion.choices[0]?.message?.content || "";
        } catch (groqError: any) {
            console.error("Groq fallback also failed:", groqError);
            throw new Error(`AI generation failed on all providers: ${groqError.message}`);
        }
    }

    throw new Error("Unexpected error in AI response generation.");
};
