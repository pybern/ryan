import Link from "next/link";
import { Stars } from "./stars";
import { formatRating, priceLabel } from "@/lib/format";
import type { RestaurantWithStats } from "@/lib/types";

export function RestaurantCard({ restaurant }: { restaurant: RestaurantWithStats }) {
  return (
    <Link
      href={`/restaurants/${restaurant.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-fog bg-paper shadow-lift transition-all hover:-translate-y-0.5 hover:shadow-hover"
    >
      <div
        className={`relative grid h-36 place-items-center bg-gradient-to-br ${restaurant.gradient}`}
      >
        <span className="text-6xl drop-shadow-sm transition-transform duration-300 group-hover:scale-110">
          {restaurant.emoji}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-xs font-semibold text-clay shadow-lift">
          {priceLabel(restaurant.price)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-snug">
            {restaurant.name}
          </h3>
          <span className="mt-0.5 flex shrink-0 items-center gap-1 rounded-lg bg-tomato-50 px-2 py-0.5 text-sm font-semibold text-tomato-600">
            {formatRating(restaurant.avgRating)}
          </span>
        </div>

        <p className="text-xs font-medium uppercase tracking-wide text-clay">
          {restaurant.cuisine} · {restaurant.neighborhood}
        </p>

        <p className="line-clamp-2 text-sm text-clay">{restaurant.description}</p>

        <div className="mt-auto flex items-center gap-2 pt-2 text-xs text-clay">
          <Stars rating={restaurant.avgRating} size="text-sm" />
          <span>
            {restaurant.reviewCount} review{restaurant.reviewCount === 1 ? "" : "s"}
          </span>
        </div>
      </div>
    </Link>
  );
}
