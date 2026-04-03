import Image from "next/image";
import { CircleHelp, Gift, Settings } from "lucide-react";

import { HeaderIconButton } from "@/src/shared/ui/HeaderIconButton";

export function DashboardHeader() {
  return (
    <header className="top-header">
      <div className="top-header-spacer" />
      <div className="brand-lockup">
        <Image src="/brand-logo.png" alt="Jack & Jill" width={170} height={32} priority />
      </div>
      <div className="top-header-actions">
        <button type="button" className="referrals-button">
          <Gift className="referrals-icon" />
          <span>Referrals</span>
        </button>
        <HeaderIconButton>
          <Settings className="header-icon" />
        </HeaderIconButton>
        <HeaderIconButton>
          <CircleHelp className="header-icon" />
        </HeaderIconButton>
        <HeaderIconButton className="avatar-button">
          <Image src="/avatar.jpg" alt="Karl Vikat" width={32} height={32} className="avatar-image" />
        </HeaderIconButton>
      </div>
    </header>
  );
}
