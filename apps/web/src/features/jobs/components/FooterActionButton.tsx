import type { LucideIcon } from "lucide-react";

import { cx } from "@/src/lib/cx";

export function FooterActionButton({
  icon: Icon,
  label,
  variant,
  onClick
}: {
  icon: LucideIcon;
  label: string;
  variant: "secondary" | "neutral" | "primary";
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        "footer-action-button",
        variant === "secondary" && "footer-action-button-secondary",
        variant === "neutral" && "footer-action-button-neutral",
        variant === "primary" && "footer-action-button-primary"
      )}
    >
      <Icon className="footer-action-icon" />
      <span>{label}</span>
    </button>
  );
}
