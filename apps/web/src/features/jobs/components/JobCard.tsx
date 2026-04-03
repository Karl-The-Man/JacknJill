"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Banknote,
  Briefcase,
  Building2,
  ExternalLink,
  Globe,
  MapPin,
  MessageSquare,
  Users,
  Wrench
} from "lucide-react";

import { opportunityTabOrder } from "@/src/domain/job/fixtures";
import type { JobOpportunity, OpportunityTabId } from "@/src/domain/job/types";
import { cx } from "@/src/lib/cx";
import { JobActionLink } from "./JobActionLink";
import { OpportunityPanel } from "./OpportunityPanel";
import { OpportunityPill } from "./OpportunityPill";

const tabIconMap: Record<OpportunityTabId, LucideIcon> = {
  jack: MessageSquare,
  role: Briefcase,
  location: MapPin,
  compensation: Banknote,
  skills: Wrench,
  culture: Building2,
  team: Users
};

export function JobCard({ job }: { job: JobOpportunity }) {
  const [activeTab, setActiveTab] = useState<OpportunityTabId>("jack");
  const [panelHeight, setPanelHeight] = useState<number | null>(null);
  const panelContentRef = useRef<HTMLDivElement>(null);
  const activeOpportunity = job.tabs[activeTab];
  const ActiveIcon = tabIconMap[activeTab];

  useEffect(() => {
    setActiveTab("jack");
  }, [job.id]);

  useLayoutEffect(() => {
    const node = panelContentRef.current;

    if (!node) {
      return;
    }

    const updateHeight = () => {
      setPanelHeight(node.offsetHeight);
    };

    updateHeight();

    if (typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(() => {
      updateHeight();
    });

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [activeTab, job.id]);

  return (
    <article className="job-card opportunity-card opportunity-card-enter">
      <div className="opportunity-card-header">
        <div className="opportunity-card-heading">
          <div className="job-logo-tile opportunity-logo-tile">
            <Image
              src={job.logoSrc}
              alt={job.logoAlt}
              width={40}
              height={40}
              className="job-logo-image"
              priority
            />
          </div>

          <div className="opportunity-meta">
            <p className="opportunity-company-name">{job.company}</p>
            <div className="opportunity-role-line">
              <span>{job.roleTitle}</span>
              <span className="opportunity-meta-separator">·</span>
              <span>{job.postedLabel}</span>
            </div>
          </div>
        </div>

        <div className="opportunity-card-actions">
          <JobActionLink href={job.websiteHref} icon={Globe} label="Website" />
          <JobActionLink href={job.jobPostHref} icon={ExternalLink} label="Job Post" primary />
        </div>
      </div>

      <div className="opportunity-pill-row">
        {opportunityTabOrder.map((tabId) => (
          <OpportunityPill
            key={tabId}
            tab={job.tabs[tabId]}
            active={activeTab === tabId}
            icon={tabIconMap[tabId]}
            onSelect={setActiveTab}
          />
        ))}
      </div>

      <div
        className={cx("opportunity-panel", activeOpportunity.tone === "yellow" && "opportunity-panel-yellow")}
        style={{ height: panelHeight ? `${panelHeight}px` : "auto" }}
      >
        <div ref={panelContentRef} className="opportunity-panel-measure">
          <OpportunityPanel tab={activeOpportunity} icon={ActiveIcon} />
        </div>
      </div>
    </article>
  );
}
