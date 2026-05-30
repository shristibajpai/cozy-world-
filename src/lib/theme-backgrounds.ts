import type { ThemeId } from "./types";

export interface ThemeBackgroundChar {
  emoji: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  size: number;
  opacity: number;
  rotate?: number;
  delay?: number;
}

export const themeBackgrounds: Record<ThemeId, ThemeBackgroundChar[]> = {
  "bunny-paradise": [
    { emoji: "🐰", top: "8%", left: "5%", size: 3.5, opacity: 0.18, rotate: -12, delay: 0 },
    { emoji: "🐰", top: "55%", right: "8%", size: 4.5, opacity: 0.14, rotate: 8, delay: 0.5 },
    { emoji: "🥕", bottom: "12%", left: "15%", size: 2.5, opacity: 0.12, rotate: 20, delay: 1 },
    { emoji: "🌸", top: "30%", right: "20%", size: 2, opacity: 0.1, delay: 0.3 },
  ],
  "panda-bamboo": [
    { emoji: "🐼", top: "10%", left: "8%", size: 4, opacity: 0.16, rotate: -5, delay: 0 },
    { emoji: "🎋", top: "20%", right: "5%", size: 3.5, opacity: 0.14, rotate: 10, delay: 0.4 },
    { emoji: "🐼", bottom: "15%", right: "12%", size: 3, opacity: 0.12, rotate: 8, delay: 0.8 },
    { emoji: "🌿", bottom: "25%", left: "10%", size: 2.5, opacity: 0.1, delay: 0.2 },
  ],
  "teddy-dreamland": [
    { emoji: "🧸", top: "12%", left: "10%", size: 4, opacity: 0.17, rotate: -8, delay: 0 },
    { emoji: "🧸", bottom: "18%", right: "8%", size: 3.5, opacity: 0.14, rotate: 12, delay: 0.6 },
    { emoji: "☁️", top: "8%", right: "15%", size: 3, opacity: 0.1, delay: 0.3 },
    { emoji: "⭐", bottom: "35%", left: "20%", size: 2, opacity: 0.12, delay: 0.9 },
  ],
  "kitty-cafe": [
    { emoji: "🐱", top: "10%", left: "6%", size: 4, opacity: 0.16, delay: 0 },
    { emoji: "☕", top: "50%", right: "10%", size: 3, opacity: 0.12, rotate: 5, delay: 0.4 },
    { emoji: "🐱", bottom: "12%", right: "18%", size: 3.5, opacity: 0.14, rotate: -10, delay: 0.7 },
    { emoji: "🐾", bottom: "30%", left: "12%", size: 2, opacity: 0.1, delay: 0.2 },
  ],
  "puppy-town": [
    { emoji: "🐶", top: "8%", left: "8%", size: 4, opacity: 0.16, rotate: -6, delay: 0 },
    { emoji: "🐶", bottom: "10%", right: "6%", size: 3.5, opacity: 0.14, rotate: 10, delay: 0.5 },
    { emoji: "🦴", top: "45%", right: "20%", size: 2.5, opacity: 0.11, delay: 0.3 },
    { emoji: "🏠", bottom: "28%", left: "15%", size: 2.5, opacity: 0.1, delay: 0.8 },
  ],
  "fox-forest": [
    { emoji: "🦊", top: "12%", left: "5%", size: 4, opacity: 0.16, rotate: -8, delay: 0 },
    { emoji: "🌲", top: "8%", right: "8%", size: 3.5, opacity: 0.12, delay: 0.3 },
    { emoji: "🦊", bottom: "15%", right: "15%", size: 3, opacity: 0.13, rotate: 12, delay: 0.6 },
    { emoji: "🍂", bottom: "30%", left: "18%", size: 2.5, opacity: 0.1, delay: 0.9 },
  ],
  "penguin-snow": [
    { emoji: "🐧", top: "10%", left: "10%", size: 4, opacity: 0.16, delay: 0 },
    { emoji: "❄️", top: "25%", right: "12%", size: 2.5, opacity: 0.12, delay: 0.4 },
    { emoji: "🐧", bottom: "12%", right: "8%", size: 3.5, opacity: 0.14, rotate: 5, delay: 0.7 },
    { emoji: "⛄", bottom: "28%", left: "12%", size: 3, opacity: 0.11, delay: 0.2 },
  ],
  "koala-theme": [
    { emoji: "🐨", top: "10%", left: "8%", size: 4, opacity: 0.16, delay: 0 },
    { emoji: "🌿", top: "40%", right: "10%", size: 3, opacity: 0.11, delay: 0.4 },
    { emoji: "🐨", bottom: "15%", right: "12%", size: 3, opacity: 0.13, rotate: -8, delay: 0.7 },
  ],
  "otter-theme": [
    { emoji: "🦦", top: "12%", left: "6%", size: 4, opacity: 0.16, delay: 0 },
    { emoji: "💧", top: "30%", right: "15%", size: 2.5, opacity: 0.1, delay: 0.3 },
    { emoji: "🦦", bottom: "14%", right: "10%", size: 3.5, opacity: 0.14, rotate: 10, delay: 0.6 },
  ],
  "hamster-theme": [
    { emoji: "🐹", top: "10%", left: "8%", size: 4, opacity: 0.16, delay: 0 },
    { emoji: "🌻", top: "35%", right: "12%", size: 3, opacity: 0.11, delay: 0.4 },
    { emoji: "🐹", bottom: "12%", right: "8%", size: 3.5, opacity: 0.14, rotate: -6, delay: 0.7 },
  ],
  "unicorn-theme": [
    { emoji: "🦄", top: "8%", left: "8%", size: 4.5, opacity: 0.16, delay: 0 },
    { emoji: "✨", top: "25%", right: "15%", size: 2.5, opacity: 0.12, delay: 0.3 },
    { emoji: "🦄", bottom: "10%", right: "10%", size: 3.5, opacity: 0.13, rotate: 8, delay: 0.6 },
    { emoji: "🌈", bottom: "30%", left: "10%", size: 3, opacity: 0.1, delay: 0.9 },
  ],
  "frog-garden": [
    { emoji: "🐸", top: "10%", left: "6%", size: 4, opacity: 0.16, delay: 0 },
    { emoji: "🪷", top: "40%", right: "10%", size: 3, opacity: 0.12, delay: 0.4 },
    { emoji: "🐸", bottom: "12%", right: "14%", size: 3.5, opacity: 0.14, rotate: -10, delay: 0.7 },
    { emoji: "🌿", bottom: "28%", left: "15%", size: 2.5, opacity: 0.1, delay: 0.2 },
  ],
  "potato-theme": [
    { emoji: "🥔", top: "10%", left: "8%", size: 5, opacity: 0.18, rotate: -12, delay: 0 },
    { emoji: "🥔", bottom: "15%", right: "10%", size: 4, opacity: 0.14, rotate: 15, delay: 0.5 },
    { emoji: "✨", top: "35%", right: "20%", size: 2.5, opacity: 0.12, delay: 0.3 },
  ],
  "bamboo-theme": [
    { emoji: "🎋", top: "8%", left: "5%", size: 4.5, opacity: 0.17, rotate: -8, delay: 0 },
    { emoji: "🎋", top: "30%", right: "8%", size: 3.5, opacity: 0.14, rotate: 12, delay: 0.4 },
    { emoji: "🌿", bottom: "20%", left: "12%", size: 3, opacity: 0.12, delay: 0.7 },
    { emoji: "💚", bottom: "10%", right: "15%", size: 2.5, opacity: 0.1, delay: 0.2 },
  ],
  "potato-bamboo-friendship": [
    { emoji: "🥔", top: "10%", left: "6%", size: 4.5, opacity: 0.17, rotate: -10, delay: 0 },
    { emoji: "🎋", top: "12%", right: "8%", size: 4.5, opacity: 0.17, rotate: 8, delay: 0.3 },
    { emoji: "🥔", bottom: "12%", right: "12%", size: 3.5, opacity: 0.13, rotate: 12, delay: 0.6 },
    { emoji: "🎋", bottom: "15%", left: "10%", size: 3.5, opacity: 0.13, rotate: -8, delay: 0.9 },
    { emoji: "💚", top: "40%", left: "45%", size: 2.5, opacity: 0.1, delay: 0.5 },
  ],
  "cozy-study": [
    { emoji: "📚", top: "10%", left: "8%", size: 3.5, opacity: 0.14, delay: 0 },
    { emoji: "🥔", top: "15%", right: "10%", size: 3.5, opacity: 0.15, rotate: -8, delay: 0.3 },
    { emoji: "🎋", bottom: "18%", left: "12%", size: 3.5, opacity: 0.15, rotate: 10, delay: 0.6 },
    { emoji: "☕", bottom: "12%", right: "8%", size: 3, opacity: 0.12, delay: 0.2 },
    { emoji: "✏️", top: "45%", right: "18%", size: 2.5, opacity: 0.1, delay: 0.8 },
  ],
  "pastel-dream": [
    { emoji: "🌸", top: "10%", left: "10%", size: 3.5, opacity: 0.14, delay: 0 },
    { emoji: "☁️", top: "8%", right: "12%", size: 3, opacity: 0.12, delay: 0.4 },
    { emoji: "💫", bottom: "15%", right: "10%", size: 2.5, opacity: 0.11, delay: 0.7 },
    { emoji: "🦋", bottom: "25%", left: "15%", size: 3, opacity: 0.12, delay: 0.2 },
  ],
  "kawaii-theme": [
    { emoji: "💖", top: "10%", left: "8%", size: 3.5, opacity: 0.15, delay: 0 },
    { emoji: "🎀", top: "35%", right: "10%", size: 3, opacity: 0.12, delay: 0.4 },
    { emoji: "⭐", bottom: "12%", right: "12%", size: 2.5, opacity: 0.11, delay: 0.7 },
    { emoji: "🐰", bottom: "20%", left: "10%", size: 3, opacity: 0.13, delay: 0.2 },
  ],
  "dark-cute": [
    { emoji: "🌙", top: "8%", right: "10%", size: 4, opacity: 0.2, delay: 0 },
    { emoji: "🥔", top: "20%", left: "8%", size: 3.5, opacity: 0.15, rotate: -8, delay: 0.4 },
    { emoji: "🎋", bottom: "15%", right: "8%", size: 3.5, opacity: 0.15, rotate: 10, delay: 0.7 },
    { emoji: "⭐", top: "45%", left: "20%", size: 2, opacity: 0.12, delay: 0.2 },
  ],
  "dark-midnight": [
    { emoji: "🌌", top: "8%", left: "10%", size: 4, opacity: 0.2, delay: 0 },
    { emoji: "⭐", top: "25%", right: "15%", size: 2.5, opacity: 0.15, delay: 0.3 },
    { emoji: "🌙", bottom: "12%", right: "10%", size: 3.5, opacity: 0.18, delay: 0.6 },
    { emoji: "✨", bottom: "30%", left: "12%", size: 2, opacity: 0.12, delay: 0.9 },
  ],
  "dark-forest": [
    { emoji: "🌲", top: "10%", left: "6%", size: 4, opacity: 0.18, delay: 0 },
    { emoji: "🦊", top: "35%", right: "10%", size: 3, opacity: 0.14, delay: 0.4 },
    { emoji: "🌲", bottom: "12%", right: "8%", size: 3.5, opacity: 0.16, delay: 0.7 },
    { emoji: "🍄", bottom: "28%", left: "15%", size: 2.5, opacity: 0.12, delay: 0.2 },
  ],
  "dark-rose": [
    { emoji: "🥀", top: "10%", left: "8%", size: 4, opacity: 0.18, delay: 0 },
    { emoji: "🦇", top: "8%", right: "12%", size: 2.5, opacity: 0.12, delay: 0.3 },
    { emoji: "🥀", bottom: "14%", right: "10%", size: 3.5, opacity: 0.16, delay: 0.6 },
    { emoji: "💜", bottom: "30%", left: "12%", size: 2.5, opacity: 0.12, delay: 0.9 },
  ],
  "dark-ocean": [
    { emoji: "🌊", top: "8%", left: "8%", size: 4, opacity: 0.18, delay: 0 },
    { emoji: "🐙", top: "30%", right: "10%", size: 3, opacity: 0.14, delay: 0.4 },
    { emoji: "🐚", bottom: "15%", left: "10%", size: 3, opacity: 0.14, delay: 0.7 },
    { emoji: "🌊", bottom: "10%", right: "8%", size: 3.5, opacity: 0.16, delay: 0.2 },
  ],
  "dark-potato": [
    { emoji: "🥔", top: "10%", left: "8%", size: 5, opacity: 0.2, rotate: -10, delay: 0 },
    { emoji: "🌙", top: "8%", right: "12%", size: 3, opacity: 0.14, delay: 0.4 },
    { emoji: "🥔", bottom: "12%", right: "10%", size: 4, opacity: 0.17, rotate: 12, delay: 0.7 },
    { emoji: "✨", bottom: "30%", left: "15%", size: 2, opacity: 0.12, delay: 0.2 },
  ],
  "dark-bamboo": [
    { emoji: "🎋", top: "8%", left: "6%", size: 4.5, opacity: 0.18, rotate: -8, delay: 0 },
    { emoji: "🌙", top: "25%", right: "12%", size: 3, opacity: 0.14, delay: 0.3 },
    { emoji: "🎋", bottom: "14%", right: "8%", size: 4, opacity: 0.17, rotate: 10, delay: 0.6 },
    { emoji: "🐼", bottom: "25%", left: "10%", size: 3, opacity: 0.13, delay: 0.9 },
  ],
  "dark-galaxy": [
    { emoji: "✨", top: "10%", left: "10%", size: 3, opacity: 0.18, delay: 0 },
    { emoji: "🪐", top: "8%", right: "8%", size: 4, opacity: 0.17, delay: 0.3 },
    { emoji: "⭐", bottom: "20%", left: "15%", size: 2.5, opacity: 0.14, delay: 0.6 },
    { emoji: "🌠", bottom: "10%", right: "10%", size: 3.5, opacity: 0.16, delay: 0.9 },
  ],
  "dark-coffee": [
    { emoji: "☕", top: "10%", left: "8%", size: 4, opacity: 0.18, delay: 0 },
    { emoji: "🌙", top: "30%", right: "12%", size: 3, opacity: 0.14, delay: 0.4 },
    { emoji: "📖", bottom: "18%", left: "10%", size: 3, opacity: 0.14, delay: 0.7 },
    { emoji: "☕", bottom: "10%", right: "8%", size: 3.5, opacity: 0.16, delay: 0.2 },
  ],
  "dark-study": [
    { emoji: "📖", top: "10%", left: "8%", size: 3.5, opacity: 0.16, delay: 0 },
    { emoji: "🥔", top: "15%", right: "10%", size: 3.5, opacity: 0.15, delay: 0.3 },
    { emoji: "🎋", bottom: "15%", left: "8%", size: 3.5, opacity: 0.15, delay: 0.6 },
    { emoji: "💡", bottom: "28%", right: "12%", size: 2.5, opacity: 0.12, delay: 0.9 },
  ],
  "dark-cherry": [
    { emoji: "🍒", top: "10%", left: "8%", size: 4, opacity: 0.18, delay: 0 },
    { emoji: "🌙", top: "25%", right: "15%", size: 3, opacity: 0.14, delay: 0.4 },
    { emoji: "🍒", bottom: "12%", right: "10%", size: 3.5, opacity: 0.16, delay: 0.7 },
    { emoji: "💗", bottom: "30%", left: "12%", size: 2.5, opacity: 0.12, delay: 0.2 },
  ],
  "dark-nebula": [
    { emoji: "🪐", top: "8%", left: "10%", size: 4, opacity: 0.18, delay: 0 },
    { emoji: "✨", top: "30%", right: "12%", size: 3, opacity: 0.15, delay: 0.3 },
    { emoji: "🌌", bottom: "12%", right: "8%", size: 3.5, opacity: 0.17, delay: 0.6 },
    { emoji: "💫", bottom: "28%", left: "15%", size: 2.5, opacity: 0.13, delay: 0.9 },
  ],
  "dark-bunny": [
    { emoji: "🐰", top: "10%", left: "8%", size: 4, opacity: 0.18, delay: 0 },
    { emoji: "🌙", top: "8%", right: "12%", size: 3, opacity: 0.14, delay: 0.3 },
    { emoji: "🐰", bottom: "12%", right: "10%", size: 3.5, opacity: 0.16, delay: 0.6 },
    { emoji: "⭐", bottom: "30%", left: "12%", size: 2.5, opacity: 0.12, delay: 0.9 },
  ],
  "dark-panda": [
    { emoji: "🐼", top: "10%", left: "8%", size: 4, opacity: 0.18, delay: 0 },
    { emoji: "🎋", top: "30%", right: "10%", size: 3.5, opacity: 0.14, delay: 0.4 },
    { emoji: "🐼", bottom: "12%", right: "8%", size: 3.5, opacity: 0.16, delay: 0.7 },
    { emoji: "🌙", bottom: "28%", left: "15%", size: 2.5, opacity: 0.12, delay: 0.2 },
  ],
  "cartoon-sunset": [
    { emoji: "🌅", top: "5%", left: "50%", size: 4, opacity: 0.14, delay: 0 },
    { emoji: "☁️", top: "20%", left: "8%", size: 3, opacity: 0.11, delay: 0.4 },
    { emoji: "🎨", bottom: "15%", right: "10%", size: 3.5, opacity: 0.12, delay: 0.7 },
    { emoji: "🦊", bottom: "25%", left: "12%", size: 3, opacity: 0.13, rotate: -8, delay: 0.2 },
  ],
  "cartoon-ocean": [
    { emoji: "🐠", top: "12%", left: "10%", size: 3.5, opacity: 0.15, delay: 0 },
    { emoji: "🌊", top: "8%", right: "8%", size: 4, opacity: 0.12, delay: 0.3 },
    { emoji: "🐙", bottom: "15%", right: "12%", size: 3.5, opacity: 0.13, delay: 0.6 },
    { emoji: "🐚", bottom: "28%", left: "15%", size: 2.5, opacity: 0.11, delay: 0.9 },
  ],
  "cartoon-candy": [
    { emoji: "🍬", top: "10%", left: "8%", size: 3.5, opacity: 0.15, delay: 0 },
    { emoji: "🍭", top: "30%", right: "10%", size: 3.5, opacity: 0.13, delay: 0.4 },
    { emoji: "🧁", bottom: "12%", right: "8%", size: 3, opacity: 0.12, delay: 0.7 },
    { emoji: "🍩", bottom: "25%", left: "12%", size: 2.5, opacity: 0.11, delay: 0.2 },
  ],
  "bmw-inspired": [
    { emoji: "🏎️", top: "12%", left: "5%", size: 4, opacity: 0.14, rotate: -5, delay: 0 },
    { emoji: "🔵", top: "10%", right: "12%", size: 3, opacity: 0.12, delay: 0.4 },
    { emoji: "🏎️", bottom: "15%", right: "8%", size: 3.5, opacity: 0.13, rotate: 8, delay: 0.7 },
  ],
  "porsche-inspired": [
    { emoji: "🏎️", top: "10%", left: "8%", size: 4, opacity: 0.14, delay: 0 },
    { emoji: "⚡", top: "25%", right: "15%", size: 3, opacity: 0.12, delay: 0.4 },
    { emoji: "🏁", bottom: "18%", left: "10%", size: 3, opacity: 0.11, delay: 0.7 },
    { emoji: "🏎️", bottom: "10%", right: "10%", size: 3.5, opacity: 0.13, rotate: -8, delay: 0.2 },
  ],
  "lamborghini-inspired": [
    { emoji: "🏎️", top: "8%", left: "6%", size: 4.5, opacity: 0.15, rotate: -6, delay: 0 },
    { emoji: "🐂", top: "30%", right: "10%", size: 3.5, opacity: 0.12, delay: 0.4 },
    { emoji: "🔥", bottom: "20%", left: "15%", size: 3, opacity: 0.11, delay: 0.7 },
    { emoji: "🏎️", bottom: "10%", right: "8%", size: 4, opacity: 0.14, rotate: 10, delay: 0.2 },
  ],
  "racing-garage": [
    { emoji: "🏎️", top: "10%", left: "8%", size: 4, opacity: 0.14, delay: 0 },
    { emoji: "🔧", top: "35%", right: "12%", size: 3, opacity: 0.11, delay: 0.4 },
    { emoji: "🏁", bottom: "15%", left: "10%", size: 3, opacity: 0.12, delay: 0.7 },
    { emoji: "🏎️", bottom: "8%", right: "6%", size: 3.5, opacity: 0.13, rotate: -8, delay: 0.2 },
  ],
  "neon-supercar": [
    { emoji: "🏎️", top: "10%", left: "5%", size: 4.5, opacity: 0.18, rotate: -8, delay: 0 },
    { emoji: "⚡", top: "8%", right: "10%", size: 3.5, opacity: 0.15, delay: 0.3 },
    { emoji: "💜", top: "40%", left: "20%", size: 2.5, opacity: 0.12, delay: 0.6 },
    { emoji: "🏎️", bottom: "12%", right: "8%", size: 4, opacity: 0.16, rotate: 12, delay: 0.9 },
  ],
};
