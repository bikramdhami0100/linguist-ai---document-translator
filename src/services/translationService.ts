import { GoogleGenAI } from "@google/genai";
import { TranslationResult } from "../types";

const MAX_CHARS = 2000;

export async function translateText(
  text: string,
  targetLangCode: string,
  targetLangName: string
): Promise<TranslationResult> {
  const isTruncated = text.length > MAX_CHARS;
  const textToTranslate = isTruncated ? text.substring(0, MAX_CHARS) : text;

  // Try Gemini first
  try {
    const geminiResult = await translateWithGemini(textToTranslate, targetLangCode, targetLangName);
    return {
      text: geminiResult,
      service: 'gemini',
      isTruncated
    };
  } catch (error) {
    console.warn("Gemini translation failed, falling back to MyMemory:", error);
    
    // Fallback to MyMemory
    try {
      const myMemoryResult = await translateWithMyMemory(textToTranslate, targetLangCode);
      return {
        text: myMemoryResult,
        service: 'mymemory',
        isTruncated
      };
    } catch (fallbackError) {
      console.error("All translation services failed:", fallbackError);
      throw new Error("Translation failed. Please check your internet connection or try again later.");
    }
  }
}

async function translateWithGemini(
  text: string,
  targetLangCode: string,
  targetLangName: string
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("Gemini API key is missing");
  }

  const ai = new GoogleGenAI({ apiKey });
  const model = "gemini-3.1-flash-lite-preview"; // Fast and efficient for translation

  const prompt = `Translate the following text to ${targetLangName} (${targetLangCode}). 
Return ONLY the translated text without any explanations or additional notes.

Text to translate:
${text}`;

  const response = await ai.models.generateContent({
    model,
    contents: [{ parts: [{ text: prompt }] }],
  });

  const translated = response.text;
  if (!translated) throw new Error("Empty response from Gemini");
  
  return translated.trim();
}

async function translateWithMyMemory(
  text: string,
  targetLangCode: string
): Promise<string> {
  // MyMemory API: https://api.mymemory.translated.net/get?q={text}&langpair=auto|{lang}
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=auto|${targetLangCode}`;
  
  const response = await fetch(url);
  if (!response.ok) throw new Error("MyMemory API request failed");
  
  const data = await response.json();
  if (data.responseStatus !== 200) {
    throw new Error(data.responseDetails || "MyMemory translation failed");
  }
  
  return data.responseData.translatedText;
}
