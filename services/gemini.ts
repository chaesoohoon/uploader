
import { GoogleGenAI, Type } from "@google/genai";
import { SEOSuggestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const optimizeMetadata = async (
  filename: string, 
  userNotes: string = ""
): Promise<SEOSuggestion> => {
  const model = ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this video file name: "${filename}". 
               User context: "${userNotes}". 
               Generate 3 high-performance, SEO-optimized YouTube titles, 
               a comprehensive description with timestamps placeholders and relevant hashtags, 
               and 15 highly relevant search tags. 
               Focus on high CTR and search discoverability.`,
    config: {
      systemInstruction: "You are a world-class YouTube SEO expert. Your goal is to maximize views and retention through metadata.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "The best optimized title" },
          description: { type: Type.STRING, description: "The full SEO description" },
          tags: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of 15 relevant tags"
          },
          justification: { type: Type.STRING, description: "Why this works for SEO" }
        },
        required: ["title", "description", "tags", "justification"]
      }
    }
  });

  const response = await model;
  return JSON.parse(response.text || '{}') as SEOSuggestion;
};
