import { GoogleGenAI } from "@google/genai";

let ai: GoogleGenAI | null = null;

const getAI = () => {
  if (!ai) {
    if (!process.env.API_KEY) {
      console.warn("API Key not found. AI features will be disabled.");
      return null;
    }
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

export const generateHeroImage = async (): Promise<string | null> => {
  const genAI = getAI();
  if (!genAI) return null;

  try {
    const response = await genAI.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: 'A professional corporate photography shot of a clinical research consultant (woman with glasses, professional blazer) and a male colleague discussing documents at a modern glass table. Soft blue lighting, clean modern office background. High quality, photorealistic, trust-inspiring.'
          }
        ]
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating image:", error);
    return null;
  }
};

export const generateServiceIcon = async (title: string): Promise<string | null> => {
    const genAI = getAI();
    if (!genAI) return null;
  
    let prompt = `A 3D isometric vector icon illustration of ${title}. `;
    
    if (title.includes("Inspection")) {
        prompt += "Features a clipboard with a checklist and a blue shield with a checkmark. ";
    } else if (title.includes("Audit")) {
        prompt += "Features a magnifying glass analyzing a document with a checkmark. ";
    } else if (title.includes("Support") || title.includes("Investigator")) {
        prompt += "Features two hands shaking in agreement inside a circle. ";
    }

    prompt += "Professional corporate style, primary colors are deep blue (#0f2a44) and teal (#0891b2) and white. Clean white background, high quality, soft shadows, rounded shapes.";
  
    try {
      const response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: prompt }]
        }
      });
  
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
      return null;
    } catch (error) {
      console.error("Error generating icon:", error);
      return null;
    }
  };