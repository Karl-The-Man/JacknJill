import type { TeamPanelData } from "@/src/domain/job/types";
import { FounderCard } from "./FounderCard";

export function TeamPanel({ panel }: { panel: TeamPanelData }) {
  return (
    <div className="opportunity-team-stack">
      <p className="opportunity-team-summary">{panel.fitSummary}</p>
      <div className="opportunity-team-grid">
        {panel.founders.map((founder) => (
          <FounderCard key={founder.name} founder={founder} />
        ))}
      </div>
    </div>
  );
}
