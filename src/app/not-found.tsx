import Link from "next/link";
import { ArrowRight } from "lucide-react";
export default function NotFound() {
  return (
    <main id="main" className="cs-site cs-section cs-wrap">
      <p className="cs-eyebrow">Error 404</p>
      <h1>Page not found</h1>
      <div className="cs-actions">
        <Link className="cs-btn" href="/">
          Back to home <ArrowRight />
        </Link>
        <Link className="cs-link" href="/projects">
          View projects <ArrowRight />
        </Link>
      </div>
    </main>
  );
}
