import Link from "next/link";

interface CardProps {
  title: string;
  description: string;
  image?: string;
  badge?: string;
  action?: {
    label: string;
    href: string;
  };
}

export default function Card({
  title,
  description,
  image,
  badge,
  action,
}: CardProps) {
  return (
    <article className="flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow dark:border-gray-800 dark:bg-gray-900">
      {badge && (
        <span className="mx-4 -mt-3 inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
          {badge}
        </span>
      )}
      {image && (
        <div className="flex items-center justify-center h-48 overflow-hidden rounded-t-xl bg-gray-100 dark:bg-gray-800">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          {description}
        </p>
        {action && (
          <Link
            href={action.href}
            className="mt-auto inline-flex items-center gap-1.5 rounded-lg border border-indigo-600 px-3 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-600 hover:text-white transition-colors dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-400 dark:hover:text-white"
          >
            {action.label} &rarr;
          </Link>
        )}
      </div>
    </article>
  );
}
