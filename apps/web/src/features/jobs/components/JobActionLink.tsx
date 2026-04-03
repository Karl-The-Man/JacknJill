import type { LucideIcon } from "lucide-react";

import { cx } from "@/src/lib/cx";

export function JobActionLink({
  href,
  icon: Icon,
  label,
  primary = false
}: {
  href: string;
  icon: LucideIcon;
  label: string;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={cx("job-action-link", primary && "job-action-link-primary")}
    >
      <Icon className="job-action-link-icon" />
      <span>{label}</span>
    </a>
  );
}
