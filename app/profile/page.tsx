import type { Metadata } from "next";
import Link from "next/link";
import { startTastingAction } from "@/app/actions";
import { ProfileForm } from "@/components/profile-form";
import { Stars } from "@/components/stars";
import { timeAgo } from "@/lib/format";
import { currentUser } from "@/lib/session";
import { getCommentsByAuthor, getReviewsByAuthor } from "@/lib/store";

export const metadata: Metadata = { title: "Your profile" };

export default async function ProfilePage() {
  const user = await currentUser();

  if (!user) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6">
        <p className="text-5xl">🧑‍🍳</p>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight">
          Pull up a chair
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-clay">
          This demo runs without accounts or a database. One click gives you a
          playful identity stored in your session — then you can review,
          comment, and vote like a regular.
        </p>
        <form action={startTastingAction} className="mt-6">
          <button
            type="submit"
            className="rounded-full bg-tomato-500 px-6 py-3 text-sm font-semibold text-white shadow-lift transition-colors hover:bg-tomato-600"
          >
            Start tasting
          </button>
        </form>
      </div>
    );
  }

  const reviews = getReviewsByAuthor(user.id);
  const comments = getCommentsByAuthor(user.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="flex items-center gap-4">
        <span className="grid size-16 place-items-center rounded-2xl bg-paper text-4xl shadow-lift">
          {user.emoji}
        </span>
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            {user.name}
          </h1>
          <p className="text-sm text-clay">
            {user.tagline || "Tasting things, leaving notes"}
          </p>
        </div>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[340px_1fr]">
        <div className="space-y-4">
          <ProfileForm user={user} />
          <div className="rounded-2xl border border-fog bg-paper p-5 text-sm text-clay shadow-lift">
            <p className="font-semibold text-ink">How this demo works</p>
            <p className="mt-2">
              Your identity lives in a session cookie; reviews, comments, and
              votes live in server memory. Restart the server and the slate
              wipes clean — by design.
            </p>
          </div>
        </div>

        <div className="space-y-10">
          <section>
            <h2 className="font-display text-xl font-semibold">
              Your reviews{" "}
              <span className="text-sm font-normal text-clay">({reviews.length})</span>
            </h2>
            {reviews.length === 0 ? (
              <p className="mt-3 rounded-2xl border border-dashed border-fog bg-paper p-6 text-sm text-clay">
                Nothing yet. Find a spot you have opinions about and{" "}
                <Link href="/restaurants" className="font-semibold text-tomato-600">
                  write your first review
                </Link>
                .
              </p>
            ) : (
              <div className="mt-3 space-y-3">
                {reviews.map((review) => (
                  <Link
                    key={review.id}
                    href={`/restaurants/${review.restaurantId}`}
                    className="block rounded-2xl border border-fog bg-paper p-4 shadow-lift transition-all hover:-translate-y-0.5 hover:shadow-hover"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-clay">
                      <span className="font-semibold text-tomato-600">
                        {review.restaurant.name}
                      </span>
                      <span>{timeAgo(review.createdAt)}</span>
                    </div>
                    <p className="mt-1.5 flex items-center gap-2">
                      <Stars rating={review.rating} size="text-xs" />
                      <span className="text-sm font-semibold">{review.title}</span>
                    </p>
                    <p className="mt-1 line-clamp-2 text-sm text-clay">{review.body}</p>
                    <p className="mt-2 text-xs text-clay">
                      👍 {review.helpfulBy.length} · 💬 {review.comments.length}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold">
              Your comments{" "}
              <span className="text-sm font-normal text-clay">({comments.length})</span>
            </h2>
            {comments.length === 0 ? (
              <p className="mt-3 rounded-2xl border border-dashed border-fog bg-paper p-6 text-sm text-clay">
                No comments yet. Jump into a thread under any review.
              </p>
            ) : (
              <div className="mt-3 space-y-3">
                {comments.map(({ comment, review, restaurant }) => (
                  <Link
                    key={comment.id}
                    href={`/restaurants/${restaurant.id}`}
                    className="block rounded-2xl border border-fog bg-paper p-4 shadow-lift transition-all hover:-translate-y-0.5 hover:shadow-hover"
                  >
                    <p className="text-xs text-clay">
                      On <span className="font-semibold text-ink">“{review.title}”</span>{" "}
                      at{" "}
                      <span className="font-semibold text-tomato-600">
                        {restaurant.name}
                      </span>{" "}
                      · {timeAgo(comment.createdAt)}
                    </p>
                    <p className="mt-1.5 text-sm">{comment.body}</p>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
