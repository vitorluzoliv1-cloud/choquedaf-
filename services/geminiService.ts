
import { GoogleGenAI, Type } from "@google/genai";
import { DailyReflection } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getDailyReflection = async (theme: string = "graça"): Promise<DailyReflection> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Gere um versículo bíblico e uma breve reflexão de 3 parágrafos sobre o tema: ${theme}. Responda em formato JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          verse: { type: Type.STRING, description: "O texto do versículo bíblico" },
          reference: { type: Type.STRING, description: "A referência bíblica (Ex: João 3:16)" },
          reflection: { type: Type.STRING, description: "Uma reflexão curta e inspiradora" }
        },
        required: ["verse", "reference", "reflection"]
      }
    }
  });

  try {
    return JSON.parse(response.text || '{}') as DailyReflection;
  } catch (error) {
    console.error("Erro ao processar resposta do Gemini:", error);
    return {
      verse: "Porque pela graça sois salvos, por meio da fé; e isto não vem de vós, é dom de Deus.",
      reference: "Efésios 2:8",
      reflection: "A graça de Deus é o presente imerecido que transforma nossas vidas e nos dá uma nova esperança todos os dias."
    };
  }
};
