import { Metadata } from "next";
import Link from "next/link";
import FitnessDashboardCharts from "./_components/FitnessDashboardCharts";

export const metadata: Metadata = {
  title: "Tổng quan fitness | Đại quản gia",
  description: "Tổng quan chỉ số cơ thể và hoạt động luyện tập",
};

const metrics = [
  { label: "Cân nặng", value: "68.5 kg", href: "/fitness/body-metrics" },
  { label: "BMI", value: "22.4", href: "/fitness/body-metrics" },
  { label: "Buổi tập tuần này", value: "5", href: "/fitness/cardio" },
  { label: "Tổng vận động", value: "245 phút", href: "/fitness/walking-running" },
];

const activities = [
  { name: "Cardio", value: "3 buổi", href: "/fitness/cardio" },
  { name: "Kháng lực", value: "2 buổi", href: "/fitness/strength" },
  { name: "Đi bộ / Chạy bộ", value: "18 km", href: "/fitness/walking-running" },
  { name: "Đạp xe", value: "42 km", href: "/fitness/cycling" },
];

export default function FitnessDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Tổng quan fitness
        </h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Theo dõi chỉ số cơ thể, thói quen vận động và khối lượng luyện tập
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Link
            key={metric.label}
            href={metric.href}
            className="rounded-lg border border-gray-200 bg-white p-5 transition hover:border-brand-200 hover:shadow-sm dark:border-gray-800 dark:bg-white/[0.03] dark:hover:border-brand-500/40"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {metric.label}
            </p>
            <p className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
              {metric.value}
            </p>
          </Link>
        ))}
      </div>

      <FitnessDashboardCharts />

      <div className="grid gap-4 md:grid-cols-2">
        {activities.map((activity) => (
          <Link
            key={activity.name}
            href={activity.href}
            className="rounded-lg border border-gray-200 bg-white p-5 transition hover:border-brand-200 hover:bg-brand-50 dark:border-gray-800 dark:bg-white/[0.03] dark:hover:border-brand-500/40 dark:hover:bg-brand-500/10"
          >
            <p className="font-medium text-gray-800 dark:text-white">
              {activity.name}
            </p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              {activity.value}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
