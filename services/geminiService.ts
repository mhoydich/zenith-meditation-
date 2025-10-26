
import { GoogleGenAI, Type } from "@google/genai";
import type { MeditationData } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const activitySchema = {
  type: Type.OBJECT,
  properties: {
    preActivity: {
      type: Type.STRING,
      description: 'A short, calming activity to do before meditation.'
    },
    postActivity: {
      type: Type.STRING,
      description: 'A short, gentle activity to do after meditation.'
    }
  },
  required: ['preActivity', 'postActivity']
};

export const generateMeditationContent = async (mood: string, timeOfDay: string): Promise<MeditationData> => {
  try {
    const textPromise = ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate one simple pre-meditation activity and one simple post-meditation activity for someone feeling '${mood}' in the '${timeOfDay}'. The activities should be short, calming, and require no special equipment.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: activitySchema,
        systemInstruction: "You are a helpful assistant for a meditation app. Provide concise and calming activity suggestions."
      }
    });

    const imagePromise = ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: `Create a serene and abstract digital painting that visually captures the feeling of '${mood}' during the '${timeOfDay}'. Use a calming and atmospheric color palette. The image should be minimalist, tranquil, and suitable for a meditation app background. Photorealistic, 4k.`,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '9:16',
        },
    });

    const [textResponse, imageResponse] = await Promise.all([textPromise, imagePromise]);
    
    const activities = JSON.parse(textResponse.text);
    const imageUrl = `data:image/jpeg;base64,${imageResponse.generatedImages[0].image.imageBytes}`;

    return {
      imageUrl,
      preActivity: activities.preActivity,
      postActivity: activities.postActivity,
    };

  } catch (error) {
    console.error("Error generating meditation content:", error);
    throw new Error("Failed to generate content. Please try again.");
  }
};
