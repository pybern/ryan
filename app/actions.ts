"use server";

import { revalidatePath } from "next/cache";
import { ensureUser } from "@/lib/session";
import {
  addComment,
  addReview,
  getRestaurant,
  toggleHelpful,
  updateSessionUser,
} from "@/lib/store";

export type FormState = { error?: string; ok?: boolean };

export async function addReviewAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const restaurantId = String(formData.get("restaurantId") ?? "");
  const rating = Number(formData.get("rating"));
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const dish = String(formData.get("dish") ?? "").trim();

  if (!getRestaurant(restaurantId)) return { error: "Unknown restaurant." };
  if (!Number.isInteger(rating) || rating < 1 || rating > 5)
    return { error: "Pick a star rating before posting." };
  if (title.length < 3) return { error: "Give your review a short headline." };
  if (body.length < 20)
    return { error: "Tell us a little more — at least a couple of sentences." };

  const author = await ensureUser();
  addReview({ restaurantId, author, rating, title, body, dish });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function addCommentAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const reviewId = String(formData.get("reviewId") ?? "");
  const body = String(formData.get("body") ?? "").trim();
  if (body.length < 2) return { error: "Say a little something first." };

  const author = await ensureUser();
  const comment = addComment({ reviewId, author, body });
  if (!comment) return { error: "That review no longer exists." };
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function toggleHelpfulAction(reviewId: string): Promise<void> {
  const user = await ensureUser();
  toggleHelpful(reviewId, user.id);
  revalidatePath("/", "layout");
}

export async function updateProfileAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  const emoji = String(formData.get("emoji") ?? "").trim();
  const tagline = String(formData.get("tagline") ?? "").trim();
  if (name.length < 2) return { error: "Pick a name with at least 2 characters." };

  const user = await ensureUser();
  updateSessionUser(user.id, { name, emoji: emoji || user.emoji, tagline });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function startTastingAction(): Promise<void> {
  await ensureUser();
  revalidatePath("/", "layout");
}
