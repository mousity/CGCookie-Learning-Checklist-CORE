import { load } from "@tauri-apps/plugin-store";

async function loadProgress(): Promise<string[]> {
    const store = await load("progress.json");
    return await store.get<string[]>("completedVideos") ?? [];
}

async function saveProgress(completedVideos: string[]) {
    const store = await load("progress.json");
    await store.set("completedVideos", completedVideos);
    await store.save();
}

export { loadProgress, saveProgress };