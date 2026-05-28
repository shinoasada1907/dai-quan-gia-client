import Link from "next/link";

export type MetricTone = "default" | "emerald" | "blue" | "violet";

export type MetricCardProps = {
  label: string;
  value: string;
  href?: string;
  description?: string;
  tone?: MetricTone;
};

const toneClasses: Record<Exclude<MetricTone, "default">, string> = {
  emerald:
    "text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-500/10",
  blue: "text-blue-700 bg-blue-50 dark:text-blue-300 dark:bg-blue-500/10",
  violet:
    "text-violet-700 bg-violet-50 dark:text-violet-300 dark:bg-violet-500/10",
};

const cardClass =
  "rounded-lg border border-gray-200 bg-white p-5 transition hover:border-brand-200 hover:shadow-sm dark:border-gray-800 dark:bg-white/[0.03] dark:hover:border-brand-500/40";

export default function MetricCard({
  label,
  value,
  href,
  description,
  tone = "default",
}: MetricCardProps) {
  const hasChip = tone !== "default";

  const content = (
    <>
      {hasChip ? (
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${toneClasses[tone]}`}
        >
          {label}
        </span>
      ) : (
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      )}
      <p
        className={`${
          hasChip ? "mt-4" : "mt-2"
        } text-2xl font-semibold text-gray-800 dark:text-white`}
      >
        {value}
      </p>
      {description && (
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          {description}
        </p>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cardClass}>
        {content}
      </Link>
    );
  }

  return <div className={cardClass}>{content}</div>;
}
