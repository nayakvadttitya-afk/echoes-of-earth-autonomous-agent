import { Firestore } from "firebase-admin/firestore";
import { initializeApp, getApps } from "firebase-admin/app";
import type { EpisodeDraft } from "./episode.js";

function getDb(): Firestore {
  if (!getApps().length) initializeApp();
  return new Firestore();
}

export async function saveEpisodeDraft(episode: EpisodeDraft): Promise<string> {
  const db = getDb();
  const ref = await db.collection("episodeDrafts").add({
    ...episode,
    status: "draft",
    approvalRequired: true,
    createdAt: new Date()
  });
  return ref.id;
}
