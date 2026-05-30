import type { ThemeId } from "./types";

export interface AppTheme {
  id: ThemeId;
  name: string;
  emoji: string;
  category: "cute" | "special" | "cartoon" | "car" | "dark";
  bg: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  accent: string;
  accentSoft: string;
  border: string;
  gradient: string;
  chatBubbleMe: string;
  chatBubbleOther: string;
  mascotPotato: string;
  mascotBamboo: string;
  sticker: string;
  loadingEmoji: string;
}

function makeTheme(
  id: ThemeId,
  name: string,
  emoji: string,
  category: AppTheme["category"],
  colors: {
    bg: string; surface: string; surfaceAlt: string; text: string;
    textMuted: string; accent: string; accentSoft: string; border: string;
    grad1: string; grad2: string; grad3?: string;
    bubbleMe?: string; bubbleOther?: string;
  },
  sticker = "✨"
): AppTheme {
  const g3 = colors.grad3 ?? colors.grad1;
  return {
    id, name, emoji, category, sticker,
    bg: colors.bg,
    surface: colors.surface,
    surfaceAlt: colors.surfaceAlt,
    text: colors.text,
    textMuted: colors.textMuted,
    accent: colors.accent,
    accentSoft: colors.accentSoft,
    border: colors.border,
    gradient: `linear-gradient(135deg, ${colors.grad1} 0%, ${colors.grad2} 50%, ${g3} 100%)`,
    chatBubbleMe: colors.bubbleMe ?? colors.accent,
    chatBubbleOther: colors.bubbleOther ?? colors.surfaceAlt,
    mascotPotato: "#D69E2E",
    mascotBamboo: "#68D391",
    loadingEmoji: emoji,
  };
}

export const themes: Record<ThemeId, AppTheme> = {
  "bunny-paradise": makeTheme("bunny-paradise", "Bunny Paradise", "🐰", "cute",
    { bg: "#FFF0F6", surface: "#FFF", surfaceAlt: "#FED7E2", text: "#702459", textMuted: "#B83280", accent: "#ED64A6", accentSoft: "#FBB6CE", border: "#FBB6CE", grad1: "#FED7E2", grad2: "#FFF0F6", grad3: "#E9D8FD" }, "🐰"),
  "panda-bamboo": makeTheme("panda-bamboo", "Panda Bamboo World", "🐼", "cute",
    { bg: "#F0FFF4", surface: "#FFF", surfaceAlt: "#C6F6D5", text: "#22543D", textMuted: "#38A169", accent: "#48BB78", accentSoft: "#C6F6D5", border: "#9AE6B4", grad1: "#C6F6D5", grad2: "#F0FFF4", grad3: "#E2E8F0" }, "🐼"),
  "teddy-dreamland": makeTheme("teddy-dreamland", "Teddy Bear Dreamland", "🧸", "cute",
    { bg: "#FFFAF0", surface: "#FFF", surfaceAlt: "#FEEBC8", text: "#744210", textMuted: "#B7791F", accent: "#DD6B20", accentSoft: "#FEEBC8", border: "#FBD38D", grad1: "#FEEBC8", grad2: "#FFFAF0", grad3: "#FED7D7" }, "🧸"),
  "kitty-cafe": makeTheme("kitty-cafe", "Kitty Café", "🐱", "cute",
    { bg: "#FFF5F7", surface: "#FFF", surfaceAlt: "#FED7E2", text: "#702459", textMuted: "#D53F8C", accent: "#F687B3", accentSoft: "#FED7E2", border: "#FBB6CE", grad1: "#FED7E2", grad2: "#FFF5F7", grad3: "#FEEBC8" }, "🐱"),
  "puppy-town": makeTheme("puppy-town", "Puppy Town", "🐶", "cute",
    { bg: "#FFFFF0", surface: "#FFF", surfaceAlt: "#FEFCBF", text: "#744210", textMuted: "#D69E2E", accent: "#ECC94B", accentSoft: "#FEFCBF", border: "#FAF089", grad1: "#FEFCBF", grad2: "#FFFFF0", grad3: "#FEEBC8" }, "🐶"),
  "fox-forest": makeTheme("fox-forest", "Fox Forest", "🦊", "cute",
    { bg: "#FFFAF0", surface: "#FFF", surfaceAlt: "#FEEBC8", text: "#7B341E", textMuted: "#C05621", accent: "#ED8936", accentSoft: "#FEEBC8", border: "#FBD38D", grad1: "#FEEBC8", grad2: "#C6F6D5", grad3: "#FFFAF0" }, "🦊"),
  "penguin-snow": makeTheme("penguin-snow", "Penguin Snow World", "🐧", "cute",
    { bg: "#EBF8FF", surface: "#FFF", surfaceAlt: "#BEE3F8", text: "#2A4365", textMuted: "#4299E1", accent: "#63B3ED", accentSoft: "#BEE3F8", border: "#90CDF4", grad1: "#BEE3F8", grad2: "#EBF8FF", grad3: "#E2E8F0" }, "🐧"),
  "koala-theme": makeTheme("koala-theme", "Koala Theme", "🐨", "cute",
    { bg: "#F7FAFC", surface: "#FFF", surfaceAlt: "#E2E8F0", text: "#2D3748", textMuted: "#718096", accent: "#A0AEC0", accentSoft: "#E2E8F0", border: "#CBD5E0", grad1: "#E2E8F0", grad2: "#F7FAFC", grad3: "#C6F6D5" }, "🐨"),
  "otter-theme": makeTheme("otter-theme", "Otter Theme", "🦦", "cute",
    { bg: "#E6FFFA", surface: "#FFF", surfaceAlt: "#B2F5EA", text: "#234E52", textMuted: "#319795", accent: "#38B2AC", accentSoft: "#B2F5EA", border: "#81E6D9", grad1: "#B2F5EA", grad2: "#E6FFFA", grad3: "#BEE3F8" }, "🦦"),
  "hamster-theme": makeTheme("hamster-theme", "Hamster Theme", "🐹", "cute",
    { bg: "#FFFAF0", surface: "#FFF", surfaceAlt: "#FEEBC8", text: "#744210", textMuted: "#D69E2E", accent: "#F6AD55", accentSoft: "#FEEBC8", border: "#FBD38D", grad1: "#FEEBC8", grad2: "#FED7D7", grad3: "#FFFAF0" }, "🐹"),
  "unicorn-theme": makeTheme("unicorn-theme", "Unicorn Theme", "🦄", "cute",
    { bg: "#FAF5FF", surface: "#FFF", surfaceAlt: "#E9D8FD", text: "#44337A", textMuted: "#805AD5", accent: "#B794F6", accentSoft: "#E9D8FD", border: "#D6BCFA", grad1: "#E9D8FD", grad2: "#FED7E2", grad3: "#BEE3F8" }, "🦄"),
  "frog-garden": makeTheme("frog-garden", "Frog Garden", "🐸", "cute",
    { bg: "#F0FFF4", surface: "#FFF", surfaceAlt: "#C6F6D5", text: "#22543D", textMuted: "#276749", accent: "#48BB78", accentSoft: "#C6F6D5", border: "#9AE6B4", grad1: "#C6F6D5", grad2: "#FEFCBF", grad3: "#F0FFF4" }, "🐸"),
  "potato-theme": makeTheme("potato-theme", "Potato Theme", "🥔", "special",
    { bg: "#FFFAF0", surface: "#FFF", surfaceAlt: "#FEEBC8", text: "#744210", textMuted: "#B7791F", accent: "#D69E2E", accentSoft: "#FEEBC8", border: "#FBD38D", grad1: "#FEEBC8", grad2: "#FAF089", grad3: "#FFFAF0" }, "🥔"),
  "bamboo-theme": makeTheme("bamboo-theme", "Bamboo Theme", "🎋", "special",
    { bg: "#F0FFF4", surface: "#FFF", surfaceAlt: "#C6F6D5", text: "#22543D", textMuted: "#276749", accent: "#38A169", accentSoft: "#C6F6D5", border: "#9AE6B4", grad1: "#C6F6D5", grad2: "#9AE6B4", grad3: "#F0FFF4" }, "🎋"),
  "potato-bamboo-friendship": makeTheme("potato-bamboo-friendship", "Potato & Bamboo", "🥔🎋", "special",
    { bg: "#F5F0FF", surface: "#FFF", surfaceAlt: "#E9D8FD", text: "#3D2E5C", textMuted: "#8B7BA8", accent: "#B794F6", accentSoft: "#E9D8FD", border: "#DDD0F5", grad1: "#FEEBC8", grad2: "#C6F6D5", grad3: "#E9D8FD" }, "💚"),
  "cozy-study": makeTheme("cozy-study", "Cozy Study", "📚", "special",
    { bg: "#FFFAF0", surface: "#FFF", surfaceAlt: "#FEEBC8", text: "#4A3728", textMuted: "#8B6914", accent: "#C4A882", accentSoft: "#FEEBC8", border: "#E8D5B7", grad1: "#FEEBC8", grad2: "#E8D5B7", grad3: "#FFFAF0" }, "📚"),
  "pastel-dream": makeTheme("pastel-dream", "Pastel Dream", "🌸", "special",
    { bg: "#FFF5F7", surface: "#FFF", surfaceAlt: "#FED7E2", text: "#5C2E3D", textMuted: "#A87B8B", accent: "#F687B3", accentSoft: "#FED7E2", border: "#FBB6CE", grad1: "#FED7E2", grad2: "#E9D8FD", grad3: "#BEE3F8" }, "🌸"),
  "kawaii-theme": makeTheme("kawaii-theme", "Kawaii Theme", "💖", "special",
    { bg: "#FFF0F6", surface: "#FFF", surfaceAlt: "#FED7E2", text: "#702459", textMuted: "#D53F8C", accent: "#F687B3", accentSoft: "#FED7E2", border: "#FBB6CE", grad1: "#FED7E2", grad2: "#FEFCBF", grad3: "#E9D8FD" }, "💖"),
  "dark-cute": makeTheme("dark-cute", "Dark Cute Mode", "🌙", "dark",
    { bg: "#1A1625", surface: "#2D2640", surfaceAlt: "#3D3555", text: "#F5F0FF", textMuted: "#A89BC4", accent: "#B794F6", accentSoft: "#3D3555", border: "#4A4066", grad1: "#2D2640", grad2: "#1A1625", grad3: "#3D3555", bubbleMe: "#805AD5", bubbleOther: "#3D3555" }, "🌙"),
  "dark-midnight": makeTheme("dark-midnight", "Midnight Dream", "🌌", "dark",
    { bg: "#0B1020", surface: "#151B2E", surfaceAlt: "#1E2740", text: "#E8EEFF", textMuted: "#8B9DC3", accent: "#6C8CFF", accentSoft: "#1E2740", border: "#2A3555", grad1: "#151B2E", grad2: "#0B1020", grad3: "#1A1040", bubbleMe: "#5B7CFA", bubbleOther: "#1E2740" }, "🌌"),
  "dark-forest": makeTheme("dark-forest", "Moonlit Forest", "🌲", "dark",
    { bg: "#0D1A14", surface: "#152620", surfaceAlt: "#1E3328", text: "#E5F5EC", textMuted: "#7FA892", accent: "#4ADE80", accentSoft: "#1E3328", border: "#2A4035", grad1: "#152620", grad2: "#0D1A14", grad3: "#0F2818", bubbleMe: "#22C55E", bubbleOther: "#1E3328" }, "🌲"),
  "dark-rose": makeTheme("dark-rose", "Gothic Rose", "🥀", "dark",
    { bg: "#1A0F16", surface: "#2A1520", surfaceAlt: "#3A1F2E", text: "#FFE8F0", textMuted: "#C48FA8", accent: "#F472B6", accentSoft: "#3A1F2E", border: "#4A2A3A", grad1: "#2A1520", grad2: "#1A0F16", grad3: "#301828", bubbleMe: "#EC4899", bubbleOther: "#3A1F2E" }, "🥀"),
  "dark-ocean": makeTheme("dark-ocean", "Deep Ocean", "🌊", "dark",
    { bg: "#0A1520", surface: "#122030", surfaceAlt: "#1A2E42", text: "#E0F4FF", textMuted: "#7EB8D4", accent: "#22D3EE", accentSoft: "#1A2E42", border: "#243848", grad1: "#122030", grad2: "#0A1520", grad3: "#0E2840", bubbleMe: "#06B6D4", bubbleOther: "#1A2E42" }, "🌊"),
  "dark-potato": makeTheme("dark-potato", "Midnight Potato", "🥔", "dark",
    { bg: "#1A1408", surface: "#2A2010", surfaceAlt: "#3A2E18", text: "#FFF8E8", textMuted: "#C4A870", accent: "#F59E0B", accentSoft: "#3A2E18", border: "#4A3820", grad1: "#2A2010", grad2: "#1A1408", grad3: "#302010", bubbleMe: "#D97706", bubbleOther: "#3A2E18" }, "🥔"),
  "dark-bamboo": makeTheme("dark-bamboo", "Shadow Bamboo", "🎋", "dark",
    { bg: "#0A140E", surface: "#122018", surfaceAlt: "#1A2E22", text: "#E8FFF0", textMuted: "#7FB896", accent: "#34D399", accentSoft: "#1A2E22", border: "#243830", grad1: "#122018", grad2: "#0A140E", grad3: "#0E2818", bubbleMe: "#10B981", bubbleOther: "#1A2E22" }, "🎋"),
  "dark-galaxy": makeTheme("dark-galaxy", "Cosmic Galaxy", "✨", "dark",
    { bg: "#0C0A18", surface: "#16122A", surfaceAlt: "#221840", text: "#F0E8FF", textMuted: "#A78BFA", accent: "#A855F7", accentSoft: "#221840", border: "#332060", grad1: "#16122A", grad2: "#0C0A18", grad3: "#1A1040", bubbleMe: "#9333EA", bubbleOther: "#221840" }, "✨"),
  "dark-coffee": makeTheme("dark-coffee", "Cozy Coffee Night", "☕", "dark",
    { bg: "#141008", surface: "#221A10", surfaceAlt: "#302818", text: "#F5EDE0", textMuted: "#A89070", accent: "#D4A574", accentSoft: "#302818", border: "#403020", grad1: "#221A10", grad2: "#141008", grad3: "#281C10", bubbleMe: "#B8956A", bubbleOther: "#302818" }, "☕"),
  "dark-study": makeTheme("dark-study", "Night Study", "📖", "dark",
    { bg: "#101018", surface: "#1A1A28", surfaceAlt: "#242438", text: "#EEEEF8", textMuted: "#9090B0", accent: "#818CF8", accentSoft: "#242438", border: "#303048", grad1: "#1A1A28", grad2: "#101018", grad3: "#181830", bubbleMe: "#6366F1", bubbleOther: "#242438" }, "📖"),
  "dark-cherry": makeTheme("dark-cherry", "Dark Cherry", "🍒", "dark",
    { bg: "#180810", surface: "#281018", surfaceAlt: "#381820", text: "#FFE8EE", textMuted: "#C87088", accent: "#FB7185", accentSoft: "#381820", border: "#482030", grad1: "#281018", grad2: "#180810", grad3: "#300818", bubbleMe: "#F43F5E", bubbleOther: "#381820" }, "🍒"),
  "dark-nebula": makeTheme("dark-nebula", "Pink Nebula", "🪐", "dark",
    { bg: "#120818", surface: "#201028", surfaceAlt: "#301838", text: "#FCE8FF", textMuted: "#C084FC", accent: "#E879F9", accentSoft: "#301838", border: "#402048", grad1: "#201028", grad2: "#120818", grad3: "#281040", bubbleMe: "#D946EF", bubbleOther: "#301838" }, "🪐"),
  "dark-bunny": makeTheme("dark-bunny", "Moon Bunny", "🐰", "dark",
    { bg: "#140E18", surface: "#221828", surfaceAlt: "#302038", text: "#F8E8FF", textMuted: "#B088C8", accent: "#E879F9", accentSoft: "#302038", border: "#403048", grad1: "#221828", grad2: "#140E18", grad3: "#281830", bubbleMe: "#C026D3", bubbleOther: "#302038" }, "🐰"),
  "dark-panda": makeTheme("dark-panda", "Night Panda", "🐼", "dark",
    { bg: "#0E1014", surface: "#181C22", surfaceAlt: "#222830", text: "#E8EEF4", textMuted: "#8898A8", accent: "#94A3B8", accentSoft: "#222830", border: "#303840", grad1: "#181C22", grad2: "#0E1014", grad3: "#141820", bubbleMe: "#64748B", bubbleOther: "#222830" }, "🐼"),
  "cartoon-sunset": makeTheme("cartoon-sunset", "Sunset Toon", "🌅", "cartoon",
    { bg: "#FFF5EB", surface: "#FFF", surfaceAlt: "#FED7AA", text: "#7C2D12", textMuted: "#C2410C", accent: "#FB923C", accentSoft: "#FED7AA", border: "#FDBA74", grad1: "#FED7AA", grad2: "#FCA5A5", grad3: "#FEF08A" }, "🎨"),
  "cartoon-ocean": makeTheme("cartoon-ocean", "Ocean Toon", "🌊", "cartoon",
    { bg: "#ECFEFF", surface: "#FFF", surfaceAlt: "#A5F3FC", text: "#164E63", textMuted: "#0891B2", accent: "#22D3EE", accentSoft: "#A5F3FC", border: "#67E8F9", grad1: "#A5F3FC", grad2: "#BFDBFE", grad3: "#ECFEFF" }, "🐠"),
  "cartoon-candy": makeTheme("cartoon-candy", "Candy Toon", "🍬", "cartoon",
    { bg: "#FDF2F8", surface: "#FFF", surfaceAlt: "#FBCFE8", text: "#831843", textMuted: "#BE185D", accent: "#F472B6", accentSoft: "#FBCFE8", border: "#F9A8D4", grad1: "#FBCFE8", grad2: "#DDD6FE", grad3: "#BAE6FD" }, "🍭"),
  "bmw-inspired": makeTheme("bmw-inspired", "Precision Blue", "🔵", "car",
    { bg: "#EFF6FF", surface: "#FFF", surfaceAlt: "#DBEAFE", text: "#1E3A5F", textMuted: "#3B82F6", accent: "#2563EB", accentSoft: "#DBEAFE", border: "#93C5FD", grad1: "#DBEAFE", grad2: "#EFF6FF", grad3: "#E2E8F0" }, "🏎️"),
  "porsche-inspired": makeTheme("porsche-inspired", "Speed Silver", "⚡", "car",
    { bg: "#F8FAFC", surface: "#FFF", surfaceAlt: "#E2E8F0", text: "#1E293B", textMuted: "#64748B", accent: "#475569", accentSoft: "#E2E8F0", border: "#CBD5E0", grad1: "#E2E8F0", grad2: "#F8FAFC", grad3: "#FEF3C7" }, "🏁"),
  "lamborghini-inspired": makeTheme("lamborghini-inspired", "Neon Bull", "🐂", "car",
    { bg: "#FFFBEB", surface: "#FFF", surfaceAlt: "#FEF3C7", text: "#451A03", textMuted: "#D97706", accent: "#F59E0B", accentSoft: "#FEF3C7", border: "#FCD34D", grad1: "#FEF3C7", grad2: "#FFFBEB", grad3: "#FEEBC8" }, "🔥"),
  "racing-garage": makeTheme("racing-garage", "Racing Garage", "🔧", "car",
    { bg: "#F1F5F9", surface: "#FFF", surfaceAlt: "#E2E8F0", text: "#0F172A", textMuted: "#475569", accent: "#EF4444", accentSoft: "#FEE2E2", border: "#CBD5E0", grad1: "#E2E8F0", grad2: "#FEE2E2", grad3: "#F1F5F9" }, "🏎️"),
  "neon-supercar": makeTheme("neon-supercar", "Neon Supercar", "💜", "car",
    { bg: "#0F0A1A", surface: "#1A1225", surfaceAlt: "#2D1F45", text: "#F0E6FF", textMuted: "#A78BFA", accent: "#8B5CF6", accentSoft: "#2D1F45", border: "#4C1D95", grad1: "#2D1F45", grad2: "#0F0A1A", grad3: "#1E1B4B", bubbleMe: "#7C3AED", bubbleOther: "#2D1F45" }, "⚡"),
};

export const themeList = Object.values(themes);
export const defaultThemeId: ThemeId = "potato-bamboo-friendship";

export const themeCategories = [
  { id: "cute", label: "Cute Themes", emoji: "🌸" },
  { id: "special", label: "Special Themes", emoji: "✨" },
  { id: "dark", label: "Dark Themes", emoji: "🌙" },
  { id: "cartoon", label: "Cartoon Inspired", emoji: "🎨" },
  { id: "car", label: "Car Themes", emoji: "🏎️" },
] as const;
