import type { LucideIcon } from "lucide-react";

import type { OpportunityTab } from "@/src/domain/job/types";
import { TeamPanel } from "@/src/features/team-intel/components/TeamPanel";

export function OpportunityPanel({
  tab,
  icon: Icon
}: {
  tab: OpportunityTab;
  icon: LucideIcon;
}) {
  const renderBody = () => {
    switch (tab.panel.variant) {
      case "body":
        return <p>{tab.panel.body}</p>;
      case "bullets":
        return (
          <ul className="opportunity-summary-list">
            {tab.panel.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        );
      case "team":
        return <TeamPanel panel={tab.panel} />;
      default:
        return null;
    }
  };

  return (
    <div key={tab.id} className="opportunity-panel-content">
      <Icon className="opportunity-panel-icon" />
      <div className="opportunity-panel-copy">
        <h4>{tab.panelTitle}</h4>
        {renderBody()}
      </div>
    </div>
  );
}
