// ─── Theme & Mascot ───────────────────────────────────────────────
export type ThemeId =
  | "bunny-paradise" | "panda-bamboo" | "teddy-dreamland" | "kitty-cafe"
  | "puppy-town" | "fox-forest" | "penguin-snow" | "koala-theme"
  | "otter-theme" | "hamster-theme" | "unicorn-theme" | "frog-garden"
  | "potato-theme" | "bamboo-theme" | "potato-bamboo-friendship"
  | "cozy-study" | "pastel-dream" | "kawaii-theme"
  | "dark-cute" | "dark-midnight" | "dark-forest" | "dark-rose"
  | "dark-ocean" | "dark-potato" | "dark-bamboo" | "dark-galaxy"
  | "dark-coffee" | "dark-study" | "dark-cherry" | "dark-nebula"
  | "dark-bunny" | "dark-panda"
  | "cartoon-sunset" | "cartoon-ocean" | "cartoon-candy"
  | "bmw-inspired" | "porsche-inspired" | "lamborghini-inspired"
  | "racing-garage" | "neon-supercar";

export type MascotId = "potato" | "bamboo" | "bunny" | "panda" | "teddy";
export type PetId = "potato" | "bamboo" | "bunny" | "panda" | "hamster" | "otter";

// ─── Privacy ────────────────────────────────────────────────────
export type PrivacyLevel = "only-me" | "selected-friends" | "close-friends" | "all-friends";

export type MessageType =
  | "text" | "voice" | "photo" | "video" | "audio"
  | "pdf" | "doc" | "code" | "zip" | "file";

export type ReactionEmoji = "💜" | "🥔" | "🎋" | "😂" | "😍" | "🔥" | "👏" | "🎉";

export type GameId =
  | "racing" | "bike-racing" | "ludo" | "team-ludo" | "carrom" | "team-carrom"
  | "puzzle" | "memory" | "match3" | "arcade" | "dressup" | "farm-pet";

export type NotificationType =
  | "like" | "comment" | "friend-request" | "follow" | "follow-request" | "message" | "study-invite"
  | "game-invite" | "achievement" | "reward" | "call";

// ─── User & Auth ──────────────────────────────────────────────────
export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  email: string;
  avatar: string;
  bio: string;
  isPrivate: boolean;
  isCloseFriend: boolean;
  isFriend: boolean;
  selectedFriend: boolean;
  passwordHash?: string;
  joinedAt: string;
  streak: number;
  lastActiveDate: string;
  // Follow system
  followerCount: number;
  followingCount: number;
}

export interface Follow {
  id: string;
  followerId: string;  // who is following
  followingId: string; // who is being followed
  createdAt: string;
}

export interface FollowRequest {
  id: string;
  fromId: string;
  toId: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

export interface Block {
  id: string;
  blockerId: string;
  blockedId: string;
  createdAt: string;
}

export interface Mute {
  id: string;
  muterId: string;
  mutedId: string;
  muteMessages: boolean;
  mutePosts: boolean;
  createdAt: string;
}

export interface MessageRequest {
  id: string;
  fromId: string;
  toId: string;
  chatId: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

export interface AuthSession {
  userId: string;
  token: string;
  createdAt: string;
}

export interface FriendRequest {
  id: string;
  fromId: string;
  toId: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

// ─── Feed ─────────────────────────────────────────────────────────
export interface Comment {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
}

export interface PostReaction {
  userId: string;
  emoji: ReactionEmoji;
}

export interface Post {
  id: string;
  authorId: string;
  caption: string;
  imageUrl?: string;
  videoUrl?: string;
  voiceUrl?: string;
  voiceDuration?: number;
  statusText?: string;
  privacy: PrivacyLevel;
  selectedFriendIds?: string[];
  createdAt: string;
  likes: string[];
  reactions: PostReaction[];
  comments: Comment[];
  bookmarks: string[];
}

export interface Story {
  id: string;
  authorId: string;
  mediaUrl?: string;
  mediaType: "photo" | "video" | "text";
  caption?: string;
  privacy: PrivacyLevel;
  createdAt: string;
  expiresAt: string;
  views: string[];
}

// ─── Chat ─────────────────────────────────────────────────────────
export interface ChatFile {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  url: string;
  pinned: boolean;
  favorite: boolean;
  uploadedAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  type: MessageType;
  content: string;
  fileName?: string;
  mimeType?: string;
  fileSize?: number;
  duration?: number;
  reactions: PostReaction[];
  readBy: string[];
  createdAt: string;
}

export interface Chat {
  id: string;
  name?: string;
  isGroup: boolean;
  participantIds: string[];
  messages: ChatMessage[];
  files: ChatFile[];
  typingUserIds: string[];
  lastReadAt: Record<string, string>;
  pinnedMessageIds: string[];
}

// ─── Study ────────────────────────────────────────────────────────
export interface StudyGoal {
  id: string;
  text: string;
  completed: boolean;
  createdBy: string;
}

export interface StudyNote {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
}

export interface StudyRoom {
  id: string;
  name: string;
  code: string;
  leaderId: string;
  memberIds: string[];
  isPublic: boolean;
  focusMode: boolean;
  pomodoroMinutes: number;
  pomodoroActive: boolean;
  pomodoroStartedAt?: string;
  goals: StudyGoal[];
  notes: StudyNote[];
  sharedDocs: ChatFile[];
  createdAt: string;
}

// ─── Games ────────────────────────────────────────────────────────
export interface GameRoom {
  id: string;
  gameId: GameId;
  code: string;
  hostId: string;
  playerIds: string[];
  maxPlayers: number;
  status: "waiting" | "playing" | "finished";
  scores: Record<string, number>;
}

export interface Achievement {
  id: string;
  title: string;
  emoji: string;
  description: string;
  unlockedAt?: string;
}

export interface GameMeta {
  id: GameId;
  title: string;
  emoji: string;
  description: string;
  mascot: MascotId;
  maxPlayers: number;
  multiplayer: boolean;
}

// ─── Pets & Rewards ───────────────────────────────────────────────
export interface VirtualPet {
  id: PetId;
  name: string;
  level: number;
  xp: number;
  hunger: number;
  happiness: number;
  accessories: string[];
}

export interface PrivacySettings {
  defaultPostPrivacy: PrivacyLevel;
  allowDMsFrom: "nobody" | "friends" | "close-friends";
  showOnlineStatus: boolean;
  allowVoiceNotes: boolean;
  allowPhotoSharing: boolean;
  allowVideoSharing: boolean;
  allowFileSharing: boolean;
  hideFromSearch: boolean;
  readReceipts: boolean;
  closeFriendsOnlyStories: boolean;
  requireFriendApproval: boolean;
}

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  fromUserId?: string;
  link?: string;
  read: boolean;
  createdAt: string;
}

export interface AppState {
  currentUserId: string;
  users: UserProfile[];
  posts: Post[];
  stories: Story[];
  chats: Chat[];
  friendRequests: FriendRequest[];
  follows: Follow[];
  followRequests: FollowRequest[];
  blocks: Block[];
  mutes: Mute[];
  messageRequests: MessageRequest[];
  studyRooms: StudyRoom[];
  gameRooms: GameRoom[];
  notifications: AppNotification[];
  privacy: PrivacySettings;
  themeId: ThemeId;
  focusCoins: number;
  pet: VirtualPet;
  achievements: Achievement[];
  unlockedThemes: ThemeId[];
  unlockedSkins: string[];
  dailyStreak: number;
  registeredAccounts: { email: string; passwordHash: string; userId: string }[];
}

// Legacy alias
export type User = UserProfile;
