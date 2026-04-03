import { CircleCheck, CircleX } from "lucide-react";

import { cx } from "@/src/lib/cx";

export function ToolBadge({
  label,
  tone
}: {
  label: string;
  tone: "green" | "red";
}) {
  const Icon = tone === "green" ? CircleCheck : CircleX;

  return (
    <div className={cx("tool-badge", tone === "green" ? "tool-green" : "tool-red")}>
      <Icon className="tool-badge-icon" />
      <span>{label}</span>
    </div>
  );
}
