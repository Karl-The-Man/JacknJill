import type { LucideIcon } from "lucide-react";

import { cx } from "@/src/lib/cx";

export function SectionTab({
  icon: Icon,
  label,
  active = false,
  count,
  hideLabelOnSmall = false
}: {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  count?: string;
  hideLabelOnSmall?: boolean;
}) {
  return (
    <button type="button" className={cx("section-tab", active && "section-tab-active")}>
      <Icon className="section-tab-icon" />
      <span className={hideLabelOnSmall ? "section-tab-label-optional" : undefined}>
        {label}
      </span>
      {count ? (
        <span className={cx("section-tab-count", active && "section-tab-count-active")}>
          {count}
        </span>
      ) : null}
    </button>
  );
}
