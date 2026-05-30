# Cozy World 🥔🎋

A **privacy-first**, cute social app for close friends — study together, chat, share memories, and play games.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**Demo login:** `demo@cozy.world` / `demo1234`

## Features

### Auth & Privacy
- Secure signup/login (SHA-256 hashed passwords, local session)
- Private profiles, friend requests, approved followers
- Granular visibility: Only Me · Selected · Close Friends · All Friends

### Feed & Social
- Private feed with photos, captions, status updates
- Stories/Moments (24h)
- Likes, comments, emoji reactions, bookmarks
- Notifications center

### Chat
- 1:1 and group chat
- Voice notes (MediaRecorder), images, video, audio
- PDF, DOCX, PPTX, TXT, ZIP, code files
- Drag-and-drop uploads with progress
- File previews, pin/favorite, search, download
- Typing indicators & read receipts

### Calls & Study
- Voice/video call UI with mute, camera, screen share
- Study call mode
- Study rooms with Pomodoro timer, shared goals & notes
- Room codes, focus mode, leader permissions

### Games Hub
- 12 games: racing, ludo, carrom, puzzle, memory, match-3, arcade, dress-up, pet farm
- Multiplayer rooms with invite codes
- Leaderboards, Focus Coins, achievements

### Themes (27 themes)
- Cute: Bunny, Panda, Teddy, Kitty, Puppy, Fox, Penguin, Koala, Otter, Hamster, Unicorn, Frog
- Special: Potato, Bamboo, Friendship, Cozy Study, Pastel, Kawaii, Dark Cute
- Cartoon-inspired & car themes
- Unlock premium themes with Focus Coins

### Mascots & Pets
- Potato, Bamboo, Bunny, Panda, Teddy across the UI
- Virtual pet companion with feed, level-up, accessories

## Tech Stack

- Next.js 15 · React 19 · Tailwind CSS 4 · Framer Motion
- Local-first persistence (localStorage)
- WebRTC-ready call UI (signaling server needed for live calls)
- Modular components under `src/components/`

## Structure

```
src/
├── app/           # Pages (auth, feed, chat, study, games, calls, pets…)
├── components/    # UI, feed, chat, study, games, mascots, rewards
├── context/       # Auth, App state, Theme providers
└── lib/           # Types, themes, storage, rewards, file utils
```

Made with 💜 by Potato & Bamboo.
