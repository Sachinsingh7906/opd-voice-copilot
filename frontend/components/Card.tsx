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

function CardIcon({ tag }: { tag?: string }) {
  const key = tag?.toUpperCase() ?? "";

  if (key.includes("QUEUE") || key.includes("DASHBOARD")) {
    return (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm0 5.25h.007v.008H3.75V12zm0 5.25h.007v.008H3.75v-.008z"
        />
      </svg>
    );
  }

  if (key.includes("ACCESS") || key.includes("LOGIN") || key.includes("AUTH")) {
    return (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
        />
      </svg>
    );
  }

  return (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"
      />
    </svg>
  );
}

export default function Card({
  title,
  description,
  image,
  tag,
  action,
}: CardProps) {
  return (
    <article className="flex flex-col h-full rounded-sm border border-border bg-surface hover:border-ink/30 transition-colors">
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3 mb-5">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-base text-muted shrink-0"
            aria-hidden="true"
          >
            <CardIcon tag={tag} />
          </span>
          {tag && (
            <span className="inline-flex items-center rounded-sm border border-border bg-base px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase text-muted shrink-0">
              {tag}
            </span>
          )}
        </div>
        {image && (
          <div className="flex items-center justify-center h-40 overflow-hidden rounded-sm bg-base mb-4">
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        )}
        <h3 className="text-[15px] font-semibold text-ink tracking-tight">
          {title}
        </h3>
        <p className="mt-2 text-xs sm:text-[13px] text-muted leading-relaxed flex-1">
          {description}
        </p>
      </div>
      {action && (
        <Link
          href={action.href}
          className="flex items-center justify-between border-t border-border px-5 py-3.5 text-xs sm:text-[13px] font-medium text-ink hover:bg-base/60 transition-colors"
        >
          <span>{action.label}</span>
          <svg
            className="h-3.5 w-3.5 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.75}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </Link>
      )}
    </article>
  );
}
