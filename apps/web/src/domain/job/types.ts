import type { FounderProfile } from "@/src/domain/founder/types";

export type OpportunityTabId =
  | "jack"
  | "role"
  | "location"
  | "compensation"
  | "skills"
  | "culture"
  | "team";

export type OpportunityTone = "green" | "yellow";

export type OpportunityPanelData =
  | {
      variant: "body";
      body: string;
    }
  | {
      variant: "bullets";
      bullets: string[];
    }
  | {
      variant: "team";
      fitSummary: string;
      founders: [FounderProfile, FounderProfile];
    };

export type TeamPanelData = Extract<OpportunityPanelData, { variant: "team" }>;

export type OpportunityTab = {
  id: OpportunityTabId;
  label: string;
  panelTitle: string;
  tone?: OpportunityTone;
  panel: OpportunityPanelData;
};

export type JobOpportunity = {
  id: string;
  company: string;
  roleTitle: string;
  postedLabel: string;
  logoSrc: string;
  logoAlt: string;
  websiteHref: string;
  jobPostHref: string;
  tabs: Record<OpportunityTabId, OpportunityTab>;
};
