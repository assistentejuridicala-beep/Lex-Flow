
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const summarizeLegalDoc = async (text: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analise e resuma os pontos principais deste documento jurídico ou movimentação processual. Identifique prazos, decisões e ações necessárias para o advogado: \n\n${text}`,
    config: {
      temperature: 0.2,
      systemInstruction: "Você é um assistente jurídico sênior especializado em direito brasileiro. Seu objetivo é ser conciso, preciso e destacar prazos fatais."
    }
  });
  return response.text || "Não foi possível processar o documento.";
};

export const draftPetition = async (clientData: string, request: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Escreva um rascunho de petição inicial baseado nos seguintes dados do cliente: ${clientData}. Pedido específico: ${request}. Use um tom formal e jurídico adequado ao Brasil.`,
    config: {
      temperature: 0.7,
      systemInstruction: "Você é um advogado especialista em redação jurídica. Siga as normas da ABNT e do CPC/2015."
    }
  });
  return response.text || "Erro ao gerar petição.";
};

export const analyzeCaseProbability = async (caseDetails: string): Promise<any> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analise as chances de êxito para o seguinte caso jurídico: ${caseDetails}. Retorne um JSON com os campos 'probability' (0-100), 'risks' (array de strings) e 'strategy' (string).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          probability: { type: Type.NUMBER },
          risks: { type: Type.ARRAY, items: { type: Type.STRING } },
          strategy: { type: Type.STRING }
        },
        required: ["probability", "risks", "strategy"]
      }
    }
  });
  return JSON.parse(response.text || "{}");
};
