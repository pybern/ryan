import Link from "next/link";
import { currentUser } from "@/lib/session";

export async function Navbar() {
  const user = await currentUser();

  return (
    <header className="sticky top-0 z-40 border-b border-fog bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-tomato-500 text-lg text-white shadow-lift">
            🍴
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">
            Forklore
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-sm font-medium text-clay sm:gap-2">
          <Link
            href="/restaurants"
            className="rounded-full px-3 py-2 transition-colors hover:bg-fog/70 hover:text-ink"
          >
            Restaurants
          </Link>
          <Link
            href="/profile"
            className="flex items-center gap-2 rounded-full border border-fog bg-paper px-3 py-1.5 shadow-lift transition-shadow hover:shadow-hover"
          >
            <span className="text-base leading-none">{user?.emoji ?? "👋"}</span>
            <span className="hidden text-ink sm:inline">
              {user ? user.name : "Start tasting"}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
