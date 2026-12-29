import Link from "next/link";

interface CardProps {
  title: string;
  description: string;
  image?: string;
  tag?: string;
  action?: {
    label: string;
    href: string;
  };
}

export default function Card({
  title,
  description,
  image,
  tag,
  action,
}: CardProps) {
  return (
    <article className="flex flex-col rounded-xl border border-border bg-surface shadow-sm hover:shadow-md transition-shadow">
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start gap-2 mb-3">
          {tag && (
            <span className="inline-flex items-center rounded-full border border-border bg-accent/5 px-2 py-0.5 text-[10px] font-semibold text-accent uppercase tracking-wider shrink-0">
              {tag}
            </span>
          )}
        </div>
        {image && (
          <div className="flex items-center justify-center h-40 overflow-hidden rounded-lg bg-base mb-4">
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        )}
        <h3 className="text-base font-semibold text-ink">{title}</h3>
        <p className="mt-2 text-sm text-muted leading-relaxed flex-1">
          {description}
        </p>
        {action && (
          <Link
            href={action.href}
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
          >
            {action.label} &rarr;
          </Link>
        )}
      </div>
    </article>
  );
}
