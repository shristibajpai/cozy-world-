"use client";

import {
  createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode,
} from "react";
import { generateCode, generateId, loadState, saveState } from "@/lib/storage";
import { coinsForAction } from "@/lib/rewards";
import type {
  AppNotification, AppState, Block, Chat, ChatFile, ChatMessage, Comment,
  Follow, FollowRequest, FriendRequest, GameRoom, MessageRequest, Mute,
  Post, PrivacyLevel, PrivacySettings, ReactionEmoji,
  Story, StudyRoom, ThemeId, UserProfile,
} from "@/lib/types";

interface AppContextValue {
  state: AppState;
  currentUser: AppState["users"][0];
  getUser: (id: string) => AppState["users"][0] | undefined;
  visiblePosts: Post[];
  activeStories: Story[];
  unreadNotifications: number;
  toggleLike: (postId: string) => void;
  addReaction: (postId: string, emoji: ReactionEmoji) => void;
  addComment: (postId: string, content: string) => void;
  toggleBookmark: (postId: string) => void;
  addPost: (data: Partial<Post> & { caption: string; privacy?: PrivacyLevel }) => void;
  addStory: (story: Omit<Story, "id" | "createdAt" | "expiresAt" | "views">) => void;
  viewStory: (storyId: string) => void;
  toggleCloseFriend: (userId: string) => void;
  toggleSelectedFriend: (userId: string) => void;
  sendFriendRequest: (toId: string) => void;
  respondFriendRequest: (id: string, accept: boolean) => void;
  // Follow system
  followUser: (userId: string) => void;
  unfollowUser: (userId: string) => void;
  respondFollowRequest: (id: string, accept: boolean) => void;
  isFollowing: (userId: string) => boolean;
  isFollowedBy: (userId: string) => boolean;
  getFollowers: (userId: string) => UserProfile[];
  getFollowing: (userId: string) => UserProfile[];
  getPendingFollowRequests: () => FollowRequest[];
  // Block & Mute
  blockUser: (userId: string) => void;
  unblockUser: (userId: string) => void;
  muteUser: (userId: string, muteMessages?: boolean, mutePosts?: boolean) => void;
  unmuteUser: (userId: string) => void;
  isBlocked: (userId: string) => boolean;
  isMuted: (userId: string) => boolean;
  // Message requests
  sendMessageRequest: (toId: string) => string;
  respondMessageRequest: (id: string, accept: boolean) => void;
  getPendingMessageRequests: () => MessageRequest[];
  canMessageUser: (userId: string) => boolean;
  // Search
  searchUsers: (query: string) => UserProfile[];
  getSuggestions: () => UserProfile[];
  updatePrivacy: (settings: Partial<PrivacySettings>) => void;
  sendMessage: (chatId: string, msg: Omit<ChatMessage, "id" | "createdAt" | "reactions" | "readBy">) => void;
  addChatFile: (chatId: string, file: Omit<ChatFile, "id" | "uploadedAt" | "pinned" | "favorite">) => void;
  togglePinFile: (chatId: string, fileId: string) => void;
  toggleFavoriteFile: (chatId: string, fileId: string) => void;
  setTyping: (chatId: string, typing: boolean) => void;
  markChatRead: (chatId: string) => void;
  createGroupChat: (name: string, participantIds: string[]) => string;
  getChatWith: (userId: string) => Chat | undefined;
  chats: Chat[];
  createStudyRoom: (name: string, isPublic: boolean) => string;
  joinStudyRoom: (code: string) => { ok: boolean; roomId?: string; error?: string };
  updateStudyRoom: (roomId: string, updates: Partial<StudyRoom>) => void;
  addStudyGoal: (roomId: string, text: string) => void;
  toggleStudyGoal: (roomId: string, goalId: string) => void;
  addStudyNote: (roomId: string, content: string) => void;
  createGameRoom: (gameId: GameRoom["gameId"]) => string;
  joinGameRoom: (code: string) => { ok: boolean; roomId?: string; error?: string };
  addCoins: (amount: number, reason?: string) => void;
  spendCoins: (amount: number) => boolean;
  unlockTheme: (themeId: ThemeId) => boolean;
  feedPet: () => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addNotification: (n: Omit<AppNotification, "id" | "createdAt" | "read">) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function canSeePost(post: Post, viewerId: string, users: AppState["users"]): boolean {
  if (post.authorId === viewerId) return true;
  const author = users.find((u) => u.id === post.authorId);
  switch (post.privacy) {
    case "only-me": return false;
    case "selected-friends":
      return post.selectedFriendIds?.includes(viewerId) ?? false;
    case "close-friends": return author?.isCloseFriend ?? false;
    case "all-friends": return author?.isFriend ?? false;
    default: return false;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => { setState(loadState()); setHydrated(true); }, []);
  useEffect(() => { if (hydrated) saveState(state); }, [state, hydrated]);

  const persist = useCallback((fn: (p: AppState) => AppState) => setState(fn), []);

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId)!,
    [state.users, state.currentUserId]
  );

  const getUser = useCallback((id: string) => state.users.find((u) => u.id === id), [state.users]);

  const visiblePosts = useMemo(() =>
    state.posts
      .filter((p) => canSeePost(p, state.currentUserId, state.users))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [state.posts, state.currentUserId, state.users]
  );

  const activeStories = useMemo(() =>
    state.stories.filter((s) => {
      if (new Date(s.expiresAt) < new Date()) return false;
      if (s.authorId === state.currentUserId) return true;
      const author = state.users.find((u) => u.id === s.authorId);
      switch (s.privacy) {
        case "only-me": return false;
        case "close-friends": return author?.isCloseFriend ?? false;
        case "all-friends": return author?.isFriend ?? false;
        case "selected-friends": return author?.selectedFriend ?? false;
        default: return false;
      }
    }),
    [state.stories, state.currentUserId, state.users]
  );

  const unreadNotifications = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications]
  );

  const addCoins = useCallback((amount: number) => {
    persist((p) => ({ ...p, focusCoins: p.focusCoins + amount }));
  }, [persist]);

  const toggleLike = useCallback((postId: string) => {
    persist((p) => ({
      ...p,
      posts: p.posts.map((post) => {
        if (post.id !== postId) return post;
        const liked = post.likes.includes(p.currentUserId);
        return {
          ...post,
          likes: liked ? post.likes.filter((id) => id !== p.currentUserId) : [...post.likes, p.currentUserId],
        };
      }),
    }));
    addCoins(coinsForAction("socialLike"));
  }, [persist, addCoins]);

  const addReaction = useCallback((postId: string, emoji: ReactionEmoji) => {
    persist((p) => ({
      ...p,
      posts: p.posts.map((post) => {
        if (post.id !== postId) return post;
        const filtered = post.reactions.filter((r) => r.userId !== p.currentUserId);
        return { ...post, reactions: [...filtered, { userId: p.currentUserId, emoji }] };
      }),
    }));
  }, [persist]);

  const addComment = useCallback((postId: string, content: string) => {
    const comment: Comment = { id: generateId("cmt"), authorId: state.currentUserId, content, createdAt: new Date().toISOString() };
    persist((p) => ({
      ...p,
      posts: p.posts.map((post) => post.id === postId ? { ...post, comments: [...post.comments, comment] } : post),
    }));
    addCoins(coinsForAction("socialComment"));
  }, [persist, state.currentUserId, addCoins]);

  const toggleBookmark = useCallback((postId: string) => {
    persist((p) => ({
      ...p,
      posts: p.posts.map((post) => {
        if (post.id !== postId) return post;
        const bookmarked = post.bookmarks.includes(p.currentUserId);
        return {
          ...post,
          bookmarks: bookmarked ? post.bookmarks.filter((id) => id !== p.currentUserId) : [...post.bookmarks, p.currentUserId],
        };
      }),
    }));
  }, [persist]);

  const addPost = useCallback((data: Partial<Post> & { caption: string; privacy?: PrivacyLevel }) => {
    const post: Post = {
      id: generateId("post"), authorId: state.currentUserId,
      caption: data.caption, imageUrl: data.imageUrl, videoUrl: data.videoUrl,
      voiceUrl: data.voiceUrl, voiceDuration: data.voiceDuration, statusText: data.statusText,
      privacy: data.privacy ?? state.privacy.defaultPostPrivacy,
      selectedFriendIds: data.selectedFriendIds,
      createdAt: new Date().toISOString(), likes: [], reactions: [], comments: [], bookmarks: [],
    };
    persist((p) => ({ ...p, posts: [post, ...p.posts] }));
  }, [persist, state.currentUserId, state.privacy.defaultPostPrivacy]);

  const addStory = useCallback((data: Omit<Story, "id" | "createdAt" | "expiresAt" | "views">) => {
    const story: Story = {
      ...data, id: generateId("story"),
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 86400000).toISOString(),
      views: [],
    };
    persist((p) => ({ ...p, stories: [story, ...p.stories] }));
  }, [persist]);

  const viewStory = useCallback((storyId: string) => {
    persist((p) => ({
      ...p,
      stories: p.stories.map((s) =>
        s.id === storyId && !s.views.includes(p.currentUserId)
          ? { ...s, views: [...s.views, p.currentUserId] } : s
      ),
    }));
  }, [persist]);

  const toggleCloseFriend = useCallback((userId: string) => {
    persist((p) => ({
      ...p,
      users: p.users.map((u) => u.id === userId ? { ...u, isCloseFriend: !u.isCloseFriend, isFriend: true } : u),
    }));
  }, [persist]);

  const toggleSelectedFriend = useCallback((userId: string) => {
    persist((p) => ({
      ...p,
      users: p.users.map((u) => u.id === userId ? { ...u, selectedFriend: !u.selectedFriend } : u),
    }));
  }, [persist]);

  const sendFriendRequest = useCallback((toId: string) => {
    const req: FriendRequest = { id: generateId("fr"), fromId: state.currentUserId, toId, status: "pending", createdAt: new Date().toISOString() };
    persist((p) => ({ ...p, friendRequests: [...p.friendRequests, req] }));
  }, [persist, state.currentUserId]);

  const respondFriendRequest = useCallback((id: string, accept: boolean) => {
    persist((p) => {
      const req = p.friendRequests.find((r) => r.id === id);
      if (!req) return p;
      return {
        ...p,
        friendRequests: p.friendRequests.map((r) => r.id === id ? { ...r, status: accept ? "accepted" : "rejected" } : r),
        users: accept ? p.users.map((u) =>
          u.id === req.fromId || u.id === req.toId ? { ...u, isFriend: true } : u
        ) : p.users,
        focusCoins: accept ? p.focusCoins + coinsForAction("friendAccepted") : p.focusCoins,
      };
    });
  }, [persist]);

  // ─── Follow System ────────────────────────────────────────────────
  const followUser = useCallback((userId: string) => {
    persist((p) => {
      const target = p.users.find((u) => u.id === userId);
      if (!target) return p;
      // If target is private, send a follow request
      if (target.isPrivate) {
        const alreadyRequested = p.followRequests.some(
          (r) => r.fromId === p.currentUserId && r.toId === userId && r.status === "pending"
        );
        if (alreadyRequested) return p;
        const req: FollowRequest = {
          id: generateId("freq"), fromId: p.currentUserId, toId: userId,
          status: "pending", createdAt: new Date().toISOString(),
        };
        return {
          ...p,
          followRequests: [...p.followRequests, req],
          notifications: [{
            id: generateId("notif"), type: "follow-request" as const, title: "Follow Request",
            body: `${p.users.find((u) => u.id === p.currentUserId)?.name} wants to follow you`,
            fromUserId: p.currentUserId, link: "/followers", read: false,
            createdAt: new Date().toISOString(),
          }, ...p.notifications],
        };
      }
      // Public account — follow directly
      const alreadyFollowing = p.follows.some(
        (f) => f.followerId === p.currentUserId && f.followingId === userId
      );
      if (alreadyFollowing) return p;
      const follow: Follow = {
        id: generateId("flw"), followerId: p.currentUserId, followingId: userId,
        createdAt: new Date().toISOString(),
      };
      return {
        ...p,
        follows: [...p.follows, follow],
        users: p.users.map((u) => {
          if (u.id === p.currentUserId) return { ...u, followingCount: u.followingCount + 1 };
          if (u.id === userId) return { ...u, followerCount: u.followerCount + 1 };
          return u;
        }),
        notifications: [{
          id: generateId("notif"), type: "follow" as const, title: "New Follower",
          body: `${p.users.find((u) => u.id === p.currentUserId)?.name} started following you`,
          fromUserId: p.currentUserId, link: `/profile/${p.currentUserId}`, read: false,
          createdAt: new Date().toISOString(),
        }, ...p.notifications],
      };
    });
  }, [persist]);

  const unfollowUser = useCallback((userId: string) => {
    persist((p) => ({
      ...p,
      follows: p.follows.filter((f) => !(f.followerId === p.currentUserId && f.followingId === userId)),
      users: p.users.map((u) => {
        if (u.id === p.currentUserId) return { ...u, followingCount: Math.max(0, u.followingCount - 1) };
        if (u.id === userId) return { ...u, followerCount: Math.max(0, u.followerCount - 1) };
        return u;
      }),
    }));
  }, [persist]);

  const respondFollowRequest = useCallback((id: string, accept: boolean) => {
    persist((p) => {
      const req = p.followRequests.find((r) => r.id === id);
      if (!req) return p;
      const newFollows = accept ? [...p.follows, {
        id: generateId("flw"), followerId: req.fromId, followingId: req.toId,
        createdAt: new Date().toISOString(),
      }] : p.follows;
      return {
        ...p,
        followRequests: p.followRequests.map((r) => r.id === id ? { ...r, status: accept ? "accepted" : "rejected" } : r),
        follows: newFollows,
        users: accept ? p.users.map((u) => {
          if (u.id === req.fromId) return { ...u, followingCount: u.followingCount + 1 };
          if (u.id === req.toId) return { ...u, followerCount: u.followerCount + 1 };
          return u;
        }) : p.users,
      };
    });
  }, [persist]);

  const isFollowing = useCallback((userId: string) =>
    state.follows.some((f) => f.followerId === state.currentUserId && f.followingId === userId),
    [state.follows, state.currentUserId]
  );

  const isFollowedBy = useCallback((userId: string) =>
    state.follows.some((f) => f.followerId === userId && f.followingId === state.currentUserId),
    [state.follows, state.currentUserId]
  );

  const getFollowers = useCallback((userId: string) => {
    const followerIds = state.follows.filter((f) => f.followingId === userId).map((f) => f.followerId);
    return state.users.filter((u) => followerIds.includes(u.id));
  }, [state.follows, state.users]);

  const getFollowing = useCallback((userId: string) => {
    const followingIds = state.follows.filter((f) => f.followerId === userId).map((f) => f.followingId);
    return state.users.filter((u) => followingIds.includes(u.id));
  }, [state.follows, state.users]);

  const getPendingFollowRequests = useCallback(() =>
    state.followRequests.filter((r) => r.toId === state.currentUserId && r.status === "pending"),
    [state.followRequests, state.currentUserId]
  );

  // ─── Block & Mute ─────────────────────────────────────────────────
  const blockUser = useCallback((userId: string) => {
    persist((p) => {
      const alreadyBlocked = p.blocks.some((b) => b.blockerId === p.currentUserId && b.blockedId === userId);
      if (alreadyBlocked) return p;
      return {
        ...p,
        blocks: [...p.blocks, {
          id: generateId("blk"), blockerId: p.currentUserId, blockedId: userId,
          createdAt: new Date().toISOString(),
        }],
        // Remove follows in both directions
        follows: p.follows.filter(
          (f) => !((f.followerId === p.currentUserId && f.followingId === userId) ||
                   (f.followerId === userId && f.followingId === p.currentUserId))
        ),
      };
    });
  }, [persist]);

  const unblockUser = useCallback((userId: string) => {
    persist((p) => ({
      ...p,
      blocks: p.blocks.filter((b) => !(b.blockerId === p.currentUserId && b.blockedId === userId)),
    }));
  }, [persist]);

  const muteUser = useCallback((userId: string, muteMessages = true, mutePosts = true) => {
    persist((p) => {
      const existing = p.mutes.find((m) => m.muterId === p.currentUserId && m.mutedId === userId);
      if (existing) {
        return {
          ...p,
          mutes: p.mutes.map((m) =>
            m.muterId === p.currentUserId && m.mutedId === userId
              ? { ...m, muteMessages, mutePosts } : m
          ),
        };
      }
      return {
        ...p,
        mutes: [...p.mutes, {
          id: generateId("mute"), muterId: p.currentUserId, mutedId: userId,
          muteMessages, mutePosts, createdAt: new Date().toISOString(),
        }],
      };
    });
  }, [persist]);

  const unmuteUser = useCallback((userId: string) => {
    persist((p) => ({
      ...p,
      mutes: p.mutes.filter((m) => !(m.muterId === p.currentUserId && m.mutedId === userId)),
    }));
  }, [persist]);

  const isBlocked = useCallback((userId: string) =>
    state.blocks.some(
      (b) => (b.blockerId === state.currentUserId && b.blockedId === userId) ||
             (b.blockerId === userId && b.blockedId === state.currentUserId)
    ),
    [state.blocks, state.currentUserId]
  );

  const isMuted = useCallback((userId: string) =>
    state.mutes.some((m) => m.muterId === state.currentUserId && m.mutedId === userId),
    [state.mutes, state.currentUserId]
  );

  // ─── Message Requests ─────────────────────────────────────────────
  const canMessageUser = useCallback((userId: string) => {
    const target = state.users.find((u) => u.id === userId);
    if (!target) return false;
    if (isBlocked(userId)) return false;
    const allowDMs = state.privacy.allowDMsFrom;
    const theyFollowMe = state.follows.some((f) => f.followerId === userId && f.followingId === state.currentUserId);
    const iFollowThem = state.follows.some((f) => f.followerId === state.currentUserId && f.followingId === userId);
    const mutual = theyFollowMe && iFollowThem;
    if (allowDMs === "nobody") return false;
    if (allowDMs === "close-friends") return target.isCloseFriend;
    if (allowDMs === "friends") return mutual || target.isFriend;
    return true;
  }, [state.users, state.follows, state.privacy.allowDMsFrom, state.currentUserId, isBlocked]);

  const sendMessageRequest = useCallback((toId: string): string => {
    const chatId = generateId("chat");
    persist((p) => {
      const req: MessageRequest = {
        id: generateId("mreq"), fromId: p.currentUserId, toId, chatId,
        status: "pending", createdAt: new Date().toISOString(),
      };
      const chat: Chat = {
        id: chatId, isGroup: false, participantIds: [p.currentUserId, toId],
        messages: [], files: [], typingUserIds: [], lastReadAt: {}, pinnedMessageIds: [],
      };
      return {
        ...p,
        messageRequests: [...p.messageRequests, req],
        chats: [...p.chats, chat],
        notifications: [{
          id: generateId("notif"), type: "message" as const, title: "Message Request",
          body: `${p.users.find((u) => u.id === p.currentUserId)?.name} wants to message you`,
          fromUserId: p.currentUserId, link: "/chat", read: false,
          createdAt: new Date().toISOString(),
        }, ...p.notifications],
      };
    });
    return chatId;
  }, [persist]);

  const respondMessageRequest = useCallback((id: string, accept: boolean) => {
    persist((p) => ({
      ...p,
      messageRequests: p.messageRequests.map((r) =>
        r.id === id ? { ...r, status: accept ? "accepted" : "rejected" } : r
      ),
      chats: accept ? p.chats : p.chats.filter((c) => {
        const req = p.messageRequests.find((r) => r.id === id);
        return req ? c.id !== req.chatId : true;
      }),
    }));
  }, [persist]);

  const getPendingMessageRequests = useCallback(() =>
    state.messageRequests.filter((r) => r.toId === state.currentUserId && r.status === "pending"),
    [state.messageRequests, state.currentUserId]
  );

  // ─── Search ───────────────────────────────────────────────────────
  const searchUsers = useCallback((query: string): UserProfile[] => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().replace(/^@/, "");
    return state.users.filter((u) => {
      if (u.id === state.currentUserId) return false;
      if (isBlocked(u.id)) return false;
      if (u.isPrivate && state.privacy.hideFromSearch) return false;
      return u.name.toLowerCase().includes(q) || u.handle.toLowerCase().includes(q);
    });
  }, [state.users, state.currentUserId, state.privacy.hideFromSearch, isBlocked]);

  const getSuggestions = useCallback((): UserProfile[] => {
    const myFollowingIds = state.follows
      .filter((f) => f.followerId === state.currentUserId)
      .map((f) => f.followingId);
    // Friends of friends not yet followed
    const friendsOfFriends = new Set<string>();
    myFollowingIds.forEach((fid) => {
      state.follows
        .filter((f) => f.followerId === fid)
        .forEach((f) => {
          if (f.followingId !== state.currentUserId && !myFollowingIds.includes(f.followingId)) {
            friendsOfFriends.add(f.followingId);
          }
        });
    });
    return state.users.filter(
      (u) => friendsOfFriends.has(u.id) && !isBlocked(u.id)
    ).slice(0, 5);
  }, [state.follows, state.users, state.currentUserId, isBlocked]);

  const updatePrivacy = useCallback((settings: Partial<PrivacySettings>) => {
    persist((p) => ({ ...p, privacy: { ...p.privacy, ...settings } }));
  }, [persist]);

  const sendMessage = useCallback((chatId: string, msg: Omit<ChatMessage, "id" | "createdAt" | "reactions" | "readBy">) => {
    const chat = state.chats.find((c) => c.id === chatId);
    const newMsg: ChatMessage = {
      ...msg, id: generateId("msg"), createdAt: new Date().toISOString(),
      reactions: [], readBy: [state.currentUserId],
    };
    persist((p) => ({
      ...p,
      chats: p.chats.map((c) => c.id === chatId ? { ...c, messages: [...c.messages, newMsg] } : c),
    }));
    if (chat && !chat.isGroup) {
      const otherId = chat.participantIds.find((id) => id !== state.currentUserId);
      if (otherId) {
        persist((p) => ({
          ...p,
          notifications: [{
            id: generateId("notif"), type: "message", title: "New Message",
            body: msg.type === "text" ? msg.content.slice(0, 50) : `Sent a ${msg.type}`,
            fromUserId: state.currentUserId, link: `/chat/${chatId}`, read: false,
            createdAt: new Date().toISOString(),
          }, ...p.notifications],
        }));
      }
    }
  }, [persist, state.chats, state.currentUserId]);

  const addChatFile = useCallback((chatId: string, file: Omit<ChatFile, "id" | "uploadedAt" | "pinned" | "favorite">) => {
    const cf: ChatFile = { ...file, id: generateId("file"), uploadedAt: new Date().toISOString(), pinned: false, favorite: false };
    persist((p) => ({
      ...p,
      chats: p.chats.map((c) => c.id === chatId ? { ...c, files: [...c.files, cf] } : c),
    }));
  }, [persist]);

  const togglePinFile = useCallback((chatId: string, fileId: string) => {
    persist((p) => ({
      ...p,
      chats: p.chats.map((c) => c.id === chatId ? {
        ...c, files: c.files.map((f) => f.id === fileId ? { ...f, pinned: !f.pinned } : f),
      } : c),
    }));
  }, [persist]);

  const toggleFavoriteFile = useCallback((chatId: string, fileId: string) => {
    persist((p) => ({
      ...p,
      chats: p.chats.map((c) => c.id === chatId ? {
        ...c, files: c.files.map((f) => f.id === fileId ? { ...f, favorite: !f.favorite } : f),
      } : c),
    }));
  }, [persist]);

  const setTyping = useCallback((chatId: string, typing: boolean) => {
    persist((p) => ({
      ...p,
      chats: p.chats.map((c) => {
        if (c.id !== chatId) return c;
        const ids = typing
          ? [...new Set([...c.typingUserIds, p.currentUserId])]
          : c.typingUserIds.filter((id) => id !== p.currentUserId);
        return { ...c, typingUserIds: ids };
      }),
    }));
  }, [persist]);

  const markChatRead = useCallback((chatId: string) => {
    persist((p) => ({
      ...p,
      chats: p.chats.map((c) => c.id === chatId ? {
        ...c, lastReadAt: { ...c.lastReadAt, [p.currentUserId]: new Date().toISOString() },
      } : c),
    }));
  }, [persist]);

  const createGroupChat = useCallback((name: string, participantIds: string[]) => {
    const id = generateId("chat");
    const chat: Chat = {
      id, name, isGroup: true,
      participantIds: [...new Set([state.currentUserId, ...participantIds])],
      messages: [], files: [], typingUserIds: [],
      lastReadAt: {}, pinnedMessageIds: [],
    };
    persist((p) => ({ ...p, chats: [...p.chats, chat] }));
    return id;
  }, [persist, state.currentUserId]);

  const getChatWith = useCallback((userId: string) =>
    state.chats.find((c) => !c.isGroup && c.participantIds.includes(state.currentUserId) && c.participantIds.includes(userId)),
    [state.chats, state.currentUserId]
  );

  const createStudyRoom = useCallback((name: string, isPublic: boolean) => {
    const id = generateId("study");
    const room: StudyRoom = {
      id, name, code: generateCode(), leaderId: state.currentUserId,
      memberIds: [state.currentUserId], isPublic, focusMode: false,
      pomodoroMinutes: 25, pomodoroActive: false,
      goals: [], notes: [], sharedDocs: [], createdAt: new Date().toISOString(),
    };
    persist((p) => ({ ...p, studyRooms: [...p.studyRooms, room] }));
    return id;
  }, [persist, state.currentUserId]);

  const joinStudyRoom = useCallback((code: string) => {
    const room = state.studyRooms.find((r) => r.code === code.toUpperCase());
    if (!room) return { ok: false, error: "Room not found" };
    if (room.memberIds.includes(state.currentUserId)) return { ok: true, roomId: room.id };
    persist((p) => ({
      ...p,
      studyRooms: p.studyRooms.map((r) => r.id === room.id ? {
        ...r, memberIds: [...r.memberIds, p.currentUserId],
      } : r),
    }));
    return { ok: true, roomId: room.id };
  }, [persist, state.studyRooms, state.currentUserId]);

  const updateStudyRoom = useCallback((roomId: string, updates: Partial<StudyRoom>) => {
    persist((p) => ({
      ...p,
      studyRooms: p.studyRooms.map((r) => r.id === roomId ? { ...r, ...updates } : r),
    }));
    if (updates.pomodoroActive === false) addCoins(coinsForAction("pomodoroComplete"));
  }, [persist, addCoins]);

  const addStudyGoal = useCallback((roomId: string, text: string) => {
    persist((p) => ({
      ...p,
      studyRooms: p.studyRooms.map((r) => r.id === roomId ? {
        ...r, goals: [...r.goals, { id: generateId("goal"), text, completed: false, createdBy: p.currentUserId }],
      } : r),
    }));
  }, [persist]);

  const toggleStudyGoal = useCallback((roomId: string, goalId: string) => {
    persist((p) => ({
      ...p,
      studyRooms: p.studyRooms.map((r) => r.id === roomId ? {
        ...r, goals: r.goals.map((g) => g.id === goalId ? { ...g, completed: !g.completed } : g),
      } : r),
    }));
    addCoins(coinsForAction("studyGoalComplete"));
  }, [persist, addCoins]);

  const addStudyNote = useCallback((roomId: string, content: string) => {
    persist((p) => ({
      ...p,
      studyRooms: p.studyRooms.map((r) => r.id === roomId ? {
        ...r, notes: [...r.notes, { id: generateId("note"), authorId: p.currentUserId, content, createdAt: new Date().toISOString() }],
      } : r),
    }));
  }, [persist]);

  const createGameRoom = useCallback((gameId: GameRoom["gameId"]) => {
    const id = generateId("game");
    const room: GameRoom = {
      id, gameId, code: generateCode(), hostId: state.currentUserId,
      playerIds: [state.currentUserId], maxPlayers: 4, status: "waiting", scores: {},
    };
    persist((p) => ({ ...p, gameRooms: [...p.gameRooms, room] }));
    return room.code;
  }, [persist, state.currentUserId]);

  const joinGameRoom = useCallback((code: string) => {
    const room = state.gameRooms.find((r) => r.code === code.toUpperCase());
    if (!room) return { ok: false, error: "Game room not found" };
    if (room.playerIds.length >= room.maxPlayers) return { ok: false, error: "Room is full" };
    persist((p) => ({
      ...p,
      gameRooms: p.gameRooms.map((r) => r.id === room.id && !r.playerIds.includes(p.currentUserId) ? {
        ...r, playerIds: [...r.playerIds, p.currentUserId],
      } : r),
    }));
    addCoins(coinsForAction("gamePlay"));
    return { ok: true, roomId: room.id };
  }, [persist, state.gameRooms, state.currentUserId, addCoins]);

  const spendCoins = useCallback((amount: number) => {
    if (state.focusCoins < amount) return false;
    persist((p) => ({ ...p, focusCoins: p.focusCoins - amount }));
    return true;
  }, [persist, state.focusCoins]);

  const unlockTheme = useCallback((themeId: ThemeId) => {
    if (state.unlockedThemes.includes(themeId)) return true;
    persist((p) => ({ ...p, unlockedThemes: [...p.unlockedThemes, themeId] }));
    return true;
  }, [persist, state.unlockedThemes]);

  const feedPet = useCallback(() => {
    persist((p) => ({
      ...p,
      pet: {
        ...p.pet,
        hunger: Math.min(100, p.pet.hunger + 25),
        happiness: Math.min(100, p.pet.happiness + 10),
        xp: p.pet.xp + 5,
        level: p.pet.xp + 5 >= 100 ? p.pet.level + 1 : p.pet.level,
      },
    }));
  }, [persist]);

  const markNotificationRead = useCallback((id: string) => {
    persist((p) => ({
      ...p,
      notifications: p.notifications.map((n) => n.id === id ? { ...n, read: true } : n),
    }));
  }, [persist]);

  const markAllNotificationsRead = useCallback(() => {
    persist((p) => ({
      ...p,
      notifications: p.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, [persist]);

  const addNotification = useCallback((n: Omit<AppNotification, "id" | "createdAt" | "read">) => {
    persist((p) => ({
      ...p,
      notifications: [{ ...n, id: generateId("notif"), read: false, createdAt: new Date().toISOString() }, ...p.notifications],
    }));
  }, [persist]);

  const value = useMemo(() => ({
    state, currentUser, getUser, visiblePosts, activeStories, unreadNotifications,
    toggleLike, addReaction, addComment, toggleBookmark, addPost, addStory, viewStory,
    toggleCloseFriend, toggleSelectedFriend, sendFriendRequest, respondFriendRequest,
    followUser, unfollowUser, respondFollowRequest, isFollowing, isFollowedBy,
    getFollowers, getFollowing, getPendingFollowRequests,
    blockUser, unblockUser, muteUser, unmuteUser, isBlocked, isMuted,
    sendMessageRequest, respondMessageRequest, getPendingMessageRequests, canMessageUser,
    searchUsers, getSuggestions,
    updatePrivacy, sendMessage, addChatFile, togglePinFile, toggleFavoriteFile,
    setTyping, markChatRead, createGroupChat, getChatWith, chats: state.chats,
    createStudyRoom, joinStudyRoom, updateStudyRoom, addStudyGoal, toggleStudyGoal, addStudyNote,
    createGameRoom, joinGameRoom, addCoins, spendCoins, unlockTheme, feedPet,
    markNotificationRead, markAllNotificationsRead, addNotification,
  }), [
    state, currentUser, getUser, visiblePosts, activeStories, unreadNotifications,
    toggleLike, addReaction, addComment, toggleBookmark, addPost, addStory, viewStory,
    toggleCloseFriend, toggleSelectedFriend, sendFriendRequest, respondFriendRequest,
    followUser, unfollowUser, respondFollowRequest, isFollowing, isFollowedBy,
    getFollowers, getFollowing, getPendingFollowRequests,
    blockUser, unblockUser, muteUser, unmuteUser, isBlocked, isMuted,
    sendMessageRequest, respondMessageRequest, getPendingMessageRequests, canMessageUser,
    searchUsers, getSuggestions,
    updatePrivacy, sendMessage, addChatFile, togglePinFile, toggleFavoriteFile,
    setTyping, markChatRead, createGroupChat, getChatWith,
    createStudyRoom, joinStudyRoom, updateStudyRoom, addStudyGoal, toggleStudyGoal, addStudyNote,
    createGameRoom, joinGameRoom, addCoins, spendCoins, unlockTheme, feedPet,
    markNotificationRead, markAllNotificationsRead, addNotification,
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
