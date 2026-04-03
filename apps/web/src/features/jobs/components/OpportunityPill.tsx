import type { LucideIcon } from "lucide-react";

import type { OpportunityTab, OpportunityTabId } from "@/src/domain/job/types";
import { cx } from "@/src/lib/cx";

export function OpportunityPill({
  tab,
  active,
  icon: Icon,
  onSelect
}: {
  tab: OpportunityTab;
  active: boolean;
  icon: LucideIcon;
  onSelect: (tabId: OpportunityTabId) => void;
}) {
  return (
    <button
      type="button"
      className={cx(
        "opportunity-pill",
        tab.tone === "yellow" && "opportunity-pill-yellow",
        active && "opportunity-pill-active",
        active && tab.tone === "yellow" && "opportunity-pill-active-yellow"
      )}
      onClick={() => onSelect(tab.id)}
      aria-pressed={active}
    >
      <Icon className="opportunity-pill-icon" />
      <span>{tab.label}</span>
    </button>
  );
}
