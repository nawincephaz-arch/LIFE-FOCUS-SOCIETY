
import { GoogleGenAI } from "@google/genai";

// Initialize the GoogleGenAI client using process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDailyReflection = async (theme: string = "Faith and Hope") => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a calm, brief (50-word) Christian reflection or prayer based on the theme: ${theme}. Format it for a mobile app dashboard.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The Lord is my shepherd; I shall not want. He makes me lie down in green pastures. He leads me beside still waters.";
  }
};

export const getSpiritualGuidance = async (question: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As a gentle Christian spiritual mentor, provide a brief, supportive, and biblically-grounded response to this question or concern: "${question}". Keep it compassionate and concise.`,
    });
    return response.text;
  } catch (error) {
    return "I'm here to listen and pray with you. God's grace is sufficient for all your needs.";
  }
};
