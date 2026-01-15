
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getSoftwareConsultation = async (query: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are a specialist in AI software. Help the user find the best tool or answer their tech questions about our marketplace.
    User query: ${query}
    
    Maintain a futuristic, expert, and professional tone.`,
    config: {
      temperature: 0.7,
      topP: 0.95,
      maxOutputTokens: 500,
    }
  });

  return response.text;
};

export const analyzeSoftwareListing = async (description: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this software description for a marketplace listing and suggest a catchy title and category (LLM, Vision, Agentic, Developer, Creative).
    Description: ${description}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          category: { type: Type.STRING },
          pros: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["title", "category", "pros"]
      }
    }
  });

  return JSON.parse(response.text);
};
