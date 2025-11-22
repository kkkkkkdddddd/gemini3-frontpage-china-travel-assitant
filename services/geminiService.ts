import { GoogleGenAI, Type } from "@google/genai";
import { TravelPlan } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Schema for structured itinerary output
const itinerarySchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "A catchy title for the trip" },
    summary: { type: Type.STRING, description: "A brief summary of the trip experience" },
    totalBudget: { type: Type.NUMBER, description: "Estimated total cost in RMB per person excluding flights" },
    items: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.INTEGER },
          location: { type: Type.STRING },
          activity: { type: Type.STRING },
          costEstimate: { type: Type.NUMBER, description: "Cost for this activity/day in RMB" },
          description: { type: Type.STRING, description: "Short description of what to do" }
        },
        required: ["day", "location", "activity", "costEstimate", "description"]
      }
    }
  },
  required: ["title", "summary", "totalBudget", "items"]
};

export const generateTravelPlan = async (prompt: string): Promise<TravelPlan> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert Chinese tourism guide. Create a travel itinerary based on this request: "${prompt}". 
      Focus on authentic experiences, local food, and cultural landmarks. 
      Return the response in JSON format matching the schema.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: itinerarySchema,
        systemInstruction: "You are a helpful, knowledgeable travel assistant for China. You speak both English and Chinese, but output the JSON content primarily in the user's requested language or English if unspecified.",
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as TravelPlan;
    }
    throw new Error("No response text generated");
  } catch (error) {
    console.error("Gemini Plan Error:", error);
    throw error;
  }
};

export const editTravelPhoto = async (imageBase64: string, instruction: string): Promise<string> => {
  try {
    // Extract MIME type from the data URL or default to png
    const mimeMatch = imageBase64.match(/^data:(image\/[a-zA-Z+]+);base64,/);
    const mimeType = mimeMatch ? mimeMatch[1] : 'image/png';

    // Ensure base64 string doesn't have the prefix for the API call
    const base64Data = imageBase64.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          },
          {
            text: instruction
          }
        ]
      }
    });

    // Extract image from response
    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    
    throw new Error("No image generated in response");
  } catch (error) {
    console.error("Gemini Image Edit Error:", error);
    throw error;
  }
};