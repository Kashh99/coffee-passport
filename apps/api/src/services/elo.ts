/**
 * Elo Rating System for Coffee Rankings
 *
 * Each coffee entry starts with a rating of 1400.
 * When two entries are compared, ratings adjust based on the outcome.
 * K-factor controls sensitivity — higher K = bigger swings.
 */

const DEFAULT_RATING = 1400;
const K_FACTOR = 32;

export function getDefaultRating(): number {
  return DEFAULT_RATING;
}

/**
 * Calculate expected score (probability of winning) for player A.
 */
function expectedScore(ratingA: number, ratingB: number): number {
  return 1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));
}

/**
 * Calculate new ratings after a head-to-head comparison.
 *
 * @param ratingA - Current rating of entry A
 * @param ratingB - Current rating of entry B
 * @param aWins - Whether entry A won the comparison
 * @returns [newRatingA, newRatingB]
 */
export function calculateElo(
  ratingA: number,
  ratingB: number,
  aWins: boolean
): [number, number] {
  const expectedA = expectedScore(ratingA, ratingB);
  const expectedB = 1 - expectedA;

  const scoreA = aWins ? 1 : 0;
  const scoreB = aWins ? 0 : 1;

  const newRatingA = Math.round(ratingA + K_FACTOR * (scoreA - expectedA));
  const newRatingB = Math.round(ratingB + K_FACTOR * (scoreB - expectedB));

  return [newRatingA, newRatingB];
}

/**
 * Convert an Elo rating to a normalized 0-10 score for display.
 * Maps the typical range of 1000-1800 to 0-10.
 */
export function eloToScore(rating: number): number {
  const normalized = (rating - 1000) / 800;
  const score = Math.max(0, Math.min(10, normalized * 10));
  return Math.round(score * 10) / 10;
}
