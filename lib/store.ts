import { buildSeedReviews, mockRestaurants } from "./data";
import type {
  Comment,
  Restaurant,
  RestaurantWithStats,
  Review,
  SortKey,
  User,
} from "./types";

/**
 * DB-less demo store: everything lives in server memory and resets on
 * restart/redeploy. Kept on globalThis so it survives dev-server HMR.
 */
type Store = {
  restaurants: Restaurant[];
  reviews: Review[];
  sessionUsers: Map<string, User>;
};

declare global {
  var __tastebudStore: Store | undefined;
}

function getStore(): Store {
  if (!globalThis.__tastebudStore) {
    globalThis.__tastebudStore = {
      restaurants: mockRestaurants,
      reviews: buildSeedReviews(),
      sessionUsers: new Map(),
    };
  }
  return globalThis.__tastebudStore;
}

export function uid(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function withStats(restaurant: Restaurant, reviews: Review[]): RestaurantWithStats {
  const own = reviews.filter((r) => r.restaurantId === restaurant.id);
  const avg = own.length
    ? own.reduce((sum, r) => sum + r.rating, 0) / own.length
    : 0;
  return { ...restaurant, avgRating: avg, reviewCount: own.length };
}

export function listRestaurants(opts?: {
  q?: string;
  cuisine?: string;
  sort?: SortKey;
}): RestaurantWithStats[] {
  const { restaurants, reviews } = getStore();
  let result = restaurants.map((r) => withStats(r, reviews));

  if (opts?.q) {
    const q = opts.q.toLowerCase();
    result = result.filter((r) =>
      [r.name, r.cuisine, r.neighborhood, r.description, ...r.tags, ...r.specialties]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }
  if (opts?.cuisine) {
    result = result.filter((r) => r.cuisine === opts.cuisine);
  }

  const sort = opts?.sort ?? "top";
  result.sort((a, b) => {
    switch (sort) {
      case "reviews":
        return b.reviewCount - a.reviewCount || b.avgRating - a.avgRating;
      case "newest": {
        const latest = (id: string) =>
          Math.max(
            0,
            ...getStore()
              .reviews.filter((r) => r.restaurantId === id)
              .map((r) => r.createdAt),
          );
        return latest(b.id) - latest(a.id);
      }
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return b.avgRating - a.avgRating || b.reviewCount - a.reviewCount;
    }
  });
  return result;
}

export function getRestaurant(id: string): RestaurantWithStats | undefined {
  const { restaurants, reviews } = getStore();
  const restaurant = restaurants.find((r) => r.id === id);
  return restaurant ? withStats(restaurant, reviews) : undefined;
}

export function listCuisines(): string[] {
  return [...new Set(getStore().restaurants.map((r) => r.cuisine))].sort();
}

export function reviewsForRestaurant(restaurantId: string): Review[] {
  return getStore()
    .reviews.filter((r) => r.restaurantId === restaurantId)
    .sort((a, b) => b.createdAt - a.createdAt);
}

export function ratingDistribution(restaurantId: string): number[] {
  // index 0 => 1 star, index 4 => 5 stars
  const dist = [0, 0, 0, 0, 0];
  for (const review of reviewsForRestaurant(restaurantId)) {
    dist[review.rating - 1] += 1;
  }
  return dist;
}

export function recentReviews(limit = 6): (Review & { restaurant: Restaurant })[] {
  const { reviews, restaurants } = getStore();
  return [...reviews]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, limit)
    .map((review) => ({
      ...review,
      restaurant: restaurants.find((r) => r.id === review.restaurantId)!,
    }));
}

export function addReview(input: {
  restaurantId: string;
  author: User;
  rating: number;
  title: string;
  body: string;
  dish?: string;
}): Review {
  const review: Review = {
    id: uid("r"),
    restaurantId: input.restaurantId,
    author: input.author,
    rating: input.rating,
    title: input.title,
    body: input.body,
    dish: input.dish || undefined,
    createdAt: Date.now(),
    helpfulBy: [],
    comments: [],
  };
  getStore().reviews.unshift(review);
  return review;
}

export function addComment(input: {
  reviewId: string;
  author: User;
  body: string;
}): Comment | undefined {
  const review = getStore().reviews.find((r) => r.id === input.reviewId);
  if (!review) return undefined;
  const comment: Comment = {
    id: uid("c"),
    author: input.author,
    body: input.body,
    createdAt: Date.now(),
  };
  review.comments.push(comment);
  return comment;
}

export function toggleHelpful(reviewId: string, userId: string): boolean {
  const review = getStore().reviews.find((r) => r.id === reviewId);
  if (!review) return false;
  const idx = review.helpfulBy.indexOf(userId);
  if (idx >= 0) {
    review.helpfulBy.splice(idx, 1);
    return false;
  }
  review.helpfulBy.push(userId);
  return true;
}

export function getReviewsByAuthor(userId: string): (Review & { restaurant: Restaurant })[] {
  const { reviews, restaurants } = getStore();
  return reviews
    .filter((r) => r.author.id === userId)
    .sort((a, b) => b.createdAt - a.createdAt)
    .map((review) => ({
      ...review,
      restaurant: restaurants.find((r) => r.id === review.restaurantId)!,
    }));
}

export function getCommentsByAuthor(
  userId: string,
): { comment: Comment; review: Review; restaurant: Restaurant }[] {
  const { reviews, restaurants } = getStore();
  const result: { comment: Comment; review: Review; restaurant: Restaurant }[] = [];
  for (const review of reviews) {
    for (const comment of review.comments) {
      if (comment.author.id === userId) {
        result.push({
          comment,
          review,
          restaurant: restaurants.find((r) => r.id === review.restaurantId)!,
        });
      }
    }
  }
  return result.sort((a, b) => b.comment.createdAt - a.comment.createdAt);
}

export function getSessionUser(sessionId: string): User | undefined {
  return getStore().sessionUsers.get(sessionId);
}

export function createSessionUser(sessionId: string): User {
  const existing = getStore().sessionUsers.get(sessionId);
  if (existing) return existing;
  const adjectives = ["Hungry", "Roaming", "Curious", "Midnight", "Peckish", "Wandering", "Daring", "Cozy"];
  const creatures = ["Capybara", "Otter", "Magpie", "Fox", "Walrus", "Lynx", "Heron", "Badger"];
  const emojis = ["🍴", "😋", "🧑‍🍳", "🦞", "🍙", "🍓", "🌯", "🥟"];
  const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
  const user: User = {
    id: sessionId,
    name: `${pick(adjectives)} ${pick(creatures)}`,
    emoji: pick(emojis),
    tagline: "Tasting things, leaving notes",
  };
  getStore().sessionUsers.set(sessionId, user);
  return user;
}

export function updateSessionUser(
  sessionId: string,
  patch: { name?: string; emoji?: string; tagline?: string },
): User | undefined {
  const user = getStore().sessionUsers.get(sessionId);
  if (!user) return undefined;
  if (patch.name) user.name = patch.name;
  if (patch.emoji) user.emoji = patch.emoji;
  if (patch.tagline !== undefined) user.tagline = patch.tagline;
  // Reviews/comments hold object references to the same user, so edits
  // propagate everywhere automatically.
  return user;
}
