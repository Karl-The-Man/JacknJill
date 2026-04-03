import { CircleCheck } from "lucide-react";

export function SearchCompleteCard() {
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
