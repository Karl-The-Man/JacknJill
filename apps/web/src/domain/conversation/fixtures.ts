import type { ConversationTimelineItem } from "./types";

export const initialConversationTimeline: ConversationTimelineItem[] = [
  {
    kind: "message",
    id: "msg-assistant-intro",
    role: "assistant",
    blocks: [
      {
        type: "paragraph",
        text: "I loaded your profile and the current shortlist. I can explain why a role fits, what founder signals stand out, and what I would still verify before you reply."
      },
      {
        type: "paragraph",
        text: "Right now the strongest angle is founder proximity, especially on the roles where you would be working directly with the people shaping product and hiring."
      }
    ]
  },
  {
    kind: "message",
    id: "msg-user-founder-proximity",
    role: "user",
    compact: true,
    blocks: [
      {
        type: "paragraph",
        text: "Start with the roles where I would work closest to the founders."
      }
    ]
  },
  {
    kind: "tool",
    id: "tool-candidate-profile",
    label: "Candidate profile synced",
    tone: "green"
  },
  {
    kind: "search_complete",
    id: "search-complete"
  },
  {
    kind: "message",
    id: "msg-assistant-shortlist",
    role: "assistant",
    blocks: [
      {
        type: "paragraph",
        text: "Done. The shortlist is now biased toward founder access and builder density."
      },
      {
        type: "bullet_list",
        items: [
          "Jack & Jill has the cleanest founder-fit signal: repeat founders, direct access, and a stack that already matches your strengths.",
          "Uplane is compelling because the founder pair covers both technical depth and customer-side growth instincts.",
          "Plato is still strong, but it feels more like a product craft bet than a pure founder-operator apprenticeship."
        ]
      }
    ]
  }
];
