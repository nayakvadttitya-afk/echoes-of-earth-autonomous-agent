import { z } from "zod";

export const SceneSchema = z.object({
  sceneNumber: z.number().int().min(1).max(16),
  durationSeconds: z.literal(8),
  visualPrompt: z.string().min(30),
  motionPrompt: z.string().min(10),
  naturalAudio: z.string().min(3),
  continuityNotes: z.string().min(3)
});

export const EpisodeSchema = z.object({
  title: z.string().min(3).max(100),
  logline: z.string().min(20),
  emotionalArc: z.string().min(20),
  thumbnailConcept: z.string().min(20),
  scenes: z.array(SceneSchema).length(16)
}).superRefine((episode, ctx) => {
  episode.scenes.forEach((scene, index) => {
    if (scene.sceneNumber !== index + 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["scenes", index, "sceneNumber"],
        message: "Scenes must be numbered sequentially from 1 to 16."
      });
    }
  });
});

export type EpisodeDraft = z.infer<typeof EpisodeSchema>;
