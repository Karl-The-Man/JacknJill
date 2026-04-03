import type { LucideIcon } from "lucide-react";

import { cx } from "@/src/lib/cx";

export function ComposerAction({
  icon: Icon,
  label,
  filled = false,
  round = false,
  disabled = false,
  type = "button"
}: {
  icon: LucideIcon;
  label?: string;
  filled?: boolean;
  round?: boolean;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cx(
        "composer-action",
        filled && "composer-action-filled",
        round && "composer-action-round",
        !label && "composer-action-icon-only"
      )}
    >
      <Icon className="composer-action-icon" />
      {label ? <span>{label}</span> : null}
    </button>
  );
}
