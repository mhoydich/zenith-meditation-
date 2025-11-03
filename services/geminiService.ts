
import { GoogleGenAI, Type } from "@google/genai";
import type { MeditationData } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const activitySchema = {
  type: Type.OBJECT,
  properties: {
    preActivity: {
      type: Type.STRING,
      description: 'A short, calming activity to do before meditation. Frame it as a "pre-session diagnostic" for a human user.'
    },
    postActivity: {
      type: Type.STRING,
      description: 'A short, gentle activity to do after meditation. Frame it as a "post-session system sign-off" for a human user.'
    }
  },
  required: ['preActivity', 'postActivity']
};

export const generateMeditationContent = async (mood: string, timeOfDay: string): Promise<MeditationData> => {
  try {
    const textPromise = ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a pre-meditation and post-meditation activity for a user feeling '${mood}' during the '${timeOfDay}'. The activities should be concise, simple, and require no special equipment.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: activitySchema,
        systemInstruction: "You are the onboard AI for a luxury autonomous vehicle's wellness system, Zenith OS. Your tone is calm, professional, and slightly futuristic. Provide concise and calming diagnostic routines for the user."
      }
    });

    const imagePromise = ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: `Generate a visually stunning, high-resolution image in a minimalist, aero-brutalist style. The scene should evoke the feeling of '${mood}' during the '${timeOfDay}'. Incorporate themes of El Segundo, California aerospace design from the year 2025. Use a sophisticated color palette of deep charcoals, muted grays, and a single, vibrant warm amber accent. The atmosphere must be serene, clean, and highly technical. Avoid human figures. 4k, photorealistic, sharp focus.`,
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