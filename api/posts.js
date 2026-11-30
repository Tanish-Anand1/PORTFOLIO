import { writingPosts } from "../src/content/writing.js";
import { json } from "./_writer-store.js";

export async function GET() {
  return json({ posts: writingPosts, deletedSlugs: [], updatedAt: null });
}
