export type ConversationRole = "assistant" | "user";

export type MessageBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "bullet_list";
      items: string[];
    };

export type ConversationMessageItem = {
  kind: "message";
  id: string;
  role: ConversationRole;
  compact?: boolean;
  blocks: MessageBlock[];
};

export type ConversationToolItem = {
  kind: "tool";
  id: string;
  label: string;
  tone: "green" | "red";
};

export type ConversationSearchCompleteItem = {
  kind: "search_complete";
  id: string;
};

export type ConversationTimelineItem =
  | ConversationMessageItem
  | ConversationToolItem
  | ConversationSearchCompleteItem;
