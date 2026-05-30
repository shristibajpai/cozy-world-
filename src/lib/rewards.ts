export const COIN_REWARDS = {
  pomodoroComplete: 15,
  studyGoalComplete: 10,
  gameWin: 8,
  gamePlay: 3,
  dailyStreak: 20,
  socialLike: 2,
  socialComment: 3,
  friendAccepted: 5,
} as const;

export const THEME_COSTS: Partial<Record<string, number>> = {
  "neon-supercar": 200,
  "lamborghini-inspired": 150,
  "unicorn-theme": 100,
  "dark-cute": 80,
  "dark-galaxy": 90,
  "dark-nebula": 90,
  "dark-rose": 70,
  "dark-cherry": 70,
  "dark-midnight": 60,
  "dark-bunny": 60,
  "dark-panda": 60,
};

export const ACHIEVEMENTS_SEED = [
  { id: "first-post", title: "First Memory", emoji: "📸", description: "Share your first post" },
  { id: "study-star", title: "Study Star", emoji: "⭐", description: "Complete 5 Pomodoro sessions" },
  { id: "game-on", title: "Game On!", emoji: "🎮", description: "Play your first multiplayer game" },
  { id: "bestie", title: "Bestie Circle", emoji: "💜", description: "Add 3 close friends" },
  { id: "streak-7", title: "Week Warrior", emoji: "🔥", description: "7-day login streak" },
  { id: "pet-lover", title: "Pet Lover", emoji: "🐹", description: "Feed your pet 10 times" },
];

export function coinsForAction(action: keyof typeof COIN_REWARDS): number {
  return COIN_REWARDS[action];
}
