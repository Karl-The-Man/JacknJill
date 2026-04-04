"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Archive,
  ArrowLeft,
  ArrowRight,
  AudioLines,
  Banknote,
  Briefcase,
  Building2,
  CircleCheck,
  CircleHelp,
  CircleX,
  Eye,
  ExternalLink,
  Gift,
  Globe,
  House,
  Inbox,
  Keyboard,
  MapPin,
  MessageCircleHeart,
  Paperclip,
  Phone,
  Settings,
  ThumbsDown,
  ThumbsUp,
  UserPen,
  Wrench
} from "lucide-react";

type JobFitCard = {
  id: string;
  label: string;
  icon: LucideIcon;
  tone: "excellent" | "good";
  body: string;
};

type JobRoleDetails = {
  role: string;
  seniority: string;
  experience: string;
  employmentType: string;
  technicalSkills: string;
  keyResponsibilities: string;
  standoutBenefits: string;
};

type JobOpportunity = {
  id: string;
  company: string;
  roleTitle: string;
  locationLabel: string;
  compensationLabel: string;
  postedLabel: string;
  sourceLabel: string;
  logoSrc: string;
  logoAlt: string;
  jobPostHref: string;
  summaryBullets: string[];
  roleDetails: JobRoleDetails;
  fitCards: JobFitCard[];
};

const jobsPanelStats = {
  total: 50,
  tracking: 9,
  archived: 1,
  visibleDots: 10,
  displayOffset: 4
};

const jobOpportunities: JobOpportunity[] = [
  {
    id: "uplane",
    company: "Uplane",
    roleTitle: "Founding AI Engineer",
    locationLabel: "San Francisco (Onsite)",
    compensationLabel: "$90,000 - $110,000 (est.)",
    postedLabel: "Posted last month",
    sourceLabel: "Web-sourced",
    logoSrc: "/uplane-logo.jpg",
    logoAlt: "Uplane logo",
    jobPostHref:
      "https://jobs.ashbyhq.com/uplane/4d643fab-1e42-4f07-b28a-d3a2ec181bc5?utm_source=jackandjill",
    summaryBullets: [
      "Uplane builds AI for marketing budget optimization. You'd be a Founding AI Engineer solving a massive problem.",
      "Your AI focus and bootstrapping experience are ideal for this Founding Engineer role.",
      "Confirm SF base salary range and specific equity details for this Founding role."
    ],
    roleDetails: {
      role: "Founding AI Engineer",
      seniority: "Founding / early engineering hire",
      experience: "5+ years shipping production AI or product engineering systems",
      employmentType: "Full-time, onsite in San Francisco",
      technicalSkills:
        "Strong applied AI/ML intuition plus TypeScript, Node.js, PostgreSQL, and product-minded full-stack delivery.",
      keyResponsibilities:
        "Own the evaluation and product architecture for Uplane's core AI workflows, partner directly with the founders, and ship quickly from prototype to production.",
      standoutBenefits:
        "Direct founder access, meaningful early equity, and explicit relocation support if you want to be in the room with the team."
    },
    fitCards: [
      {
        id: "uplane-role",
        label: "Excellent on role",
        icon: Briefcase,
        tone: "excellent",
        body: "Founding ownership and fast product iteration line up cleanly with your early-stage builder search."
      },
      {
        id: "uplane-location",
        label: "Excellent on location",
        icon: MapPin,
        tone: "excellent",
        body: "San Francisco is a priority market, and this role is deliberately onsite for tight founder collaboration."
      },
      {
        id: "uplane-compensation",
        label: "Good on compensation",
        icon: Banknote,
        tone: "good",
        body: "The estimated range is solid, but the exact cash-versus-equity mix still needs clarification."
      },
      {
        id: "uplane-skills",
        label: "Excellent on skills",
        icon: Wrench,
        tone: "excellent",
        body: "Applied AI, backend systems, and product shipping all map directly to the stack you've been targeting."
      },
      {
        id: "uplane-culture",
        label: "Excellent on culture",
        icon: Building2,
        tone: "excellent",
        body: "This reads like a founder-led, high-intensity seat where decisions happen fast and the feedback loop is short."
      }
    ]
  },
  {
    id: "plato",
    company: "Plato",
    roleTitle: "Full-Stack Typescript Product Engineer",
    locationLabel: "Berlin (Hybrid)",
    compensationLabel: "£60k - £80k (est.)",
    postedLabel: "Posted last month",
    sourceLabel: "Web-sourced",
    logoSrc: "/platoapp.jpeg",
    logoAlt: "Plato logo",
    jobPostHref: "https://jobs.ashbyhq.com/platoapp",
    summaryBullets: [
      "AI-powered wholesale platform, you'd build the core UX/UI of a category-defining SaaS product.",
      "Full-stack TS/React experience and AI focus align with building Plato's core application.",
      "Relocation, visa support, and exact salary/equity details are not listed."
    ],
    roleDetails: {
      role: "Full-Stack Typescript Product Engineer",
      seniority: "Early product engineering hire",
      experience: "4+ years building commercial web products in TypeScript-heavy teams",
      employmentType: "Full-time, hybrid in Berlin",
      technicalSkills:
        "TypeScript, React, PostgreSQL, and pragmatic product engineering across frontend and backend systems.",
      keyResponsibilities:
        "Build the customer-facing product end-to-end, sharpen the UX of a complex B2B workflow, and operate close to the founders as they define the platform.",
      standoutBenefits:
        "High leverage on the core product, meaningful influence on the roadmap, and exposure to a founder-led team with strong market conviction."
    },
    fitCards: [
      {
        id: "plato-role",
        label: "Excellent on role",
        icon: Briefcase,
        tone: "excellent",
        body: "This is the kind of broad product-engineering seat where you can own user experience and architecture together."
      },
      {
        id: "plato-location",
        label: "Good on location",
        icon: MapPin,
        tone: "good",
        body: "Berlin is still in the target set, but it is a step behind London if you're optimizing for your first choice hub."
      },
      {
        id: "plato-compensation",
        label: "Good on compensation",
        icon: Banknote,
        tone: "good",
        body: "The estimated band is workable, though it reads lighter than the most ambitious packages you're benchmarking against."
      },
      {
        id: "plato-skills",
        label: "Excellent on skills",
        icon: Wrench,
        tone: "excellent",
        body: "Full-stack TypeScript, systems thinking, and product craftsmanship are exactly the muscles this team appears to want."
      },
      {
        id: "plato-culture",
        label: "Good on culture",
        icon: Building2,
        tone: "good",
        body: "Founder-led and ambitious, but it looks slightly calmer and more structured than the most intense builder environments."
      }
    ]
  },
  {
    id: "jack-and-jill",
    company: "Jack & Jill",
    roleTitle: "Founding Engineer",
    locationLabel: "London (Onsite)",
    compensationLabel: "£240k+ total comp",
    postedLabel: "Posted recently",
    sourceLabel: "Company site",
    logoSrc: "/brand-logo.png",
    logoAlt: "Jack & Jill logo",
    jobPostHref: "https://jackandjill.ai/",
    summaryBullets: [
      "Jack & Jill is building AI agents for both candidates and companies, aiming to become the default infrastructure for the future labor market.",
      "Founding Engineer offers unusually high leverage: real product ownership, elite founders, fast growth, and strong early traction.",
      "This is a high-intensity, high-agency environment with exceptional upside and exactly the kind of ambitious in-person builder setup you want."
    ],
    roleDetails: {
      role: "Founding Engineer",
      seniority: "Founding / staff-level product builder",
      experience: "8+ years across product engineering, startup execution, and technical leadership",
      employmentType: "Full-time, onsite in London",
      technicalSkills:
        "Strong full-stack product engineering across Next.js, TypeScript, Python/FastAPI, PostgreSQL, and AI-native product iteration.",
      keyResponsibilities:
        "Own product architecture, ship directly with the founders, and help turn a fast-growing labor-market platform into the category-defining default.",
      standoutBenefits:
        "Exceptional compensation flexibility, elite founder proximity, and the pace of a company trying to win a massive market early."
    },
    fitCards: [
      {
        id: "jnj-role",
        label: "Excellent on role",
        icon: Briefcase,
        tone: "excellent",
        body: "Founding ownership, application-layer product building, and direct influence on the roadmap make this unusually high leverage."
      },
      {
        id: "jnj-location",
        label: "Excellent on location",
        icon: MapPin,
        tone: "excellent",
        body: "London and fully onsite is the exact operating setup you described wanting for the next chapter."
      },
      {
        id: "jnj-compensation",
        label: "Excellent on compensation",
        icon: Banknote,
        tone: "excellent",
        body: "£240k+ total comp with flexible cash-versus-equity structure is at the very top end of your stated target."
      },
      {
        id: "jnj-skills",
        label: "Excellent on skills",
        icon: Wrench,
        tone: "excellent",
        body: "AI-native product execution, TypeScript-heavy shipping, and startup pragmatism are all central to the role."
      },
      {
        id: "jnj-culture",
        label: "Excellent on culture",
        icon: Building2,
        tone: "excellent",
        body: "Breakneck speed, high standards, founder intensity, and real ambition make this one of the strongest culture matches in the set."
      }
    ]
  }
];

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function HeaderIconButton({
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

function MessageBubble({
  align,
  children,
  compact = false
}: {
  align: "left" | "right";
  children: ReactNode;
  compact?: boolean;
}) {
  return (
    <div className={cx("chat-row", align === "right" && "chat-row-right")}>
      <div
        className={cx(
          "message-bubble",
          align === "right" ? "message-user" : "message-assistant",
          compact && "message-compact"
        )}
      >
        {children}
      </div>
    </div>
  );
}

function ToolBadge({
  icon: Icon,
  label,
  tone
}: {
  icon: LucideIcon;
  label: string;
  tone: "green" | "red";
}) {
  return (
    <div className={cx("tool-badge", tone === "green" ? "tool-green" : "tool-red")}>
      <Icon className="tool-badge-icon" />
      <span>{label}</span>
    </div>
  );
}

function SearchCompleteCard() {
  return (
    <div className="search-complete-card">
      <div className="search-complete-header">
        <span className="search-check">
          <CircleCheck className="search-check-icon" />
        </span>
        <h3>Search complete</h3>
      </div>
      <div className="search-complete-body">
        <div className="search-progress-track">
          <div className="search-progress-fill" />
        </div>
        <p>Found matching jobs</p>
      </div>
    </div>
  );
}

function ComposerAction({
  icon: Icon,
  label,
  filled = false,
  round = false
}: {
  icon: LucideIcon;
  label?: string;
  filled?: boolean;
  round?: boolean;
}) {
  return (
    <button
      type="button"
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

function SectionTab({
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

function JobsSubTab({
  icon: Icon,
  label,
  count,
  active = false
}: {
  icon: LucideIcon;
  label: string;
  count?: string;
  active?: boolean;
}) {
  return (
    <button type="button" className={cx("jobs-subtab", active && "jobs-subtab-active")}>
      <Icon className="jobs-subtab-icon" />
      <span>{label}</span>
      {count ? (
        <span className={cx("jobs-subtab-count", active && "jobs-subtab-count-active")}>
          {count}
        </span>
      ) : null}
    </button>
  );
}

function FitCard({ fitCard }: { fitCard: JobFitCard }) {
  const Icon = fitCard.icon;

  return (
    <article className={cx("job-fit-card", fitCard.tone === "good" && "job-fit-card-good")}>
      <div className="job-fit-card-header">
        <span className="job-fit-card-icon-wrap">
          <Icon className="job-fit-card-icon" />
        </span>
        <h5 className="job-fit-card-title">{fitCard.label}</h5>
      </div>
      <p className="job-fit-card-body">{fitCard.body}</p>
    </article>
  );
}

function JobCard({ job }: { job: JobOpportunity }) {
  return (
    <article className="job-card opportunity-card-enter">
      <div className="opportunity-card-header">
        <div className="opportunity-card-heading">
          <div className="job-logo-tile">
            <Image
              src={job.logoSrc}
              alt={job.logoAlt}
              width={56}
              height={56}
              className="job-logo-image"
              priority
            />
          </div>

          <div className="job-card-meta">
            <h3 className="job-card-title">{job.roleTitle}</h3>
            <div className="job-primary-meta">
              <span>{job.company}</span>
              <span className="opportunity-meta-separator">•</span>
              <span>{job.locationLabel}</span>
              <span className="opportunity-meta-separator">•</span>
              <span className="job-compensation-label">{job.compensationLabel}</span>
            </div>
            <div className="job-secondary-meta">
              <span>{job.postedLabel}</span>
              <span className="opportunity-meta-separator">•</span>
              <span className="job-source-line">
                <Globe className="job-source-icon" />
                <span>{job.sourceLabel}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="job-card-summary">
        <ul className="job-summary-list">
          {job.summaryBullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>

      <section className="job-detail-section">
        <h4 className="job-section-heading">Role</h4>
        <div className="job-role-copy">
          <p>
            <strong>Role:</strong> {job.roleDetails.role}
            <br />
            <strong>Seniority:</strong> {job.roleDetails.seniority}
            <br />
            <strong>Experience:</strong> {job.roleDetails.experience}
            <br />
            <strong>Employment Type:</strong> {job.roleDetails.employmentType}
          </p>
          <p>
            <strong>Technical Skills:</strong> {job.roleDetails.technicalSkills}
          </p>
          <p>
            <strong>Key Responsibilities:</strong> {job.roleDetails.keyResponsibilities}
          </p>
          <p>
            <strong>Standout Benefits:</strong> {job.roleDetails.standoutBenefits}
          </p>
        </div>
      </section>

      <a
        href={job.jobPostHref}
        target="_blank"
        rel="noreferrer noopener"
        className="job-post-cta"
      >
        <span>View job post</span>
        <ExternalLink className="job-post-cta-icon" />
      </a>

      <section className="job-detail-section job-detail-section-fit">
        <h4 className="job-section-heading">Fit</h4>
        <div className="job-fit-stack">
          {job.fitCards.map((fitCard) => (
            <FitCard key={fitCard.id} fitCard={fitCard} />
          ))}
        </div>
      </section>
    </article>
  );
}

function FooterActionButton({
  icon: Icon,
  label,
  variant,
  onClick
}: {
  icon: LucideIcon;
  label: string;
  variant: "secondary" | "primary";
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        "footer-action-button",
        variant === "secondary" && "footer-action-button-secondary",
        variant === "primary" && "footer-action-button-primary"
      )}
    >
      <Icon className="footer-action-icon" />
      <span>{label}</span>
    </button>
  );
}

function JobsEdgeArrow({
  direction,
  onClick
}: {
  direction: "previous" | "next";
  onClick?: () => void;
}) {
  const Icon = direction === "previous" ? ArrowLeft : ArrowRight;

  return (
    <button
      type="button"
      aria-label={direction === "previous" ? "Previous job" : "Next job"}
      onClick={onClick}
      className={cx(
        "jobs-edge-arrow",
        direction === "previous" ? "jobs-edge-arrow-left" : "jobs-edge-arrow-right"
      )}
    >
      <Icon className="jobs-edge-arrow-icon" />
    </button>
  );
}

export function DashboardReplica() {
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const [currentJobIndex, setCurrentJobIndex] = useState(0);
  const activeJob = jobOpportunities[currentJobIndex];

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = 92;
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;

      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setCurrentJobIndex(
          (currentIndex) =>
            (currentIndex - 1 + jobOpportunities.length) % jobOpportunities.length
        );
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setCurrentJobIndex((currentIndex) => (currentIndex + 1) % jobOpportunities.length);
        return;
      }

      if (event.key.toLowerCase() === "s" || event.key.toLowerCase() === "t") {
        event.preventDefault();
        setCurrentJobIndex((currentIndex) => (currentIndex + 1) % jobOpportunities.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const goToNextJob = () => {
    setCurrentJobIndex((currentIndex) => (currentIndex + 1) % jobOpportunities.length);
  };

  const goToPreviousJob = () => {
    setCurrentJobIndex(
      (currentIndex) => (currentIndex - 1 + jobOpportunities.length) % jobOpportunities.length
    );
  };

  const visibleDotCount = Math.min(jobsPanelStats.visibleDots, jobsPanelStats.total);
  const overflowDotCount = Math.max(0, jobsPanelStats.total - visibleDotCount);
  const currentDisplayPosition = jobsPanelStats.displayOffset + currentJobIndex;
  const activeDotIndex = (currentDisplayPosition - 1) % visibleDotCount;

  return (
    <div className="dashboard-shell">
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

      <div className="dashboard-body">
        <section className="chat-panel">
          <div className="chat-scroll" ref={chatScrollRef}>
            <div className="chat-overlay-top" />
            <div className="chat-scroll-inner">
              <div className="chat-top-spacer" />
              <MessageBubble align="left">
                <div className="message-stack">
                  <p>
                    I can definitely help with that. Since you&apos;re targeting high-intensity
                    startups across London, SF, and Europe, the ranges can shift quite a bit.
                  </p>
                  <p>
                    To give you an accurate benchmark, which location and role should we focus on
                    first? (e.g. Founding Engineer in London vs. Backend in SF)
                  </p>
                </div>
              </MessageBubble>

              <MessageBubble align="right" compact>
                <span>Lets do Stockholm, London and Berlin</span>
              </MessageBubble>

              <div className="chat-inline-tools">
                <ToolBadge icon={CircleX} label="Create salary onboarding checklist" tone="red" />
              </div>

              <div className="chat-card-row">
                <SearchCompleteCard />
              </div>

              <MessageBubble align="left">
                <div className="message-stack">
                  <p>Got it. Stockholm, London, and Berlin.</p>
                  <p>
                    To make this as accurate as possible, should we assume a <strong>Founding
                    Engineer</strong> role at a Seed/Series A startup? That&apos;s usually where
                    you&apos;ll see the highest equity-to-cash variance.
                  </p>
                  <p>I&apos;m pulling some current data for those hubs now.</p>
                </div>
              </MessageBubble>

              <MessageBubble align="right" compact>
                <span>yes</span>
              </MessageBubble>

              <div className="chat-inline-tools">
                <ToolBadge icon={CircleCheck} label="Web search (2)" tone="green" />
              </div>

              <MessageBubble align="left">
                <div className="message-stack">
                  <p>
                    Perfect. Focusing on Founding Engineer roles at Seed/Series A startups gives us
                    a clear baseline.
                  </p>
                  <p>
                    While I pull together the exact numbers for Stockholm and Berlin, here&apos;s a
                    quick preview based on the London data I&apos;m seeing:
                  </p>
                  <ul className="chat-bullet-list">
                    <li>
                      <strong>London</strong>: Usually looks like <strong>£65k–£85k</strong> base
                      with <strong>1.0%–2.5%</strong> equity for a founding hire.
                    </li>
                    <li>
                      <strong>Stockholm/Berlin</strong>: Typically slightly lower base (often
                      <strong> €60k–€75k</strong>) but can sometimes offer more aggressive equity if
                      the team is still sub-5 people.
                    </li>
                  </ul>
                  <p>
                    I&apos;m doing a deeper dive into current listings in Stockholm and Berlin right
                    now to see if those ranges have shifted recently. I&apos;ll have the full
                    breakdown for you in a moment.
                  </p>
                </div>
              </MessageBubble>
              <div className="chat-bottom-spacer" />
            </div>
          </div>

          <div className="chat-composer-wrap">
            <div className="chat-composer">
              <span className="chat-composer-placeholder">Press space to speak</span>
              <div className="chat-composer-actions">
                <div className="chat-composer-actions-left">
                  <ComposerAction icon={Paperclip} round />
                  <ComposerAction icon={MessageCircleHeart} label="Coaching" />
                </div>
                <div className="chat-composer-actions-right">
                  <ComposerAction icon={Phone} round />
                  <ComposerAction icon={AudioLines} filled round />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="panel-divider" />

        <section className="jobs-panel">
          <div className="jobs-panel-topnav">
            <SectionTab icon={House} label="Home" hideLabelOnSmall />
            <SectionTab icon={Inbox} label="Jobs" active count={String(jobsPanelStats.total)} />
            <SectionTab icon={UserPen} label="Profile" />
            <SectionTab icon={Briefcase} label="Jack's Brief" />
          </div>

          <div className="jobs-surface">
            <div className="jobs-surface-header">
              <div className="jobs-subtabs">
                <JobsSubTab icon={Inbox} label="New" count={String(jobsPanelStats.total)} active />
                <JobsSubTab icon={Eye} label="Tracking" count={String(jobsPanelStats.tracking)} />
                <JobsSubTab icon={Archive} label="Archived" count={String(jobsPanelStats.archived)} />
              </div>

              <div className="jobs-counter-wrap">
                <div className="jobs-dots">
                  {Array.from({ length: visibleDotCount }).map((_, index) => (
                    <span
                      key={index}
                      className={cx("jobs-dot", index === activeDotIndex && "jobs-dot-active")}
                    />
                  ))}
                  {overflowDotCount > 0 ? (
                    <span className="jobs-plus-count">+{overflowDotCount}</span>
                  ) : null}
                </div>
                <span className="jobs-total-count">
                  {currentDisplayPosition} of {jobsPanelStats.total}
                </span>
              </div>
            </div>

            <div className="jobs-surface-body">
              <div className="jobs-card-stage">
                <JobsEdgeArrow direction="previous" onClick={goToPreviousJob} />
                <JobCard key={activeJob.id} job={activeJob} />
                <JobsEdgeArrow direction="next" onClick={goToNextJob} />
              </div>
            </div>

            <footer className="jobs-surface-footer">
              <div className="jobs-footer-actions">
                <FooterActionButton
                  icon={ThumbsDown}
                  label="Not for me"
                  variant="secondary"
                  onClick={goToNextJob}
                />
                <FooterActionButton
                  icon={ThumbsUp}
                  label="Track"
                  variant="primary"
                  onClick={goToNextJob}
                />
              </div>
              <div className="jobs-footer-shortcuts">
                <div className="shortcut-heading">
                  <Keyboard className="shortcut-keyboard-icon" />
                  <span>Shortcuts:</span>
                </div>
                <div className="shortcut-group">
                  <span className="shortcut-key-pair">
                    <span className="shortcut-pill">←</span>
                    <span className="shortcut-pill">→</span>
                  </span>
                  <span>Navigate</span>
                </div>
                <div className="shortcut-group">
                  <span className="shortcut-pill">S</span>
                  <span>Not for me</span>
                </div>
                <div className="shortcut-group">
                  <span className="shortcut-pill">T</span>
                  <span>Track</span>
                </div>
              </div>
            </footer>
          </div>
        </section>
      </div>
    </div>
  );
}
