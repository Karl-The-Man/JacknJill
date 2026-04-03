import type { LucideIcon } from "lucide-react";

import { cx } from "@/src/lib/cx";

export function JobsSubTab({
  icon: Icon,
  label,
  count,
  active = false
}: {
  icon: LucideIcon;
  label: string;
  count?: string;
  active?: boolean;
}) {
  return (
    <button type="button" className={cx("jobs-subtab", active && "jobs-subtab-active")}>
      <Icon className="jobs-subtab-icon" />
      <span>{label}</span>
      {count ? (
        <span className={cx("jobs-subtab-count", active && "jobs-subtab-count-active")}>
          {count}
        </span>
      ) : null}
    </button>
  );
}
