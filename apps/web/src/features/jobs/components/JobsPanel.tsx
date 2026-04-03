import {
  Archive,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Eye,
  House,
  Inbox,
  UserPen
} from "lucide-react";

import type { JobOpportunity } from "@/src/domain/job/types";
import { cx } from "@/src/lib/cx";
import { JobsSubTab } from "@/src/shared/ui/JobsSubTab";
import { SectionTab } from "@/src/shared/ui/SectionTab";
import { FooterActionButton } from "./FooterActionButton";
import { JobCard } from "./JobCard";

export function JobsPanel({
  jobs,
  currentJobIndex,
  totalJobCount,
  onAdvance
}: {
  jobs: JobOpportunity[];
  currentJobIndex: number;
  totalJobCount: number;
  onAdvance: () => void;
}) {
  const activeJob = jobs[currentJobIndex];

  return (
    <section className="jobs-panel">
      <div className="jobs-panel-topnav">
        <SectionTab icon={House} label="Home" hideLabelOnSmall />
        <SectionTab icon={Inbox} label="Jobs" active count={String(totalJobCount)} />
        <SectionTab icon={UserPen} label="Profile" />
        <SectionTab icon={Briefcase} label="Jack's Brief" />
      </div>

      <div className="jobs-surface">
        <div className="jobs-surface-header">
          <div className="jobs-subtabs">
            <JobsSubTab icon={Inbox} label="New" count={String(totalJobCount)} active />
            <JobsSubTab icon={Eye} label="Tracking" count="9" />
            <JobsSubTab icon={Archive} label="Archived" count="1" />
          </div>

          <div className="jobs-counter-wrap">
            <div className="jobs-dots">
              {Array.from({ length: 10 }).map((_, index) => (
                <span
                  key={index}
                  className={cx("jobs-dot", index === currentJobIndex && "jobs-dot-active")}
                />
              ))}
              <span className="jobs-plus-count">+{Math.max(totalJobCount - 10, 0)}</span>
            </div>
            <span className="jobs-total-count">
              {currentJobIndex + 1} of {totalJobCount}
            </span>
          </div>
        </div>

        <div className="jobs-surface-body">
          <div className="jobs-card-stage">
            <JobCard key={activeJob.id} job={activeJob} />
          </div>
        </div>

        <footer className="jobs-surface-footer">
          <div className="jobs-footer-actions">
            <FooterActionButton icon={ArrowLeft} label="Not for me" variant="secondary" onClick={onAdvance} />
            <FooterActionButton icon={ArrowDown} label="Skip" variant="neutral" onClick={onAdvance} />
            <FooterActionButton icon={ArrowRight} label="Interested" variant="primary" onClick={onAdvance} />
          </div>
        </footer>
      </div>
    </section>
  );
}
