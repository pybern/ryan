"use client";

import { useActionState, useState } from "react";
import { addReviewAction, type FormState } from "@/app/actions";
import { StarInput } from "./star-input";

const initialState: FormState = {};

export function ReviewForm({
  restaurantId,
  restaurantName,
}: {
  restaurantId: string;
  restaurantName: string;
}) {
  const [state, formAction, pending] = useActionState(addReviewAction, initialState);
  const [open, setOpen] = useState(false);
  const [handled, setHandled] = useState<FormState>(initialState);

  // Collapse the form after a successful post (the form unmounts when
  // closed, so reopening it yields a fresh, empty form).
  if (state !== handled) {
    setHandled(state);
    if (state.ok) setOpen(false);
  }

  if (!open) {
    return (
      <div className="flex flex-col items-start gap-2 rounded-2xl border border-dashed border-tomato-200 bg-tomato-50/60 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg font-semibold">Been here recently?</p>
          <p className="text-sm text-clay">
            Tell the table what to order at {restaurantName}.
          </p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="rounded-full bg-tomato-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lift transition-colors hover:bg-tomato-600"
        >
          Write a review
        </button>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-2xl border border-fog bg-paper p-5 shadow-lift"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold">
          Your review of {restaurantName}
        </h3>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-sm font-medium text-clay hover:text-ink"
        >
          Cancel
        </button>
      </div>

      <input type="hidden" name="restaurantId" value={restaurantId} />

      <div>
        <label className="mb-1 block text-sm font-medium text-clay">
          How was it?
        </label>
        <StarInput name="rating" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="review-title" className="mb-1 block text-sm font-medium text-clay">
            Headline
          </label>
          <input
            id="review-title"
            name="title"
            required
            maxLength={90}
            placeholder="Sum it up in one line"
            className="w-full rounded-xl border border-fog bg-cream px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-clay/60 focus:border-tomato-400"
          />
        </div>
        <div>
          <label htmlFor="review-dish" className="mb-1 block text-sm font-medium text-clay">
            Standout dish <span className="font-normal text-clay/70">(optional)</span>
          </label>
          <input
            id="review-dish"
            name="dish"
            maxLength={60}
            placeholder="What should everyone order?"
            className="w-full rounded-xl border border-fog bg-cream px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-clay/60 focus:border-tomato-400"
          />
        </div>
      </div>

      <div>
        <label htmlFor="review-body" className="mb-1 block text-sm font-medium text-clay">
          The full story
        </label>
        <textarea
          id="review-body"
          name="body"
          required
          rows={4}
          maxLength={2000}
          placeholder="The room, the service, the food — what should the rest of us know?"
          className="w-full resize-y rounded-xl border border-fog bg-cream px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-clay/60 focus:border-tomato-400"
        />
      </div>

      {state.error && (
        <p className="rounded-xl bg-tomato-50 px-3 py-2 text-sm font-medium text-tomato-700">
          {state.error}
        </p>
      )}

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-clay">
          Posting as your demo identity — tweak it on your profile.
        </p>
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-tomato-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lift transition-colors hover:bg-tomato-600 disabled:opacity-60"
        >
          {pending ? "Posting…" : "Post review"}
        </button>
      </div>
    </form>
  );
}
