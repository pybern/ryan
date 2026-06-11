"use client";

import { useActionState } from "react";
import { updateProfileAction, type FormState } from "@/app/actions";
import type { User } from "@/lib/types";

const initialState: FormState = {};

const EMOJI_CHOICES = ["🍴", "😋", "🧑‍🍳", "🌶️", "🍜", "🥖", "🍣", "🌮", "🥬", "🧋", "🦞", "🍩"];

export function ProfileForm({ user }: { user: User }) {
  const [state, formAction, pending] = useActionState(updateProfileAction, initialState);

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-2xl border border-fog bg-paper p-6 shadow-lift"
    >
      <h2 className="font-display text-lg font-semibold">Edit your identity</h2>

      <div>
        <label htmlFor="profile-name" className="mb-1 block text-sm font-medium text-clay">
          Display name
        </label>
        <input
          id="profile-name"
          name="name"
          defaultValue={user.name}
          required
          maxLength={40}
          className="w-full rounded-xl border border-fog bg-cream px-3 py-2.5 text-sm outline-none transition-colors focus:border-tomato-400"
        />
      </div>

      <div>
        <label htmlFor="profile-tagline" className="mb-1 block text-sm font-medium text-clay">
          Tagline
        </label>
        <input
          id="profile-tagline"
          name="tagline"
          defaultValue={user.tagline}
          maxLength={60}
          placeholder="Your food philosophy in one line"
          className="w-full rounded-xl border border-fog bg-cream px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-clay/60 focus:border-tomato-400"
        />
      </div>

      <fieldset>
        <legend className="mb-1 block text-sm font-medium text-clay">Avatar</legend>
        <div className="flex flex-wrap gap-1.5">
          {EMOJI_CHOICES.map((emoji) => (
            <label
              key={emoji}
              className="cursor-pointer rounded-xl border border-fog bg-cream p-2 text-xl transition-colors has-checked:border-tomato-400 has-checked:bg-tomato-50"
            >
              <input
                type="radio"
                name="emoji"
                value={emoji}
                defaultChecked={user.emoji === emoji}
                className="sr-only"
              />
              {emoji}
            </label>
          ))}
        </div>
      </fieldset>

      {state.error && (
        <p className="rounded-xl bg-tomato-50 px-3 py-2 text-sm font-medium text-tomato-700">
          {state.error}
        </p>
      )}
      {state.ok && !state.error && (
        <p className="rounded-xl bg-basil-500/10 px-3 py-2 text-sm font-medium text-basil-600">
          Saved — your past reviews now carry the new identity too.
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-tomato-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lift transition-colors hover:bg-tomato-600 disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}
