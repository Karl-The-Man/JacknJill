"use client";

import { useEffect, useRef, useState } from "react";
import { AudioLines, MessageCircleHeart, Paperclip, Phone } from "lucide-react";

import type { ConversationTimelineItem } from "@/src/domain/conversation/types";
import { SearchCompleteCard } from "@/src/features/agent-runs/components/SearchCompleteCard";
import { ToolBadge } from "@/src/features/agent-runs/components/ToolBadge";
import { ComposerAction } from "./ComposerAction";
import { MessageBubble } from "./MessageBubble";

export function ChatPanel({
  items,
  isThinking,
  onSendMessage
}: {
  items: ConversationTimelineItem[];
  isThinking: boolean;
  onSendMessage: (value: string) => void;
}) {
  const [draft, setDraft] = useState("");
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = chatScrollRef.current;

    if (!node) {
      return;
    }

    node.scrollTop = node.scrollHeight;
  }, [items, isThinking]);

  return (
    <section className="chat-panel">
      <div className="chat-scroll" ref={chatScrollRef}>
        <div className="chat-overlay-top" />
        <div className="chat-scroll-inner" aria-live="polite">
          <div className="chat-top-spacer" />
          {items.map((item) => {
            if (item.kind === "message") {
              return (
                <MessageBubble
                  key={item.id}
                  align={item.role === "user" ? "right" : "left"}
                  compact={item.compact}
                  blocks={item.blocks}
                />
              );
            }

            if (item.kind === "tool") {
              return (
                <div key={item.id} className="chat-inline-tools">
                  <ToolBadge label={item.label} tone={item.tone} />
                </div>
              );
            }

            return (
              <div key={item.id} className="chat-card-row">
                <SearchCompleteCard />
              </div>
            );
          })}

          {isThinking ? (
            <div className="chat-inline-tools">
              <ToolBadge label="Founder fit reasoning in progress" tone="green" />
            </div>
          ) : null}
          <div className="chat-bottom-spacer" />
        </div>
      </div>

      <div className="chat-composer-wrap">
        <form
          className="chat-composer"
          onSubmit={(event) => {
            event.preventDefault();

            if (!draft.trim()) {
              return;
            }

            onSendMessage(draft);
            setDraft("");
          }}
        >
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="chat-composer-placeholder chat-composer-input"
            placeholder="Ask why this team fits you"
            disabled={isThinking}
          />
          <div className="chat-composer-actions">
            <div className="chat-composer-actions-left">
              <ComposerAction icon={Paperclip} round />
              <ComposerAction icon={MessageCircleHeart} label="Coaching" />
            </div>
            <div className="chat-composer-actions-right">
              <ComposerAction icon={Phone} round />
              <ComposerAction icon={AudioLines} filled round type="submit" disabled={isThinking} />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
