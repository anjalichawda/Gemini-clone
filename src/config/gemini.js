import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

async function runChat(prompt) {
  const timeout = 25000;
  try {
    const responsePromise = genAI.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Request timed out")), timeout)
    );
    const response = await Promise.race([responsePromise, timeoutPromise]);
    const text = response.candidates?.[0]?.content?.parts?.[0]?.text || "No response from AI.";
    console.log("Ai called with prompt", prompt);
    console.log("Ai responded with resp", text);  
    return text;
  } catch (error) {
    console.error("Gemini API error:", error);
    return "Sorry, the AI service is temporarily unavailable or too slow. Please try again later.";
  }
}

export default runChat;