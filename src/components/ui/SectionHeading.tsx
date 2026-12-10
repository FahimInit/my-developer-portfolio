interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  description?: string;
}

export function SectionHeading({ title, eyebrow, description }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent-primary">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-ink-muted">{description}</p>
      )}
    </div>
  );
}
