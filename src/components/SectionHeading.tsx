import type { ReactNode } from "react";

export function SectionHeading({
  number,
  title,
  description,
  rightSlot,
}: {
  number: string;
  title: string;
  description?: string;
  rightSlot?: ReactNode;
}) {
  return (
    <header className="section-heading">
      <span className="eyebrow">{number}</span>
      <div className="section-heading-row">
        <h2>{title}</h2>
        {rightSlot}
      </div>
      {description && <p>{description}</p>}
    </header>
  );
}
