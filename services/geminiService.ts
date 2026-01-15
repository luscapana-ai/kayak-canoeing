import { GoogleGenAI, Type } from "@google/genai";
import { EncyclopediaEntry, GroundingSource, QuizQuestion, TripPlan } from "../types";

const apiKey = process.env.API_KEY || ''; // Ensure this is available in your env
const ai = new GoogleGenAI({ apiKey });

export const generateEncyclopediaTopic = async (topic: string): Promise<EncyclopediaEntry> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a comprehensive yet concise encyclopedia entry about "${topic}" related to kayaking or canoeing. 
      Structure the response as JSON with 'title', 'content' (use markdown for headers and lists), and 'tags' (array of strings).
      Ensure the tone is educational and authoritative.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING },
            tags: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            }
          },
          required: ["title", "content", "tags"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as EncyclopediaEntry;
  } catch (error) {
    console.error("Error generating encyclopedia entry:", error);
    throw error;
  }
};

export const fetchLatestNews = async (): Promise<{ text: string; sources: GroundingSource[] }> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview', 
      contents: "What are the latest significant news, trends, or events in the world of kayaking, canoeing, and whitewater sports from the last month? Summarize the top 3 stories.",
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const text = response.text || "Unable to fetch news at this time.";
    
    // Extract grounding sources
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = chunks
      .filter((chunk: any) => chunk.web?.uri && chunk.web?.title)
      .map((chunk: any) => ({
        title: chunk.web.title,
        uri: chunk.web.uri
      }));

    // Deduplicate sources by URI
    const uniqueSources = Array.from(new Map(sources.map(s => [s.uri, s])).values());

    return { text, sources: uniqueSources };
  } catch (error) {
    console.error("Error fetching news:", error);
    return { text: "Failed to load latest news. Please try again later.", sources: [] };
  }
};

export const optimizeProductDescription = async (rawDescription: string, itemType: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Rewrite the following rough description for a used ${itemType} to make it sound professional and appealing to buyers on a marketplace. Keep it under 50 words.
      
      Raw Description: "${rawDescription}"`
    });
    return response.text || rawDescription;
  } catch (error) {
    return rawDescription;
  }
};

export const generateTriviaQuestion = async (): Promise<QuizQuestion> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a fun and interesting multiple-choice trivia question about kayaking, canoeing, rafting, or river safety.
      Return JSON with:
      - question (string)
      - options (array of 4 strings)
      - correctAnswerIndex (number, 0-3)
      - explanation (string, short fact explaining the answer)`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctAnswerIndex: { type: Type.INTEGER },
            explanation: { type: Type.STRING }
          },
          required: ["question", "options", "correctAnswerIndex", "explanation"]
        }
      }
    });

    return JSON.parse(response.text!) as QuizQuestion;
  } catch (error) {
    console.error("Error generating trivia:", error);
    throw error;
  }
};

export const generateTripPlan = async (destination: string, days: number, type: string): Promise<TripPlan> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Create a detailed trip itinerary and packing list for a ${days}-day ${type} trip to ${destination}.
      Return JSON with:
      - tripTitle (string, creative name)
      - summary (string, brief overview)
      - itinerary (array of objects with 'day' (number), 'title' (string), 'activities' (array of strings))
      - packingList (array of objects with 'category' (string), 'items' (array of strings))`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tripTitle: { type: Type.STRING },
            summary: { type: Type.STRING },
            itinerary: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  activities: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            },
            packingList: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  items: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            }
          },
          required: ["tripTitle", "summary", "itinerary", "packingList"]
        }
      }
    });

    return JSON.parse(response.text!) as TripPlan;
  } catch (error) {
    console.error("Error generating trip plan:", error);
    throw error;
  }
};