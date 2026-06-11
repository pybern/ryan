import Link from "next/link";
import { RestaurantCard } from "@/components/restaurant-card";
import { Stars } from "@/components/stars";
import { timeAgo } from "@/lib/format";
import { listCuisines, listRestaurants, recentReviews } from "@/lib/store";

export default function HomePage() {
  const top = listRestaurants({ sort: "top" }).slice(0, 6);
  const latest = recentReviews(5);
  const cuisines = listCuisines();
  const totalReviews = listRestaurants().reduce((n, r) => n + r.reviewCount, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-fog bg-gradient-to-br from-tomato-50 via-paper to-honey-500/10 px-6 py-14 text-center shadow-lift sm:py-20 mt-6">
        <div aria-hidden className="pointer-events-none absolute inset-0 select-none">
          <span className="absolute left-[6%] top-[18%] rotate-[-12deg] text-4xl opacity-25 sm:text-5xl">🍜</span>
          <span className="absolute right-[8%] top-[14%] rotate-[10deg] text-4xl opacity-25 sm:text-5xl">🌮</span>
          <span className="absolute bottom-[16%] left-[12%] rotate-[8deg] text-4xl opacity-25 sm:text-5xl">🥐</span>
          <span className="absolute bottom-[12%] right-[12%] rotate-[-8deg] text-4xl opacity-25 sm:text-5xl">🦪</span>
        </div>

        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-tomato-600">
          Eat well · write it down
        </p>
        <h1 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Find your next favourite table.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-clay sm:text-lg">
          Honest reviews from people who actually finish their plates. Browse
          the city&apos;s best kitchens, leave your verdict, trade notes.
        </p>

        <form action="/restaurants" className="mx-auto mt-8 flex max-w-md gap-2">
          <input
            name="q"
            placeholder="Ramen, oysters, late-night tacos…"
            className="w-full rounded-full border border-fog bg-paper px-5 py-3 text-sm shadow-lift outline-none transition-colors placeholder:text-clay/60 focus:border-tomato-400"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-tomato-500 px-6 py-3 text-sm font-semibold text-white shadow-lift transition-colors hover:bg-tomato-600"
          >
            Search
          </button>
        </form>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {cuisines.map((cuisine) => (
            <Link
              key={cuisine}
              href={`/restaurants?cuisine=${encodeURIComponent(cuisine)}`}
              className="rounded-full border border-fog bg-paper px-3.5 py-1.5 text-xs font-medium text-clay transition-colors hover:border-tomato-200 hover:bg-tomato-50 hover:text-tomato-600"
            >
              {cuisine}
            </Link>
          ))}
        </div>
      </section>

      {/* Stats strip */}
      <section className="mt-6 grid grid-cols-3 gap-3">
        {[
          { value: listRestaurants().length, label: "kitchens" },
          { value: totalReviews, label: "honest reviews" },
          { value: cuisines.length, label: "cuisines covered" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-fog bg-paper p-4 text-center shadow-lift"
          >
            <p className="font-display text-2xl font-semibold text-tomato-600 sm:text-3xl">
              {stat.value}
            </p>
            <p className="text-xs font-medium uppercase tracking-wide text-clay">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* Top rated */}
      <section className="mt-14">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Top of the menu
            </h2>
            <p className="mt-1 text-sm text-clay">
              The highest-rated rooms in town right now.
            </p>
          </div>
          <Link
            href="/restaurants"
            className="text-sm font-semibold text-tomato-600 hover:text-tomato-700"
          >
            Browse all →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {top.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>

      {/* Latest reviews */}
      <section className="mt-14 mb-16">
        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          Fresh from the table
        </h2>
        <p className="mt-1 text-sm text-clay">The latest verdicts from the community.</p>

        <div className="mt-5 space-y-3">
          {latest.map((review) => (
            <Link
              key={review.id}
              href={`/restaurants/${review.restaurantId}`}
              className="flex items-start gap-4 rounded-2xl border border-fog bg-paper p-4 shadow-lift transition-all hover:-translate-y-0.5 hover:shadow-hover"
            >
              <span
                className={`grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-2xl ${review.restaurant.gradient}`}
              >
                {review.restaurant.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-clay">
                  <span className="font-semibold text-ink">{review.author.name}</span>
                  <span>reviewed</span>
                  <span className="font-semibold text-tomato-600">
                    {review.restaurant.name}
                  </span>
                  <span>· {timeAgo(review.createdAt)}</span>
                </div>
                <p className="mt-1 flex items-center gap-2">
                  <Stars rating={review.rating} size="text-xs" />
                  <span className="truncate text-sm font-semibold">{review.title}</span>
                </p>
                <p className="mt-1 line-clamp-2 text-sm text-clay">{review.body}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
