import type { ReactNode } from "react";

import { cx } from "@/src/lib/cx";

export function HeaderIconButton({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <button type="button" className={cx("header-icon-button", className)}>
      {children}
    </button>
  );
}
