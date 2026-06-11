import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReviewCard } from "@/components/review-card";
import { ReviewForm } from "@/components/review-form";
import { Stars } from "@/components/stars";
import { formatRating, priceLabel } from "@/lib/format";
import { currentUser } from "@/lib/session";
import {
  getRestaurant,
  ratingDistribution,
  reviewsForRestaurant,
} from "@/lib/store";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const restaurant = getRestaurant(decodeURIComponent(id));
  return { title: restaurant?.name ?? "Restaurant" };
}

export default async function RestaurantPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const restaurant = getRestaurant(decodeURIComponent(id));
  if (!restaurant) notFound();

  const reviews = reviewsForRestaurant(restaurant.id);
  const distribution = ratingDistribution(restaurant.id);
  const maxBucket = Math.max(1, ...distribution);
  const user = await currentUser();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <nav className="mb-4 text-sm text-clay">
        <Link href="/restaurants" className="hover:text-tomato-600">
          ← All restaurants
        </Link>
      </nav>

      {/* Header card */}
      <section className="overflow-hidden rounded-3xl border border-fog bg-paper shadow-lift">
        <div
          className={`relative flex h-48 items-end bg-gradient-to-br sm:h-56 ${restaurant.gradient}`}
        >
          <span
            aria-hidden
            className="absolute right-8 top-1/2 -translate-y-1/2 text-7xl drop-shadow-sm sm:text-8xl"
          >
            {restaurant.emoji}
          </span>
          <div className="flex flex-wrap gap-2 p-5">
            {restaurant.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold text-ink shadow-lift"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_280px]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tomato-600">
              {restaurant.cuisine} · {restaurant.neighborhood} ·{" "}
              {priceLabel(restaurant.price)}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              {restaurant.name}
            </h1>
            <div className="mt-3 flex items-center gap-3">
              <Stars rating={restaurant.avgRating} size="text-xl" />
              <span className="font-display text-xl font-semibold">
                {formatRating(restaurant.avgRating)}
              </span>
              <span className="text-sm text-clay">
                {restaurant.reviewCount} review{restaurant.reviewCount === 1 ? "" : "s"}
              </span>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-clay sm:text-base">
              {restaurant.description}
            </p>
            <p className="mt-4 text-sm text-clay">📍 {restaurant.address}</p>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-clay">
                Order these
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {restaurant.specialties.map((dish) => (
                  <span
                    key={dish}
                    className="rounded-full bg-honey-500/15 px-3 py-1.5 text-xs font-medium"
                  >
                    {dish}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Rating breakdown */}
          <aside className="h-fit rounded-2xl bg-cream/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-clay">
              Rating breakdown
            </p>
            <div className="mt-3 space-y-2">
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = distribution[stars - 1];
                return (
                  <div key={stars} className="flex items-center gap-2 text-xs">
                    <span className="w-3 text-right font-semibold">{stars}</span>
                    <span className="text-honey-500">★</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-fog">
                      <div
                        className="h-full rounded-full bg-tomato-500"
                        style={{ width: `${(count / maxBucket) * 100}%` }}
                      />
                    </div>
                    <span className="w-5 text-clay">{count}</span>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </section>

      {/* Reviews */}
      <section className="mt-10 max-w-3xl">
        <h2 className="font-display text-2xl font-semibold tracking-tight">
          What the table says
        </h2>

        <div className="mt-5">
          <ReviewForm restaurantId={restaurant.id} restaurantName={restaurant.name} />
        </div>

        <div className="mt-6 space-y-4">
          {reviews.length === 0 && (
            <p className="rounded-2xl border border-dashed border-fog bg-paper p-8 text-center text-sm text-clay">
              No reviews yet — be the first fork in.
            </p>
          )}
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              currentUserId={user?.id ?? null}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
