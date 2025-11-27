import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { GEMINI_SYSTEM_INSTRUCTION } from "../constants";

// Helper to check if API key exists to avoid runtime crashes if not set
const getApiKey = (): string | undefined => {
  return process.env.API_KEY;
};

let ai: GoogleGenAI | null = null;
let chatSession: Chat | null = null;

export const initializeChat = async () => {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.warn("API Key not found. Chat functionality will be disabled.");
    return;
  }

  ai = new GoogleGenAI({ apiKey });
  
  try {
    chatSession = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: GEMINI_SYSTEM_INSTRUCTION,
        },
    });
  } catch (error) {
      console.error("Failed to initialize chat session", error);
  }
};

export const sendMessage = async (message: string): Promise<string> => {
  if (!chatSession) {
    if (!getApiKey()) return "I'm sorry, my AI brain is currently offline (Missing API Key).";
    await initializeChat(); // Try to lazy load
    if (!chatSession) return "I'm having trouble connecting to the network right now. Please try again later.";
  }

  try {
    const response: GenerateContentResponse = await chatSession!.sendMessage({ message });
    return response.text || "I processed that, but I'm not sure what to say.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I encountered a glitch in the matrix. Could you rephrase that?";
  }
};
