// ─── User Types ─────────────────────────────────────

export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  city?: string;
  createdAt: string;
}

export interface UserProfile extends User {
  _count: {
    coffeeEntries: number;
    followers: number;
    following: number;
  };
}

// ─── Coffee Types ───────────────────────────────────

export interface Cafe {
  id: string;
  name: string;
  googlePlaceId?: string;
  address?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  imageUrl?: string;
}

export interface Roaster {
  id: string;
  name: string;
  website?: string;
  city?: string;
  country?: string;
}

export interface Bean {
  id: string;
  name: string;
  roaster?: Roaster;
  origin?: string;
  region?: string;
  process?: string;
  roastLevel?: string;
  flavorNotes: string[];
  variety?: string;
}

export interface CoffeeEntry {
  id: string;
  userId: string;
  cafe?: Cafe;
  bean?: Bean;
  notes?: string;
  photoUrl?: string;
  brewMethod?: string;
  rating?: number;
  createdAt: string;
}

// ─── Ranking Types ──────────────────────────────────

export interface RankingComparison {
  entryAId: string;
  entryBId: string;
  winnerId: string;
}

export interface RankingPair {
  entryA: CoffeeEntry;
  entryB: CoffeeEntry;
}

// ─── Feed Types ─────────────────────────────────────

export type FeedItemType = "new_entry" | "new_ranking" | "achievement";

export interface FeedItem {
  id: string;
  userId: string;
  user: User;
  type: FeedItemType;
  coffeeEntry?: CoffeeEntry;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

// ─── Auth Types ─────────────────────────────────────

export interface AuthResponse {
  user: User;
  token: string;
}

export interface SignupRequest {
  email: string;
  username: string;
  displayName: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

// ─── Brew Methods ───────────────────────────────────

export const BREW_METHODS = [
  "espresso",
  "pourover",
  "aeropress",
  "french-press",
  "cold-brew",
  "moka-pot",
  "drip",
  "turkish",
  "siphon",
  "other",
] as const;

export type BrewMethod = (typeof BREW_METHODS)[number];

// ─── Flavor Notes ───────────────────────────────────

export const FLAVOR_CATEGORIES = {
  fruity: ["berry", "citrus", "stone fruit", "tropical", "dried fruit"],
  sweet: ["chocolate", "caramel", "honey", "vanilla", "brown sugar"],
  nutty: ["almond", "hazelnut", "peanut", "walnut"],
  floral: ["jasmine", "rose", "lavender", "chamomile"],
  spicy: ["cinnamon", "clove", "pepper", "cardamom"],
  earthy: ["tobacco", "leather", "cedar", "mushroom"],
  other: ["tea-like", "wine-like", "buttery", "creamy", "smoky"],
} as const;
