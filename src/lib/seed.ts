import { ACHIEVEMENTS_SEED } from "./rewards";
import type { AppState, Follow, FollowRequest } from "./types";
import { generateCode, generateId } from "./storage";

const now = Date.now();
const hour = 3600000;
const day = 86400000;

export const defaultPrivacy: AppState["privacy"] = {
  defaultPostPrivacy: "close-friends",
  allowDMsFrom: "friends",
  showOnlineStatus: false,
  allowVoiceNotes: true,
  allowPhotoSharing: true,
  allowVideoSharing: true,
  allowFileSharing: true,
  hideFromSearch: true,
  readReceipts: true,
  closeFriendsOnlyStories: true,
  requireFriendApproval: true,
};

export const seedState: AppState = {
  currentUserId: "me",
  themeId: "potato-bamboo-friendship",
  privacy: defaultPrivacy,
  focusCoins: 120,
  dailyStreak: 3,
  unlockedThemes: [
    "potato-bamboo-friendship", "potato-theme", "bamboo-theme", "cozy-study", "pastel-dream",
    "dark-midnight", "dark-forest", "dark-study", "dark-coffee", "dark-ocean", "dark-potato", "dark-bamboo",
  ],
  unlockedSkins: ["default", "racing-potato"],
  registeredAccounts: [
    { email: "demo@cozy.world", passwordHash: "", userId: "me" },
  ],
  pet: {
    id: "potato",
    name: "Spud",
    level: 3,
    xp: 45,
    hunger: 70,
    happiness: 85,
    accessories: ["🎀"],
  },
  achievements: ACHIEVEMENTS_SEED.map((a) => ({
    ...a,
    unlockedAt: a.id === "first-post" ? new Date(now - day).toISOString() : undefined,
  })),
  users: [
    {
      id: "me", name: "You", handle: "@you", email: "demo@cozy.world",
      avatar: "🌟", bio: "Cozy digital world explorer 🥔🎋",
      isPrivate: true, isCloseFriend: true, isFriend: true, selectedFriend: true,
      joinedAt: new Date(now - 30 * day).toISOString(), streak: 3,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      followerCount: 3, followingCount: 3,
    },
    {
      id: "maya", name: "Maya", handle: "@maya", email: "maya@cozy.world",
      avatar: "🦋", bio: "Study buddy · close friend",
      isPrivate: true, isCloseFriend: true, isFriend: true, selectedFriend: true,
      joinedAt: new Date(now - 20 * day).toISOString(), streak: 5,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      followerCount: 2, followingCount: 2,
    },
    {
      id: "leo", name: "Leo", handle: "@leo", email: "leo@cozy.world",
      avatar: "🎸", bio: "Game night host · close friend",
      isPrivate: true, isCloseFriend: true, isFriend: true, selectedFriend: false,
      joinedAt: new Date(now - 15 * day).toISOString(), streak: 2,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      followerCount: 2, followingCount: 2,
    },
    {
      id: "sam", name: "Sam", handle: "@sam", email: "sam@cozy.world",
      avatar: "📷", bio: "Photographer · friend",
      isPrivate: false, isCloseFriend: false, isFriend: false, selectedFriend: false,
      joinedAt: new Date(now - 10 * day).toISOString(), streak: 1,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      followerCount: 1, followingCount: 0,
    },
    {
      id: "zoe", name: "Zoe", handle: "@zoe", email: "zoe@cozy.world",
      avatar: "🌸", bio: "Art lover & dreamer ✨",
      isPrivate: false, isCloseFriend: false, isFriend: false, selectedFriend: false,
      joinedAt: new Date(now - 5 * day).toISOString(), streak: 1,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      followerCount: 0, followingCount: 0,
    },
  ],
  friendRequests: [
    { id: "fr1", fromId: "sam", toId: "me", status: "pending", createdAt: new Date(now - 2 * hour).toISOString() },
  ],
  follows: [
    // me follows maya, leo, sam
    { id: generateId("flw"), followerId: "me", followingId: "maya", createdAt: new Date(now - 20 * day).toISOString() },
    { id: generateId("flw"), followerId: "me", followingId: "leo", createdAt: new Date(now - 15 * day).toISOString() },
    { id: generateId("flw"), followerId: "me", followingId: "sam", createdAt: new Date(now - 10 * day).toISOString() },
    // maya and leo follow me back
    { id: generateId("flw"), followerId: "maya", followingId: "me", createdAt: new Date(now - 19 * day).toISOString() },
    { id: generateId("flw"), followerId: "leo", followingId: "me", createdAt: new Date(now - 14 * day).toISOString() },
    // maya and leo follow each other
    { id: generateId("flw"), followerId: "maya", followingId: "leo", createdAt: new Date(now - 12 * day).toISOString() },
    { id: generateId("flw"), followerId: "leo", followingId: "maya", createdAt: new Date(now - 11 * day).toISOString() },
    // sam follows me
    { id: generateId("flw"), followerId: "sam", followingId: "me", createdAt: new Date(now - 9 * day).toISOString() },
  ] as Follow[],
  followRequests: [] as FollowRequest[],
  blocks: [],
  mutes: [],
  messageRequests: [],
  posts: [
    {
      id: "p1", authorId: "maya",
      caption: "Study session complete! 📚 Only close friends see this.",
      imageUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23C6F6D5' width='400' height='300' rx='24'/%3E%3Ctext x='200' y='160' text-anchor='middle' font-size='48'%3E📚%3C/text%3E%3C/svg%3E",
      privacy: "close-friends", createdAt: new Date(now - hour).toISOString(),
      likes: ["me"], reactions: [{ userId: "me", emoji: "💜" }],
      comments: [{ id: "c1", authorId: "leo", content: "Nice work! 🎉", createdAt: new Date(now - 30 * 60000).toISOString() }],
      bookmarks: [],
    },
    {
      id: "p2", authorId: "leo", caption: "New high score in Potato Grand Prix! 🏎️",
      privacy: "all-friends", createdAt: new Date(now - 2 * hour).toISOString(),
      likes: [], reactions: [], comments: [], bookmarks: ["me"],
    },
    {
      id: "p3", authorId: "me", caption: "Potato & Bamboo say hi! 🥔🎋",
      imageUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23FEEBC8' width='400' height='300' rx='24'/%3E%3Ctext x='200' y='140' text-anchor='middle' font-size='48'%3E🥔%3C/text%3E%3Ctext x='200' y='200' text-anchor='middle' font-size='48'%3E🎋%3C/text%3E%3C/svg%3E",
      privacy: "close-friends", createdAt: new Date(now - day).toISOString(),
      likes: ["maya", "leo"], reactions: [{ userId: "maya", emoji: "🥔" }],
      comments: [], bookmarks: [],
    },
  ],
  stories: [
    {
      id: "s1", authorId: "maya", mediaType: "text", caption: "Studying math 📐",
      privacy: "close-friends", createdAt: new Date(now - 2 * hour).toISOString(),
      expiresAt: new Date(now + 22 * hour).toISOString(), views: [],
    },
    {
      id: "s2", authorId: "leo", mediaType: "photo",
      mediaUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23BEE3F8' width='200' height='200' rx='20'/%3E%3Ctext x='100' y='110' text-anchor='middle' font-size='40'%3E🎮%3C/text%3E%3C/svg%3E",
      privacy: "all-friends", createdAt: new Date(now - hour).toISOString(),
      expiresAt: new Date(now + 23 * hour).toISOString(), views: ["me"],
    },
  ],
  chats: [
    {
      id: "c1", isGroup: false, participantIds: ["me", "maya"],
      lastReadAt: { me: new Date().toISOString(), maya: new Date().toISOString() },
      typingUserIds: [], pinnedMessageIds: [], files: [],
      messages: [
        { id: "m1", senderId: "maya", type: "text", content: "Ready for study room? 📚", reactions: [], readBy: ["me", "maya"], createdAt: new Date(now - 1800000).toISOString() },
        { id: "m2", senderId: "me", type: "text", content: "Yes! Potato is bringing snacks 🥔", reactions: [{ userId: "maya", emoji: "😂" }], readBy: ["me", "maya"], createdAt: new Date(now - 1700000).toISOString() },
        { id: "m3", senderId: "maya", type: "voice", content: "voice-note", duration: 4, reactions: [], readBy: ["maya"], createdAt: new Date(now - 900000).toISOString() },
      ],
    },
    {
      id: "c2", isGroup: false, participantIds: ["me", "leo"],
      lastReadAt: { me: new Date().toISOString(), leo: new Date().toISOString() },
      typingUserIds: [], pinnedMessageIds: [], files: [],
      messages: [
        { id: "m4", senderId: "leo", type: "text", content: "Race you in Grand Prix? 🏎️", reactions: [], readBy: ["me", "leo"], createdAt: new Date(now - 600000).toISOString() },
      ],
    },
    {
      id: "c3", name: "Study Squad 📚", isGroup: true, participantIds: ["me", "maya", "leo"],
      lastReadAt: { me: new Date().toISOString(), maya: new Date().toISOString(), leo: new Date().toISOString() },
      typingUserIds: [], pinnedMessageIds: [], files: [],
      messages: [
        { id: "m5", senderId: "leo", type: "text", content: "Pomodoro at 3pm?", reactions: [], readBy: ["me", "maya", "leo"], createdAt: new Date(now - 3600000).toISOString() },
      ],
    },
  ],
  studyRooms: [
    {
      id: "sr1", name: "Cozy Study Room", code: generateCode(), leaderId: "me",
      memberIds: ["me", "maya"], isPublic: false, focusMode: false,
      pomodoroMinutes: 25, pomodoroActive: false,
      goals: [
        { id: "g1", text: "Finish chapter 5", completed: false, createdBy: "me" },
        { id: "g2", text: "Review notes", completed: true, createdBy: "maya" },
      ],
      notes: [{ id: "n1", authorId: "maya", content: "Remember: quiz on Friday!", createdAt: new Date(now - hour).toISOString() }],
      sharedDocs: [], createdAt: new Date(now - 2 * day).toISOString(),
    },
  ],
  gameRooms: [],
  notifications: [
    { id: "n1", type: "friend-request", title: "Friend Request", body: "Sam wants to be your friend", fromUserId: "sam", link: "/friends", read: false, createdAt: new Date(now - 2 * hour).toISOString() },
    { id: "n2", type: "like", title: "New Like", body: "Maya liked your post", fromUserId: "maya", link: "/", read: false, createdAt: new Date(now - hour).toISOString() },
    { id: "n3", type: "study-invite", title: "Study Invite", body: "Maya joined your study room", fromUserId: "maya", link: "/study", read: true, createdAt: new Date(now - day).toISOString() },
  ],
};
