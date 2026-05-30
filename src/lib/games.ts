import type { GameMeta } from "./types";

export const games: GameMeta[] = [
  { id: "racing", title: "Potato Grand Prix", emoji: "🏎️", description: "2-player car racing!", mascot: "potato", maxPlayers: 2, multiplayer: true },
  { id: "bike-racing", title: "Bamboo Bike Dash", emoji: "🚴", description: "2-player bike racing!", mascot: "bamboo", maxPlayers: 2, multiplayer: true },
  { id: "ludo", title: "Cozy Ludo", emoji: "🎲", description: "Classic Ludo for 2-4 players.", mascot: "bunny", maxPlayers: 4, multiplayer: true },
  { id: "team-ludo", title: "Team Ludo", emoji: "👥", description: "2v2 team Ludo battles!", mascot: "panda", maxPlayers: 4, multiplayer: true },
  { id: "carrom", title: "Carrom Board", emoji: "🎯", description: "Strike and pocket!", mascot: "teddy", maxPlayers: 2, multiplayer: true },
  { id: "team-carrom", title: "Team Carrom", emoji: "🏆", description: "Doubles carrom action!", mascot: "potato", maxPlayers: 4, multiplayer: true },
  { id: "puzzle", title: "Bamboo Blocks", emoji: "🧩", description: "Slide puzzle challenge.", mascot: "bamboo", maxPlayers: 1, multiplayer: false },
  { id: "memory", title: "Memory Match", emoji: "🃏", description: "Match mascot pairs!", mascot: "potato", maxPlayers: 2, multiplayer: true },
  { id: "match3", title: "Gem Garden", emoji: "💎", description: "Match-3 arcade fun!", mascot: "bunny", maxPlayers: 1, multiplayer: false },
  { id: "arcade", title: "Bamboo Arcade", emoji: "👾", description: "Space shooter vibes.", mascot: "bamboo", maxPlayers: 2, multiplayer: true },
  { id: "dressup", title: "Dress-Up Studio", emoji: "👗", description: "Style your mascots!", mascot: "potato", maxPlayers: 1, multiplayer: false },
  { id: "farm-pet", title: "Pet Farm", emoji: "🌾", description: "Feed & care for pets!", mascot: "bunny", maxPlayers: 1, multiplayer: false },
];

export const LEADERBOARD_SEED = [
  { name: "Maya", score: 2840, avatar: "🦋" },
  { name: "Leo", score: 2650, avatar: "🎸" },
  { name: "You", score: 1920, avatar: "🌟" },
  { name: "Sam", score: 1540, avatar: "📷" },
];
