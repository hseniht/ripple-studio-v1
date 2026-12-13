import Link from "next/link";
import type { ReactNode } from "react";

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  linkHref?: string;
  linkLabel?: string;
  compact?: boolean;
};

export default function PageIntro({
  eyebrow,
  title,
  description,
  linkHref,
  linkLabel,
  compact = false,
}: PageIntroProps) {
  const Heading = compact ? "h2" : "h1";

  return (
    <section className={`page-intro${compact ? " page-intro-compact" : ""}`}>
      <div className="page-intro-inner">
        <p className="eyebrow">{eyebrow}</p>
        <Heading>{title}</Heading>
        <p className="page-intro-description">{description}</p>
        {linkHref && linkLabel && (
          <Link className="text-link" href={linkHref}>{linkLabel} <span aria-hidden="true">→</span></Link>
        )}
      </div>
      <span className="page-intro-mark" aria-hidden="true">✳</span>
    </section>
  );
}
