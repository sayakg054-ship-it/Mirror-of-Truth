
import { GoogleGenAI, Type } from "@google/genai";
import { StrengthCluster } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const internalizeCompliment = async (complimentText: string, userName: string): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user's name is ${userName}. Help them "internalize" this compliment: "${complimentText}". 
    Biologically, humans ignore the 1% of positive feedback. 
    Write a short, powerful, 3-step cognitive processing prompt. 
    1. Ask ${userName} to identify one specific piece of evidence that makes this true.
    2. Ask them how their body feels when they accept this.
    3. Provide a brief "Truth Statement" (affirmation) addressed to ${userName} that they can repeat.
    Address ${userName} directly by name in the response. Keep it empathetic and psychological.`,
  });
  return response.text || "Could not process reflection at this time.";
};

export const clusterStrengths = async (compliments: string[], userName: string): Promise<StrengthCluster[]> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user's name is ${userName}. Analyze these compliments: ${JSON.stringify(compliments)}. 
    Group them into 3-4 recurring "Core Strengths" specifically for ${userName}. 
    Return a JSON object with properties: name, description (mentioning ${userName}'s specific impact), and list of associated compliment snippets.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            associatedSnippets: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["name", "description", "associatedSnippets"]
        }
      }
    }
  });
  
  const resultText = response.text?.trim() || "[]";
  try {
    return JSON.parse(resultText);
  } catch (error) {
    console.error("Failed to parse strength clusters:", error);
    return [];
  }
};

export const transmuteNegativeComment = async (negativeComment: string, userName: string): Promise<{ reframed: string, activities: string[] }> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user, ${userName}, encountered this negative comment: "${negativeComment}".
    
    Task 1: Transmute/Reframe this. If it's pure hate, label it "External Noise" and explain the biology of why it hurts (Negativity Bias). If it contains 1% valid feedback, strip the toxicity and reveal the growth opportunity.
    Task 2: Suggest 3 specific, sensory-rich activities for ${userName} to help them ignore/flush this "mental toxin" (e.g., physical movement, creative destruction, nature grounding).
    
    Return a JSON object.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          reframed: { type: Type.STRING, description: "The reframed growth statement or logical dismissal." },
          activities: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "A list of 3 actionable detox activities."
          }
        },
        required: ["reframed", "activities"]
      }
    }
  });
  
  return JSON.parse(response.text || '{"reframed": "", "activities": []}');
};

export const refuteNegativeThought = async (negativeThought: string, positiveHistory: string[], userName: string): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user, ${userName}, is in a "Negativity Spiral" and just thought: "${negativeThought}".
    Here is ${userName}'s History of Truth (verified compliments): ${JSON.stringify(positiveHistory)}.
    
    Perform an "Emergency Rewiring":
    1. Address ${userName} by name immediately.
    2. Validate the emotion but label the thought as a biological error.
    3. Pick the most relevant piece of evidence from their history to logically disprove the negative thought.
    4. Provide a 10-second grounding exercise.
    5. End with a powerful "Evidence-Based Affirmation" using ${userName}'s name.
    
    Keep the tone urgent yet incredibly calming and supportive.`,
  });
  return response.text || "You are more than your current thoughts. Take a deep breath.";
};

export const editMirrorImage = async (base64Image: string, prompt: string): Promise<string | null> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image.split(',')[1],
              mimeType: 'image/png',
            },
          },
          {
            text: `Re-imagine this portrait to visually represent the following strength: ${prompt}. 
            Keep the person's identity but surround them with visual metaphors of this quality. 
            Make it ethereal, artistic, and deeply affirming.`,
          },
        ],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image editing failed:", error);
    return null;
  }
};
