import Image from "next/image";
import { ExternalLink } from "lucide-react";

import type { FounderProfile } from "@/src/domain/founder/types";

export function FounderCard({ founder }: { founder: FounderProfile }) {
  return (
    <article className="opportunity-founder-card">
      <div className="opportunity-founder-header">
        <Image
          src={founder.photoSrc}
          alt={founder.name}
          width={52}
          height={52}
          className="opportunity-founder-avatar"
        />
        <div className="opportunity-founder-meta">
          <h5>{founder.name}</h5>
          <p>{founder.title}</p>
        </div>
      </div>

      <p className="opportunity-founder-credibility">{founder.credibility}</p>
      <p className="opportunity-founder-fit">{founder.fitAngle}</p>

      <a
        href={founder.linkedinHref}
        target="_blank"
        rel="noreferrer noopener"
        className="opportunity-founder-link"
      >
        <span>LinkedIn</span>
        <ExternalLink className="opportunity-founder-link-icon" />
      </a>
    </article>
  );
}
