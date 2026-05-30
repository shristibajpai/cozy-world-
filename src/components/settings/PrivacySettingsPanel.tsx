"use client";

import { useApp } from "@/context/AppProvider";
import type { PrivacyLevel } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Switch } from "@/components/ui/Switch";

export function PrivacySettingsPanel() {
  const { state, updatePrivacy, toggleCloseFriend, toggleSelectedFriend } = useApp();
  const { privacy, users } = state;
  const friends = users.filter((u) => u.id !== state.currentUserId);

  return (
    <div className="space-y-4">
      <Card>
        <h3 className="mb-3 font-bold">🔒 Privacy Controls</h3>
        <div className="space-y-1 divide-y divide-[var(--color-border)]">
          <div className="pb-3">
            <p className="mb-2 text-sm font-medium">Default post visibility</p>
            <div className="flex flex-wrap gap-2">
              {([
                ["only-me", "🔒 Only Me"],
                ["selected-friends", "✨ Selected"],
                ["close-friends", "⭐ Close Friends"],
                ["all-friends", "💜 All Friends"],
              ] as [PrivacyLevel, string][]).map(([value, label]) => (
                <button key={value} onClick={() => updatePrivacy({ defaultPostPrivacy: value })}
                  className={`rounded-2xl px-3 py-1.5 text-xs font-semibold ${privacy.defaultPostPrivacy === value ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface-alt)]"}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <Switch label="Require friend approval" checked={privacy.requireFriendApproval} onChange={(v) => updatePrivacy({ requireFriendApproval: v })} />
          <Switch label="Hide from search" checked={privacy.hideFromSearch} onChange={(v) => updatePrivacy({ hideFromSearch: v })} />
          <Switch label="Read receipts" checked={privacy.readReceipts} onChange={(v) => updatePrivacy({ readReceipts: v })} />
          <Switch label="Voice notes" checked={privacy.allowVoiceNotes} onChange={(v) => updatePrivacy({ allowVoiceNotes: v })} />
          <Switch label="Photo sharing" checked={privacy.allowPhotoSharing} onChange={(v) => updatePrivacy({ allowPhotoSharing: v })} />
          <Switch label="Video sharing" checked={privacy.allowVideoSharing} onChange={(v) => updatePrivacy({ allowVideoSharing: v })} />
          <Switch label="File sharing" checked={privacy.allowFileSharing} onChange={(v) => updatePrivacy({ allowFileSharing: v })} />
          <Switch label="Close friends only stories" checked={privacy.closeFriendsOnlyStories} onChange={(v) => updatePrivacy({ closeFriendsOnlyStories: v })} />
          <div className="pt-3">
            <p className="mb-2 text-sm font-medium">Who can DM you</p>
            <div className="flex flex-wrap gap-2">
              {([["nobody", "🚫 Nobody"], ["close-friends", "⭐ Close Friends"], ["friends", "💜 Friends"]] as const).map(([value, label]) => (
                <button key={value} onClick={() => updatePrivacy({ allowDMsFrom: value })}
                  className={`rounded-2xl px-3 py-1.5 text-xs font-semibold ${privacy.allowDMsFrom === value ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface-alt)]"}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="mb-3 font-bold">Friend Circles</h3>
        {friends.map((user) => (
          <div key={user.id} className="mb-3 rounded-2xl bg-[var(--color-surface-alt)] p-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{user.avatar}</span>
              <span className="font-semibold text-sm">{user.name}</span>
            </div>
            <Switch label="Close Friend ⭐" checked={user.isCloseFriend} onChange={() => toggleCloseFriend(user.id)} />
            <Switch label="Selected Friend ✨" checked={user.selectedFriend} onChange={() => toggleSelectedFriend(user.id)} />
          </div>
        ))}
      </Card>
    </div>
  );
}
