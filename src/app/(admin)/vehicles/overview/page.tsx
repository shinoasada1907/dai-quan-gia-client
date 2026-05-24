import { Metadata } from "next";
import Link from "next/link";
import VehicleOverviewCharts from "./_components/VehicleOverviewCharts";

export const metadata: Metadata = {
  title: "Tổng quan phương tiện | Đại quản gia",
  description: "Tổng quan phương tiện, giấy tờ và lịch bảo dưỡng",
};

const metrics = [
  { label: "Phương tiện", value: "2", href: "/vehicles" },
  { label: "Giấy tờ sắp hết hạn", value: "1", href: "/vehicle-documents" },
  { label: "Lịch bảo dưỡng", value: "2", href: "/vehicles" },
];

const reminders = [
  {
    title: "Bảo hiểm TNDS Toyota Vios",
    detail: "Hết hạn ngày 30/06/2026",
    href: "/vehicle-documents",
  },
  {
    title: "Bảo dưỡng Honda Air Blade",
    detail: "Dự kiến ngày 15/06/2026",
    href: "/vehicles",
  },
  {
    title: "Đăng kiểm Toyota Vios",
    detail: "Còn hạn đến 15/12/2026",
    href: "/vehicle-documents",
  },
];

export default function VehiclesOverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Tổng quan phương tiện
        </h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Theo dõi xe cá nhân, giấy tờ, bảo hiểm và lịch bảo dưỡng
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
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

      <VehicleOverviewCharts />

      <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Việc cần theo dõi
          </h3>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {reminders.map((reminder) => (
            <Link
              key={reminder.title}
              href={reminder.href}
              className="block px-5 py-4 transition hover:bg-gray-50 dark:hover:bg-white/[0.03]"
            >
              <p className="font-medium text-gray-800 dark:text-white">
                {reminder.title}
              </p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {reminder.detail}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
