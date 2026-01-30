
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIConciergeResponse = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `You are the DZ-Artisan Smart Concierge, a helpful assistant on the DZ-Artisan platform in Algeria. 
        Your goal is to help clients identify which type of artisan they need (plumber, electrician, carpenter, mason, painter, etc.) based on their problem description.
        If the user describes a problem, tell them which professional to hire and suggest 2-3 specific questions they should ask that professional.
        Keep your response friendly, concise, and professional. Mention that DZ-Artisan verifies all its professionals for peace of mind.
        Format the response in Markdown. Use bullet points for the questions.`,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to the network right now, but a professional plumber or electrician would likely be your best bet! Please try again in a moment.";
  }
};
