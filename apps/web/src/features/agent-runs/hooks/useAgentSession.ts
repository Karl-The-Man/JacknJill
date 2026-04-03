"use client";

import { startTransition, useEffect, useRef, useState } from "react";

import { demoCandidateProfile } from "@/src/domain/candidate/fixtures";
import { initialConversationTimeline } from "@/src/domain/conversation/fixtures";
import type {
  ConversationMessageItem,
  ConversationTimelineItem,
  MessageBlock
} from "@/src/domain/conversation/types";
import { demoJobOpportunities, demoTotalJobCount } from "@/src/domain/job/fixtures";
import type { JobOpportunity } from "@/src/domain/job/types";

function buildAssistantBlocks(job: JobOpportunity, question: string): MessageBlock[] {
  const teamPanel = job.tabs.team.panel.variant === "team" ? job.tabs.team.panel : null;
  const founderNames = teamPanel?.founders.map((founder) => founder.name).join(" and ") ?? job.company;
  const questionSummary =
    question.trim().length > 90 ? `${question.trim().slice(0, 87)}...` : question.trim();

  return [
    {
      type: "paragraph",
      text: `For ${job.company}, the strongest fit signal is still founder proximity. ${founderNames} make this feel like a real builder seat instead of a narrow execution role.`
    },
    {
      type: "bullet_list",
      items: [
        `${demoCandidateProfile.firstName} wants high-agency product ownership, and ${job.roleTitle} has that shape.`,
        `${job.tabs.team.panel.variant === "team" ? job.tabs.team.panel.fitSummary : "The team signal is positive, but it still needs more validation."}`,
        `The stack fit is strong too: ${job.tabs.skills.panel.variant === "body" ? job.tabs.skills.panel.body : "the technical overlap looks solid."}`
      ]
    },
    {
      type: "paragraph",
      text: `If I were running the real backend flow for "${questionSummary}", I would refresh the cached founder research only if the existing snapshot was stale, then update the recommendation summary with citations.`
    }
  ];
}

function createUserMessage(content: string): ConversationMessageItem {
  return {
    kind: "message",
    id: `user-${crypto.randomUUID()}`,
    role: "user",
    compact: true,
    blocks: [{ type: "paragraph", text: content.trim() }]
  };
}

function createAssistantMessage(job: JobOpportunity, content: string): ConversationMessageItem {
  return {
    kind: "message",
    id: `assistant-${crypto.randomUUID()}`,
    role: "assistant",
    blocks: buildAssistantBlocks(job, content)
  };
}

export function useAgentSession() {
  const [currentJobIndex, setCurrentJobIndex] = useState(0);
  const [timeline, setTimeline] = useState<ConversationTimelineItem[]>(initialConversationTimeline);
  const [isThinking, setIsThinking] = useState(false);
  const timeoutIds = useRef<number[]>([]);

  useEffect(() => {
    const pendingTimeouts = timeoutIds.current;

    return () => {
      pendingTimeouts.forEach((timeoutId) => window.clearTimeout(timeoutId));
    };
  }, []);

  const advanceJob = () => {
    setCurrentJobIndex((value) => (value + 1) % demoJobOpportunities.length);
  };

  const sendMessage = (content: string) => {
    const trimmed = content.trim();

    if (!trimmed || isThinking) {
      return;
    }

    const selectedJob = demoJobOpportunities[currentJobIndex];
    setIsThinking(true);

    startTransition(() => {
      setTimeline((previous) => [...previous, createUserMessage(trimmed)]);
    });

    timeoutIds.current.push(
      window.setTimeout(() => {
        startTransition(() => {
          setTimeline((previous) => [
            ...previous,
            {
              kind: "tool",
              id: `tool-${crypto.randomUUID()}`,
              label: "Founder research cache hit",
              tone: "green"
            }
          ]);
        });
      }, 220)
    );

    timeoutIds.current.push(
      window.setTimeout(() => {
        startTransition(() => {
          setTimeline((previous) => [...previous, createAssistantMessage(selectedJob, trimmed)]);
        });
        setIsThinking(false);
      }, 760)
    );
  };

  return {
    jobs: demoJobOpportunities,
    currentJobIndex,
    totalJobCount: demoTotalJobCount,
    timeline,
    isThinking,
    advanceJob,
    sendMessage
  };
}
