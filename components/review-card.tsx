"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import {
  addCommentAction,
  toggleHelpfulAction,
  type FormState,
} from "@/app/actions";
import { Stars } from "./stars";
import { timeAgo } from "@/lib/format";
import type { Review } from "@/lib/types";

const initialState: FormState = {};

export function ReviewCard({
  review,
  currentUserId,
}: {
  review: Review;
  currentUserId: string | null;
}) {
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [helpfulPending, startHelpful] = useTransition();
  const markedHelpful =
    currentUserId !== null && review.helpfulBy.includes(currentUserId);
  const isOwn = currentUserId !== null && review.author.id === currentUserId;

  return (
    <article className="rounded-2xl border border-fog bg-paper p-5 shadow-lift">
      <header className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-cream text-xl shadow-inner">
            {review.author.emoji}
          </span>
          <div>
            <p className="text-sm font-semibold">
              {review.author.name}
              {isOwn && (
                <span className="ml-2 rounded-full bg-basil-500/10 px-2 py-0.5 text-xs font-medium text-basil-600">
                  you
                </span>
              )}
            </p>
            {review.author.tagline && (
              <p className="text-xs text-clay">{review.author.tagline}</p>
            )}
          </div>
        </div>
        <time className="shrink-0 text-xs text-clay">{timeAgo(review.createdAt)}</time>
      </header>

      <div className="mt-3 flex items-center gap-2">
        <Stars rating={review.rating} size="text-sm" />
        <h3 className="font-display text-base font-semibold leading-snug">
          {review.title}
        </h3>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-ink/85">{review.body}</p>

      {review.dish && (
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-honey-500/15 px-3 py-1 text-xs font-medium text-ink">
          🍽️ Ordered: <span className="font-semibold">{review.dish}</span>
        </p>
      )}

      <footer className="mt-4 flex items-center gap-2 border-t border-fog pt-3">
        <button
          onClick={() => startHelpful(() => toggleHelpfulAction(review.id))}
          disabled={helpfulPending}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-60 ${
            markedHelpful
              ? "bg-tomato-500 text-white"
              : "bg-cream text-clay hover:bg-fog/80 hover:text-ink"
          }`}
        >
          👍 Helpful{review.helpfulBy.length > 0 && ` · ${review.helpfulBy.length}`}
        </button>
        <button
          onClick={() => setCommentsOpen((v) => !v)}
          className="flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-xs font-semibold text-clay transition-colors hover:bg-fog/80 hover:text-ink"
        >
          💬 {review.comments.length > 0 ? `${review.comments.length} comment${review.comments.length === 1 ? "" : "s"}` : "Comment"}
        </button>
      </footer>

      {commentsOpen && (
        <div className="mt-4 space-y-3 rounded-xl bg-cream/70 p-4">
          {review.comments.length === 0 && (
            <p className="text-xs text-clay">No comments yet — start the conversation.</p>
          )}
          {review.comments.map((comment) => (
            <div key={comment.id} className="flex gap-2.5">
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-paper text-sm shadow-lift">
                {comment.author.emoji}
              </span>
              <div className="min-w-0">
                <p className="text-xs">
                  <span className="font-semibold">{comment.author.name}</span>{" "}
                  <span className="text-clay">· {timeAgo(comment.createdAt)}</span>
                </p>
                <p className="mt-0.5 text-sm text-ink/85">{comment.body}</p>
              </div>
            </div>
          ))}
          <CommentForm reviewId={review.id} />
        </div>
      )}
    </article>
  );
}

function CommentForm({ reviewId }: { reviewId: string }) {
  const [state, formAction, pending] = useActionState(addCommentAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="space-y-2 pt-1">
      <input type="hidden" name="reviewId" value={reviewId} />
      <div className="flex gap-2">
        <input
          name="body"
          required
          maxLength={500}
          placeholder="Add a comment…"
          className="w-full rounded-full border border-fog bg-paper px-4 py-2 text-sm outline-none transition-colors placeholder:text-clay/60 focus:border-tomato-400"
        />
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-cream transition-opacity hover:opacity-85 disabled:opacity-60"
        >
          {pending ? "…" : "Post"}
        </button>
      </div>
      {state.error && (
        <p className="text-xs font-medium text-tomato-700">{state.error}</p>
      )}
    </form>
  );
}
