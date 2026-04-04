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
  Users,
  UserPen,
  Wrench
} from "lucide-react";

type FitItemId = "role" | "location" | "compensation" | "skills" | "culture" | "team";

type FitRating = "excellent" | "good" | "borderline";

type FounderProfile = {
  photoSrc: string;
  name: string;
  title: string;
  credibility: string;
  fitAngle: string;
  linkedinHref: string;
};

type JobDetailBlock =
  | {
      type: "paragraph";
      body: string;
      label?: string;
    }
  | {
      type: "list";
      items: string[];
      label?: string;
    }
  | {
      type: "link";
      label: string;
      href: string;
    };

type JobDetailSection = {
  title: string;
  blocks: JobDetailBlock[];
};

type BaseFitItem = {
  id: Exclude<FitItemId, "team">;
  title: string;
  icon: LucideIcon;
  rating: FitRating;
  body: string;
};

type TeamFitItem = {
  id: "team";
  title: string;
  icon: LucideIcon;
  rating: FitRating;
  summary: string;
  founders: [FounderProfile, FounderProfile];
};

type JobFitItem = BaseFitItem | TeamFitItem;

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
  detailSections: JobDetailSection[];
  fitItems: JobFitItem[];
};

const jobsSurfaceStats = {
  totalCount: 36,
  newCount: 36,
  trackingCount: 9,
  archivedCount: 1,
  visibleDots: 10,
  extraCount: 26
};

const jobOpportunities: JobOpportunity[] = [
  {
    id: "uplane",
    company: "Uplane",
    roleTitle: "Founding AI Engineer",
    locationLabel: "San Francisco · Onsite",
    compensationLabel: "est. $90k - $110k",
    postedLabel: "Posted last month",
    sourceLabel: "Web-sourced",
    logoSrc: "/uplane-logo.jpg",
    logoAlt: "Uplane logo",
    jobPostHref:
      "https://jobs.ashbyhq.com/uplane/4d643fab-1e42-4f07-b28a-d3a2ec181bc5?utm_source=jackandjill",
    summaryBullets: [
      "Uplane builds AI for marketing budget optimization. You'd be a Founding AI Engineer solving a massive problem.",
      "Your AI focus and bootstrapping experience are ideal for this founding engineer seat.",
      "Confirm the exact salary band and equity package, because that is the main remaining calibration point."
    ],
    detailSections: [
      {
        title: "Company",
        blocks: [
          {
            type: "paragraph",
            body:
              "Uplane builds AI for marketing budget optimization, helping teams make faster spend decisions with tighter attribution and clearer feedback loops."
          }
        ]
      },
      {
        title: "Role",
        blocks: [
          {
            type: "paragraph",
            body:
              "Uplane is hiring a Founding AI Engineer to own AI-native product development alongside the founders, with real scope across architecture, backend systems, and fast iteration."
          },
          {
            type: "list",
            label: "Core expectations",
            items: [
              "Founding / first core technical hire with full-time onsite collaboration in San Francisco.",
              "Strong AI/ML judgment plus backend execution across Node.js, TypeScript, and PostgreSQL.",
              "Comfort shipping quickly from founder feedback, without much process overhead."
            ]
          },
          {
            type: "list",
            label: "Standout benefits",
            items: [
              "Relocation and visa sponsorship are highlighted.",
              "The cash range looks light for SF, so equity and upside still need calibration."
            ]
          }
        ]
      }
    ],
    fitItems: [
      {
        id: "role",
        title: "Excellent on role",
        icon: Briefcase,
        rating: "excellent",
        body:
          "Founding AI Engineer ownership is tightly aligned with your search for an early builder seat with real product leverage."
      },
      {
        id: "location",
        title: "Excellent on location",
        icon: MapPin,
        rating: "excellent",
        body:
          "San Francisco is a top-choice market, and the onsite setup matches your preference for close founder collaboration."
      },
      {
        id: "compensation",
        title: "Good on compensation",
        icon: Banknote,
        rating: "good",
        body:
          "The listed range is workable, but this only becomes a top-tier comp story once equity and exact upside are clarified."
      },
      {
        id: "skills",
        title: "Excellent on skills",
        icon: Wrench,
        rating: "excellent",
        body:
          "The mix of AI/ML work, backend systems, and fast product shipping fits your strengths unusually well."
      },
      {
        id: "culture",
        title: "Excellent on culture",
        icon: Building2,
        rating: "excellent",
        body:
          "YC-era speed, founder proximity, and a high-intensity startup operating rhythm all line up with the environment you want."
      },
      {
        id: "team",
        title: "Excellent on team",
        icon: Users,
        rating: "excellent",
        summary:
          "Direct access to a commercial CEO and a technical founder makes this feel like a real builder seat.",
        founders: [
          {
            photoSrc: "/uplane-founder-a.jpg",
            name: "Julius Korfgen",
            title: "Co-Founder & CEO",
            credibility:
              "Scaled a lead platform past $10M in monthly revenue after managing seven-figure ad spend.",
            fitAngle: "Commercial founder with hard go-to-market signal.",
            linkedinHref: "https://www.linkedin.com/in/julius-koerfgen/"
          },
          {
            photoSrc: "/uplane-founder-c.jpg",
            name: "Lukas Vollmer",
            title: "Founder",
            credibility:
              "15 years full-stack, former Head of Engineering at two YC-backed companies.",
            fitAngle: "Technical founder who can push product and engineering from day one.",
            linkedinHref: "https://www.linkedin.com/in/lukasvollmer/"
          }
        ]
      }
    ]
  },
  {
    id: "plato",
    company: "Plato",
    roleTitle: "Full-Stack Typescript Product Engineer",
    locationLabel: "Berlin · Hybrid",
    compensationLabel: "est. £60k - £80k",
    postedLabel: "Posted last month",
    sourceLabel: "Web-sourced",
    logoSrc: "/platoapp.jpeg",
    logoAlt: "Plato logo",
    jobPostHref: "https://jobs.ashbyhq.com/platoapp",
    summaryBullets: [
      "AI-powered wholesale platform, with ownership over the core UX and product surface of a category-defining SaaS product.",
      "Your full-stack TypeScript and React background maps well to what they need from an early product engineer.",
      "Relocation, visa support, and exact equity numbers are not clearly spelled out, so those would need follow-up."
    ],
    detailSections: [
      {
        title: "Company",
        blocks: [
          {
            type: "paragraph",
            body:
              "Plato is building AI-powered software for wholesale merchants, with the product centered on messy operational workflows and real customer pain."
          }
        ]
      },
      {
        title: "Role",
        blocks: [
          {
            type: "paragraph",
            body:
              "Plato is hiring a Full-Stack Typescript Product Engineer to build the main customer-facing workflow, with early product-engineering scope and close founder contact."
          },
          {
            type: "list",
            label: "Core expectations",
            items: [
              "Full-time hybrid role in Berlin with founding-style ownership.",
              "Strong TypeScript, React, PostgreSQL, and enough product judgment to ship end to end.",
              "Comfort translating messy requirements into shipped features with little ceremony."
            ]
          },
          {
            type: "list",
            label: "Standout benefits",
            items: [
              "The product ambition and founder quality are attractive.",
              "Compensation, visa support, and exact equity details still look under-specified."
            ]
          }
        ]
      }
    ],
    fitItems: [
      {
        id: "role",
        title: "Excellent on role",
        icon: Briefcase,
        rating: "excellent",
        body:
          "This is an early product-engineering seat with meaningful ownership, which is exactly the kind of scope you want."
      },
      {
        id: "location",
        title: "Good on location",
        icon: MapPin,
        rating: "good",
        body:
          "Berlin is still inside your search map, but it is a secondary preference compared with London or SF."
      },
      {
        id: "compensation",
        title: "Borderline on compensation",
        icon: Banknote,
        rating: "borderline",
        body:
          "The current signal on salary and equity is thinner than you want, so this likely needs clarification before it becomes a top-tier fit."
      },
      {
        id: "skills",
        title: "Excellent on skills",
        icon: Wrench,
        rating: "excellent",
        body:
          "Full-stack TypeScript, React, PostgreSQL, and product ownership all line up directly with your current stack."
      },
      {
        id: "culture",
        title: "Excellent on culture",
        icon: Building2,
        rating: "excellent",
        body:
          "Founder-led intensity, investor-backed ambition, and a real push-hard early-stage culture fit the environments you gravitate toward."
      },
      {
        id: "team",
        title: "Excellent on team",
        icon: Users,
        rating: "excellent",
        summary:
          "Plato reads like a founder-led operating team with enough domain depth to keep the role close to customers and execution.",
        founders: [
          {
            photoSrc: "/plato-benedikt.webp",
            name: "Benedikt Nolte",
            title: "Founder & CEO",
            credibility:
              "Wholesale family business background, plus McKinsey and Cherry Ventures experience.",
            fitAngle: "Commercial founder with clear customer intuition.",
            linkedinHref: "https://www.linkedin.com/in/benediktnolte/"
          },
          {
            photoSrc: "/plato-matthias.webp",
            name: "Matthias Heinrich",
            title: "Founder & CPO",
            credibility:
              "Built at Rocket Internet and advised digitization projects at Roland Berger.",
            fitAngle: "Product-minded operator close to messy real workflows.",
            linkedinHref: "https://www.linkedin.com/in/matthiasheinrichmorales/"
          }
        ]
      }
    ]
  },
  {
    id: "jack-and-jill",
    company: "Jack & Jill",
    roleTitle: "Founding Engineer",
    locationLabel: "London · Onsite",
    compensationLabel: "£240k+ total comp",
    postedLabel: "Posted recently",
    sourceLabel: "Company site",
    logoSrc: "/brand-logo.png",
    logoAlt: "Jack & Jill logo",
    jobPostHref: "https://jackandjill.ai/",
    summaryBullets: [
      "Jack & Jill is building AI agents for both candidates and companies, aiming to become default infrastructure for the future labor market.",
      "The role offers unusually high leverage: real product ownership, elite founders, strong traction, and the ability to shape the product at the application layer.",
      "This is a high-intensity, high-agency environment with exceptional upside and is exactly the kind of ambitious in-person builder setup you want."
    ],
    detailSections: [
      {
        title: "Company",
        blocks: [
          {
            type: "paragraph",
            body:
              "Jack & Jill is building AI agents for candidates and companies, aiming to become default infrastructure for how talent and hiring get matched."
          },
          {
            type: "link",
            label: "jackandjill.ai",
            href: "https://jackandjill.ai/"
          }
        ]
      },
      {
        title: "Role",
        blocks: [
          {
            type: "paragraph",
            body:
              "Jack & Jill is hiring a Founding Engineer to build the core agent experience with the founders in London, owning real application-layer product surface and fast iteration loops."
          },
          {
            type: "list",
            label: "Core expectations",
            items: [
              "Founding / first-ten product engineer with full-time in-person collaboration in London.",
              "Strong product engineering across Next.js, TypeScript, Python or FastAPI, and PostgreSQL.",
              "Comfort moving quickly through AI-heavy workflows with high standards and little process."
            ]
          },
          {
            type: "list",
            label: "Standout benefits",
            items: [
              "£240k+ total compensation with a flexible cash and equity split.",
              "Exceptional upside when combined with the founder quality, traction, and in-room leverage."
            ]
          }
        ]
      }
    ],
    fitItems: [
      {
        id: "role",
        title: "Excellent on role",
        icon: Briefcase,
        rating: "excellent",
        body:
          "Founding Engineer title, deep ownership, and direct product leverage make this one of the strongest role fits in the set."
      },
      {
        id: "location",
        title: "Excellent on location",
        icon: MapPin,
        rating: "excellent",
        body:
          "Shoreditch-based, fully in-person work is a direct match for your London preference and collaborative working style."
      },
      {
        id: "compensation",
        title: "Excellent on compensation",
        icon: Banknote,
        rating: "excellent",
        body:
          "£240k+ total compensation with flexible cash and equity sits at the top end of what you are targeting."
      },
      {
        id: "skills",
        title: "Excellent on skills",
        icon: Wrench,
        rating: "excellent",
        body:
          "AI-native product engineering across TypeScript, Next.js, Python, and fast iteration maps extremely well to your current profile."
      },
      {
        id: "culture",
        title: "Excellent on culture",
        icon: Building2,
        rating: "excellent",
        body:
          "Breakneck speed, high standards, founder-heavy decision making, and massive ambition all make this an unusually tight culture fit."
      },
      {
        id: "team",
        title: "Excellent on team",
        icon: Users,
        rating: "excellent",
        summary:
          "This is a classic shoulder-to-shoulder founder setup, high standards, direct feedback, and real founder-market credibility.",
        founders: [
          {
            photoSrc: "/jnj-matthew.jpg",
            name: "Matthew Wilson",
            title: "Co-Founder",
            credibility:
              "3x founder, scaled Omnipresent from 0 to a $600M valuation in three years.",
            fitAngle: "Repeat founder with real scale muscle.",
            linkedinHref: "https://www.linkedin.com/in/matthew-wilson-671a757a/"
          },
          {
            photoSrc: "/jnj-saaras.jpg",
            name: "Saaras Mehan",
            title: "Co-Founder",
            credibility:
              "YC, EF, Cambridge, Microsoft Research, and Kular.ai from $0 to $3M ARR in a year.",
            fitAngle: "Technical founder with unusual startup speed.",
            linkedinHref: "https://www.linkedin.com/in/saaras-mehan/"
          }
        ]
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

function TeamFounderCard({ founder }: { founder: FounderProfile }) {
  return (
    <article className="team-founder-card">
      <Image
        src={founder.photoSrc}
        alt={founder.name}
        width={44}
        height={44}
        className="team-founder-avatar"
      />

      <div className="team-founder-copy">
        <div className="team-founder-heading">
          <h5>{founder.name}</h5>
          <p>{founder.title}</p>
        </div>

        <p className="team-founder-credibility">{founder.credibility}</p>
        <p className="team-founder-fit">{founder.fitAngle}</p>

        <a
          href={founder.linkedinHref}
          target="_blank"
          rel="noreferrer noopener"
          className="team-founder-link"
        >
          <span>LinkedIn</span>
          <ExternalLink className="team-founder-link-icon" />
        </a>
      </div>
    </article>
  );
}

function TeamFitContent({ item }: { item: TeamFitItem }) {
  return (
    <div className="fit-team-stack">
      <p className="fit-team-summary">{item.summary}</p>
      <div className="fit-team-grid">
        {item.founders.map((founder) => (
          <TeamFounderCard key={founder.name} founder={founder} />
        ))}
      </div>
    </div>
  );
}

function FitCard({ item }: { item: JobFitItem }) {
  const Icon = item.icon;

  return (
    <article
      className={cx(
        "fit-card",
        item.rating === "good" && "fit-card-good",
        item.rating === "borderline" && "fit-card-borderline"
      )}
    >
      <div className="fit-card-heading">
        <span className="fit-card-icon-wrap">
          <Icon className="fit-card-icon" />
        </span>
        <h4>{item.title}</h4>
      </div>

      <div className="fit-card-body">
        {item.id === "team" ? <TeamFitContent item={item} /> : <p>{item.body}</p>}
      </div>
    </article>
  );
}

function JobSummaryCard({ bullets }: { bullets: string[] }) {
  return (
    <div className="job-summary-card">
      <ul className="job-summary-list">
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </div>
  );
}

function JobDetailSectionCard({ section }: { section: JobDetailSection }) {
  return (
    <section className="job-detail-section">
      <h3 className="job-detail-section-title">{section.title}</h3>

      <div className="job-detail-content">
        {section.blocks.map((block, index) => {
          if (block.type === "paragraph") {
            return (
              <p key={`${section.title}-paragraph-${index}`} className="job-detail-paragraph">
                {block.label ? <strong>{block.label}: </strong> : null}
                {block.body}
              </p>
            );
          }

          if (block.type === "list") {
            return (
              <div key={`${section.title}-list-${index}`} className="job-detail-list-block">
                {block.label ? (
                  <p className="job-detail-list-label">
                    <strong>{block.label}:</strong>
                  </p>
                ) : null}

                <ul className="job-detail-list">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          }

          return (
            <a
              key={`${section.title}-link-${index}`}
              href={block.href}
              target="_blank"
              rel="noreferrer noopener"
              className="job-detail-link"
            >
              <span>{block.label}</span>
              <ExternalLink className="job-detail-link-icon" />
            </a>
          );
        })}
      </div>
    </section>
  );
}

function JobPostButton({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="job-post-button"
    >
      <span>View job post</span>
      <ExternalLink className="job-post-button-icon" />
    </a>
  );
}

function FitSection({ items }: { items: JobFitItem[] }) {
  return (
    <section className="fit-section">
      <p className="fit-section-title">Fit</p>
      <div className="fit-section-stack">
        {items.map((item) => (
          <FitCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

function JobCard({ job }: { job: JobOpportunity }) {
  return (
    <article className="job-card-shell opportunity-card opportunity-card-enter">
      <div className="job-card">
        <div className="job-overview-card">
          <div className="job-card-header">
            <div className="job-card-heading">
              <div className="job-logo-tile">
                <Image
                  src={job.logoSrc}
                  alt={job.logoAlt}
                  width={48}
                  height={48}
                  className="job-logo-image"
                  priority
                />
              </div>

              <div className="job-header-copy">
                <h2 className="job-primary-title">{job.roleTitle}</h2>

                <div className="job-primary-meta">
                  <span>{job.company}</span>
                  <span className="job-meta-separator">•</span>
                  <span>{job.locationLabel}</span>
                  <span className="job-meta-separator">•</span>
                  <span className="job-compensation-label">{job.compensationLabel}</span>
                </div>

                <div className="job-secondary-meta">
                  <span>{job.postedLabel}</span>
                  <span className="job-meta-separator">•</span>
                  <span className="job-source-label">
                    <Globe className="job-source-icon" />
                    {job.sourceLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <JobSummaryCard bullets={job.summaryBullets} />
        </div>

        <div className="job-detail-section-stack">
          {job.detailSections.map((section) => (
            <JobDetailSectionCard key={section.title} section={section} />
          ))}
        </div>

        <JobPostButton href={job.jobPostHref} />
        <FitSection items={job.fitItems} />
      </div>
    </article>
  );
}

function JobsEdgeArrowButton({
  direction,
  onClick
}: {
  direction: "previous" | "next";
  onClick: () => void;
}) {
  const Icon = direction === "previous" ? ArrowLeft : ArrowRight;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        "jobs-edge-arrow",
        direction === "previous" && "jobs-edge-arrow-prev",
        direction === "next" && "jobs-edge-arrow-next"
      )}
      aria-label={direction === "previous" ? "Previous job" : "Next job"}
    >
      <Icon className="jobs-edge-arrow-icon" />
    </button>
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

function FooterShortcuts() {
  return (
    <div className="jobs-footer-shortcuts">
      <span className="shortcut-heading">
        <Keyboard className="shortcut-keyboard-icon" />
        <span>Shortcuts:</span>
      </span>

      <span className="shortcut-group">
        <span className="shortcut-pill">←</span>
        <span className="shortcut-pill">→</span>
        <span>Navigate</span>
      </span>

      <span className="shortcut-group">
        <span className="shortcut-pill">S</span>
        <span>Not for me</span>
      </span>

      <span className="shortcut-group">
        <span className="shortcut-pill">T</span>
        <span>Track</span>
      </span>
    </div>
  );
}

export function DashboardReplica() {
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const [currentJobIndex, setCurrentJobIndex] = useState(0);
  const activeJob = jobOpportunities[currentJobIndex];
  const canGoToPreviousJob = currentJobIndex > 0;
  const canGoToNextJob = currentJobIndex < jobOpportunities.length - 1;

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = 92;
    }
  }, []);

  useEffect(() => {
    const isEditableTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) {
        return false;
      }

      if (target.isContentEditable) {
        return true;
      }

      const tagName = target.tagName;
      return tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT";
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (isEditableTarget(event.target)) {
        return;
      }

      const lowerKey = event.key.toLowerCase();

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setCurrentJobIndex((currentIndex) => Math.max(0, currentIndex - 1));
        return;
      }

      if (event.key === "ArrowRight" || lowerKey === "s" || lowerKey === "t") {
        event.preventDefault();
        setCurrentJobIndex((currentIndex) =>
          Math.min(jobOpportunities.length - 1, currentIndex + 1)
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const goToNextJob = () => {
    setCurrentJobIndex((currentIndex) => Math.min(jobOpportunities.length - 1, currentIndex + 1));
  };

  const goToPreviousJob = () => {
    setCurrentJobIndex((currentIndex) => Math.max(0, currentIndex - 1));
  };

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
            <SectionTab icon={Inbox} label="Jobs" active count={`${jobsSurfaceStats.totalCount}`} />
            <SectionTab icon={UserPen} label="Profile" />
            <SectionTab icon={Briefcase} label="Jack's Brief" />
          </div>

          <div className="jobs-surface">
            <div className="jobs-surface-header">
              <div className="jobs-subtabs">
                <JobsSubTab icon={Inbox} label="New" count={`${jobsSurfaceStats.newCount}`} active />
                <JobsSubTab icon={Eye} label="Tracking" count={`${jobsSurfaceStats.trackingCount}`} />
                <JobsSubTab icon={Archive} label="Archived" count={`${jobsSurfaceStats.archivedCount}`} />
              </div>

              <div className="jobs-counter-wrap">
                <div className="jobs-dots">
                  {Array.from({ length: jobsSurfaceStats.visibleDots }).map((_, index) => (
                    <span
                      key={index}
                      className={cx("jobs-dot", index === currentJobIndex && "jobs-dot-active")}
                    />
                  ))}
                  <span className="jobs-plus-count">+{jobsSurfaceStats.extraCount}</span>
                </div>
                <span className="jobs-total-count">
                  {currentJobIndex + 1} of {jobsSurfaceStats.totalCount}
                </span>
              </div>
            </div>

            <div className="jobs-surface-body">
              <div className="jobs-card-stage">
                {canGoToPreviousJob ? (
                  <JobsEdgeArrowButton direction="previous" onClick={goToPreviousJob} />
                ) : null}
                <JobCard key={activeJob.id} job={activeJob} />
                {canGoToNextJob ? (
                  <JobsEdgeArrowButton direction="next" onClick={goToNextJob} />
                ) : null}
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
              <FooterShortcuts />
            </footer>
          </div>
        </section>
      </div>
    </div>
  );
}
