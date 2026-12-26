import { GoogleGenAI, Type } from "@google/genai";
import { CHANNEL_RULES } from "./channel-rules.js";
import { EpisodeSchema, type EpisodeDraft } from "./episode.js";

export async function createEpisodeDraft(topic: string): Promise<EpisodeDraft> {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not configured.");
  if (!model) throw new Error("Set GEMINI_MODEL to a model available to your Gemini API project.");

  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model,
    contents: `${CHANNEL_RULES}\n\nCreate an episode about: ${topic}. Return exactly 16 sequential scenes, each 8 seconds. Scene 1 must be a strong visual hook; scene 16 must be a memorable ending. No dialogue or music.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          logline: { type: Type.STRING },
          emotionalArc: { type: Type.STRING },
          thumbnailConcept: { type: Type.STRING },
          scenes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                sceneNumber: { type: Type.INTEGER },
                durationSeconds: { type: Type.INTEGER },
                visualPrompt: { type: Type.STRING },
                motionPrompt: { type: Type.STRING },
                naturalAudio: { type: Type.STRING },
                continuityNotes: { type: Type.STRING }
              },
              required: ["sceneNumber", "durationSeconds", "visualPrompt", "motionPrompt", "naturalAudio", "continuityNotes"]
            }
          }
        },
        required: ["title", "logline", "emotionalArc", "thumbnailConcept", "scenes"]
      }
    }
  });

  if (!response.text) throw new Error("Gemini returned an empty response.");
  return EpisodeSchema.parse(JSON.parse(response.text));
}
