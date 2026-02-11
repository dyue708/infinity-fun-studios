import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedIdea } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateGameConcept = async (keywords: string): Promise<GeneratedIdea> => {
  try {
    const modelId = "gemini-3-flash-preview";
    
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `Generate a unique, creative video game concept based on these keywords: "${keywords}". 
      The concept should be suitable for an indie game studio known for fun and quirky games.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A catchy title for the game" },
            genre: { type: Type.STRING, description: "The genre of the game" },
            gameplay: { type: Type.STRING, description: "A 2-sentence summary of the core gameplay loop" },
            visualStyle: { type: Type.STRING, description: "Description of the art style" }
          },
          required: ["title", "genre", "gameplay", "visualStyle"],
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as GeneratedIdea;
    }
    
    throw new Error("No response text generated");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};