import { getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import type { EpisodeDraft } from "./episode.js";

function getDb() {
  if (!getApps().length) {
    initializeApp();
  }

  return getFirestore();
}

export async function saveEpisodeDraft(
  episode: EpisodeDraft
): Promise<string> {
  const ref = await getDb()
    .collection("episodeDrafts")
    .add({
      ...episode,
      status: "draft",
      approvalRequired: true,
      createdAt: new Date()
    });

  return ref.id;
}
