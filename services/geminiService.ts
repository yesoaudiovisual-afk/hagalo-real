import { GoogleGenAI } from "@google/genai";
import { Project } from "../types";

// Note: In a real production app, ensure your API key is restricted or proxied.
// For this standalone demo, we assume the environment variable is available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateImpactStory = async (project: Project): Promise<string> => {
  try {
    const systemInstruction = `Actúa como un narrador conmovedor y urbano de Medellín. 
    Genera una historia corta y esperanzadora (máximo 60 palabras) sobre el efecto positivo 
    que una donación tendría en este proyecto específico. 
    Usa jerga local sutil ("parce", "barrio") pero comprensible.`;

    const prompt = `Describe el impacto de donar al proyecto: "${project.title} - ${project.description}".`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "No se pudo generar la historia en este momento.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Error al conectar con el narrador virtual.");
  }
};