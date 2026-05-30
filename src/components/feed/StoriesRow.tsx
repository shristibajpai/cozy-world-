"use client";

import { useApp } from "@/context/AppProvider";
import { Avatar } from "@/components/ui/Avatar";
import { Modal } from "@/components/ui/Modal";
import { useState } from "react";

export function StoriesRow() {
  const { activeStories, getUser, viewStory, currentUser, addStory } = useApp();
  const [viewing, setViewing] = useState<string | null>(null);
  const story = activeStories.find((s) => s.id === viewing);
  const storyUser = story ? getUser(story.authorId) : null;

  const byAuthor = activeStories.reduce<Record<string, typeof activeStories>>((acc, s) => {
    (acc[s.authorId] = acc[s.authorId] || []).push(s);
    return acc;
  }, {});

  return (
    <>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => addStory({ authorId: currentUser.id, mediaType: "text", caption: "My moment ✨", privacy: "close-friends" })}
          className="flex shrink-0 flex-col items-center gap-1"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-[var(--color-accent)] bg-[var(--color-surface)] text-2xl">
            ➕
          </div>
          <span className="text-[10px] font-medium">Add</span>
        </button>

        {Object.entries(byAuthor).map(([authorId, stories]) => {
          const user = getUser(authorId);
          if (!user) return null;
          const unseen = stories.some((s) => !s.views.includes(currentUser.id));
          return (
            <button key={authorId} onClick={() => { setViewing(stories[0].id); viewStory(stories[0].id); }}
              className="flex shrink-0 flex-col items-center gap-1">
              <div className={`rounded-full p-0.5 ${unseen ? "bg-gradient-to-tr from-[var(--color-accent)] to-pink-300" : "bg-[var(--color-border)]"}`}>
                <Avatar emoji={user.avatar} size="lg" className="border-2 border-[var(--color-surface)]" />
              </div>
              <span className="max-w-[64px] truncate text-[10px]">{user.name.split(" ")[0]}</span>
            </button>
          );
        })}
      </div>

      <Modal open={!!viewing} onClose={() => setViewing(null)} title={storyUser?.name ?? "Story"}>
        {story && (
          <div className="flex min-h-[200px] flex-col items-center justify-center rounded-3xl p-6" style={{ background: "var(--color-gradient)" }}>
            {story.mediaUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={story.mediaUrl} alt="Story" className="max-h-64 rounded-2xl" />
            ) : (
              <p className="text-xl font-bold">{story.caption}</p>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}
