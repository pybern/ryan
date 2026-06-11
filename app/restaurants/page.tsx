import type { Metadata } from "next";
import Link from "next/link";
import { RestaurantCard } from "@/components/restaurant-card";
import { listCuisines, listRestaurants } from "@/lib/store";
import type { SortKey } from "@/lib/types";

export const metadata: Metadata = { title: "Restaurants" };

const SORTS: { key: SortKey; label: string }[] = [
  { key: "top", label: "Top rated" },
  { key: "reviews", label: "Most reviewed" },
  { key: "newest", label: "Recently reviewed" },
  { key: "name", label: "A–Z" },
];

function buildHref(params: { q?: string; cuisine?: string; sort?: string }) {
  const search = new URLSearchParams();
  if (params.q) search.set("q", params.q);
  if (params.cuisine) search.set("cuisine", params.cuisine);
  if (params.sort && params.sort !== "top") search.set("sort", params.sort);
  const qs = search.toString();
  return qs ? `/restaurants?${qs}` : "/restaurants";
}

export default async function RestaurantsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; cuisine?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() || undefined;
  const cuisine = params.cuisine || undefined;
  const sort = (SORTS.some((s) => s.key === params.sort) ? params.sort : "top") as SortKey;

  const restaurants = listRestaurants({ q, cuisine, sort });
  const cuisines = listCuisines();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header>
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Every kitchen we know
        </h1>
        <p className="mt-2 text-sm text-clay">
          Search, filter, and find the room that fits tonight&apos;s appetite.
        </p>
      </header>

      <form action="/restaurants" className="mt-6 flex max-w-lg gap-2">
        {cuisine && <input type="hidden" name="cuisine" value={cuisine} />}
        {sort !== "top" && <input type="hidden" name="sort" value={sort} />}
        <input
          name="q"
          defaultValue={q}
          placeholder="Search by name, dish, vibe, neighbourhood…"
          className="w-full rounded-full border border-fog bg-paper px-5 py-2.5 text-sm shadow-lift outline-none transition-colors placeholder:text-clay/60 focus:border-tomato-400"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-tomato-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lift transition-colors hover:bg-tomato-600"
        >
          Search
        </button>
      </form>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Link
          href={buildHref({ q, sort })}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            !cuisine
              ? "bg-ink text-cream"
              : "border border-fog bg-paper text-clay hover:bg-fog/70"
          }`}
        >
          All cuisines
        </Link>
        {cuisines.map((c) => (
          <Link
            key={c}
            href={buildHref({ q, cuisine: c === cuisine ? undefined : c, sort })}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              c === cuisine
                ? "bg-tomato-500 text-white"
                : "border border-fog bg-paper text-clay hover:bg-fog/70"
            }`}
          >
            {c}
          </Link>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-fog pt-4">
        <span className="text-xs font-medium uppercase tracking-wide text-clay">
          Sort
        </span>
        {SORTS.map((s) => (
          <Link
            key={s.key}
            href={buildHref({ q, cuisine, sort: s.key })}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              s.key === sort
                ? "bg-basil-500/15 text-basil-600"
                : "text-clay hover:text-ink"
            }`}
          >
            {s.label}
          </Link>
        ))}
        <span className="ml-auto text-xs text-clay">
          {restaurants.length} result{restaurants.length === 1 ? "" : "s"}
        </span>
      </div>

      {restaurants.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-fog bg-paper p-12 text-center">
          <p className="text-4xl">🍽️</p>
          <p className="mt-3 font-display text-xl font-semibold">
            Nothing on the pass
          </p>
          <p className="mt-1 text-sm text-clay">
            No restaurants match that search. Try a different craving.
          </p>
          <Link
            href="/restaurants"
            className="mt-4 inline-block rounded-full bg-tomato-500 px-5 py-2 text-sm font-semibold text-white hover:bg-tomato-600"
          >
            Clear filters
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      )}
    </div>
  );
}
