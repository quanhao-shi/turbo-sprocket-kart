/**
 * Turbo Sprocket Kart - game logic entry point.
 *
 * The playable game currently lives in index.html (open it in a browser
 * to play: a top-down kart racer, 3 laps against 5 AI opponents).
 * This module documents that entry point for TypeScript consumers and
 * re-exports the game's basic configuration.
 *
 * Controls (in index.html):
 * - Arrow keys / WASD: drive
 * - Space: use item
 * - P: pause
 */

export const gameEntry = "index.html" as const;

export const gameConfig = {
  title: "Turbo Sprocket Kart",
  entry: gameEntry,
  laps: 3,
  aiOpponents: 5,
} as const;

export type GameConfig = typeof gameConfig;

export default gameConfig;
