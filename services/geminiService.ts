import { GoogleGenAI, Type } from "@google/genai";
import { MedicalSystem, StandardizedTerm } from "../types";

// Initialize Gemini Client
// IMPORTANT: Ensure process.env.API_KEY is available in the runtime
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_FAST = 'gemini-2.5-flash';
const MODEL_SMART = 'gemini-2.5-flash'; // Using flash for responsiveness, Pro could be used for deep analysis

/**
 * Standardizes medical notes into WHO TM codes or ICD-11 using Gemini.
 */
export const standardizeNotes = async (notes: string, system: MedicalSystem): Promise<StandardizedTerm[]> => {
  try {
    const prompt = `
      You are a medical coding expert specialized in integrative medicine.
      Analyze the following clinical notes from a ${system} practitioner.
      Identify key medical terms (symptoms, diagnoses, treatments, herbs).
      Map them to the closest WHO Traditional Medicine (TM) codes (for traditional terms) or ICD-11 codes (for modern terms).
      If a specific code isn't found, provide the most standard English medical terminology.
      
      Clinical Notes: "${notes}"
    `;

    const response = await ai.models.generateContent({
      model: MODEL_FAST,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              originalTerm: { type: Type.STRING },
              standardizedCode: { type: Type.STRING, description: "WHO TM Code or ICD-11" },
              standardizedTerm: { type: Type.STRING },
              confidence: { type: Type.NUMBER, description: "0.0 to 1.0" },
              category: { type: Type.STRING, enum: ["Disease", "Symptom", "Treatment", "Herb/Drug"] }
            },
            required: ["originalTerm", "standardizedTerm", "category"]
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as StandardizedTerm[];
    }
    return [];
  } catch (error) {
    console.error("Error standardizing notes:", error);
    return [];
  }
};

/**
 * AI-Powered Heritage Remedy Recommender Chat
 */
export const getRemedyAdvice = async (history: {role: string, parts: {text: string}[]}[], message: string, contextData?: string) => {
  try {
    const systemInstruction = `
      You are the MediBridge Heritage Remedy Recommender.
      Your goal is to blend modern diagnostics with traditional wisdom (Ayurveda, TCM, Homeopathy, Unani).
      
      1. Suggest evidence-backed therapies from multiple systems based on the user's query.
      2. Highlight potential synergies or contraindications between modern drugs and traditional herbs.
      3. Always include a disclaimer that you are an AI assistant and this is not medical advice.
      
      ${contextData ? `Current Patient Context: ${contextData}` : ''}
    `;

    const chat = ai.chats.create({
      model: MODEL_SMART,
      config: {
        systemInstruction: systemInstruction,
      },
      history: history
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat error:", error);
    return "I apologize, but I am currently unable to process your request due to a connection issue.";
  }
};

/**
 * Generate insights for the dashboard
 */
export const generateHealthTrends = async (cases: any[]) => {
    // Simulated trend generation - in a real app, we would send aggregated data
    // For this demo, we return a static mock or simple generated string because sending huge JSON to LLM can be costly/slow for a demo
    return "Analysis indicates a rising correlation between seasonal allergies and Vata imbalance in the northern region. Integrative protocols combining antihistamines with local honey and Turmeric show 15% faster recovery rates.";
}
