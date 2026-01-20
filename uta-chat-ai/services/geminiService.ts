
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { UTA_SYSTEM_INSTRUCTION } from "../constants";
import { Message, GroundingChunk } from "../types";

export interface GeminiResponse {
  text: string;
  groundingChunks?: GroundingChunk[];
}

export class GeminiService {
  private ai: GoogleGenAI | null = null;

  private getAI() {
    if (!this.ai) {
      // No Netlify, configure a variável de ambiente API_KEY nas configurações do site
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
        throw new Error("API_KEY não encontrada. Certifique-se de configurá-la no painel do Netlify.");
      }
      this.ai = new GoogleGenAI({ apiKey });
    }
    return this.ai;
  }

  async sendMessage(history: Message[], newMessage: string): Promise<GeminiResponse> {
    const model = 'gemini-3-flash-preview';
    const ai = this.getAI();
    
    // Converte o histórico para o formato da API
    const contents = history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    contents.push({
      role: 'user',
      parts: [{ text: newMessage }]
    });

    try {
      const response: GenerateContentResponse = await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction: UTA_SYSTEM_INSTRUCTION,
          tools: [{ googleSearch: {} }],
          temperature: 0.9,
          topP: 0.95,
        },
      });

      const text = response.text || "Desculpa, deu um erro aqui... *faz carinha de choro*";
      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;

      return { text, groundingChunks };
    } catch (error) {
      console.error("Gemini Error:", error);
      return { 
        text: "Mds, parece que minha conexão com o palco falhou! *tenta consertar os cabos* Pode tentar de novo? Juro que não foi por querer! Hehe." 
      };
    }
  }
}

export const geminiService = new GeminiService();
