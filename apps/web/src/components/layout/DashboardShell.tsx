"use client";

import { ChatPanel } from "@/src/features/chat/components/ChatPanel";
import { JobsPanel } from "@/src/features/jobs/components/JobsPanel";
import { useAgentSession } from "@/src/features/agent-runs/hooks/useAgentSession";
import { DashboardHeader } from "./DashboardHeader";

export function DashboardShell() {
  const { jobs, currentJobIndex, totalJobCount, timeline, isThinking, advanceJob, sendMessage } =
    useAgentSession();

  return (
    <div className="dashboard-shell">
      <DashboardHeader />

      <div className="dashboard-body">
        <ChatPanel items={timeline} isThinking={isThinking} onSendMessage={sendMessage} />
        <div className="panel-divider" />
        <JobsPanel
          jobs={jobs}
          currentJobIndex={currentJobIndex}
          totalJobCount={totalJobCount}
          onAdvance={advanceJob}
        />
      </div>
    </div>
  );
}
