import Link from "next/link";

export default function RestaurantNotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6">
      <p className="text-5xl">🍽️</p>
      <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight">
        This table doesn&apos;t exist
      </h1>
      <p className="mt-2 text-sm text-clay">
        We couldn&apos;t find that restaurant. Maybe it closed, maybe it never was.
      </p>
      <Link
        href="/restaurants"
        className="mt-6 inline-block rounded-full bg-tomato-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lift transition-colors hover:bg-tomato-600"
      >
        Browse all restaurants
      </Link>
    </div>
  );
}
