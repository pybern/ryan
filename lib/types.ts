export type User = {
  id: string;
  name: string;
  emoji: string;
  tagline?: string;
};

export type Comment = {
  id: string;
  author: User;
  body: string;
  createdAt: number;
};

export type Review = {
  id: string;
  restaurantId: string;
  author: User;
  rating: number;
  title: string;
  body: string;
  dish?: string;
  createdAt: number;
  helpfulBy: string[];
  comments: Comment[];
};

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  neighborhood: string;
  price: 1 | 2 | 3 | 4;
  emoji: string;
  gradient: string;
  description: string;
  tags: string[];
  address: string;
  specialties: string[];
};

export type RestaurantWithStats = Restaurant & {
  avgRating: number;
  reviewCount: number;
};

export type SortKey = "top" | "reviews" | "newest" | "name";
