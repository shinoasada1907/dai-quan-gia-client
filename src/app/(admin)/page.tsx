import type { Metadata } from "next";
import Link from "next/link";
import MetricCard, { type MetricTone } from "@/components/common/MetricCard";
import OverviewCharts from "./_components/OverviewCharts";

export const metadata: Metadata = {
  title: "Tổng quan | Đại quản gia",
  description: "Tổng quan tài chính, fitness và phương tiện cá nhân",
};

const summaryCards: {
  label: string;
  value: string;
  description: string;
  href: string;
  tone: MetricTone;
}[] = [
  {
    label: "Tài chính",
    value: "24.500.000 đ",
    description: "Số dư khả dụng trên các ví",
    href: "/wallet",
    tone: "emerald",
  },
  {
    label: "Fitness",
    value: "5 buổi",
    description: "Hoạt động trong tuần này",
    href: "/fitness/body-metrics",
    tone: "blue",
  },
  {
    label: "Phương tiện",
    value: "2 xe",
    description: "Đang được theo dõi",
    href: "/vehicles",
    tone: "violet",
  },
];

const focusItems = [
  {
    title: "Bảo hiểm xe Toyota Vios sắp hết hạn",
    detail: "Còn 37 ngày, nên chuẩn bị gia hạn trong tháng này.",
    href: "/vehicle-documents",
  },
  {
    title: "Ngân sách ăn uống đã dùng 82%",
    detail: "Cần theo dõi thêm để tránh vượt ngân sách cuối tháng.",
    href: "/budget",
  },
  {
    title: "Cập nhật chỉ số cơ thể",
    detail: "Lần đo gần nhất là 24/05/2026.",
    href: "/fitness/body-metrics",
  },
];

const quickLinks = [
  { label: "Ví", href: "/wallet" },
  { label: "Sổ nợ", href: "/debt-ledger" },
  { label: "Cardio", href: "/fitness/cardio" },
  { label: "Giấy tờ xe", href: "/vehicle-documents" },
];

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Tổng quan
        </h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Một nơi để nhìn nhanh tài chính, sức khỏe và phương tiện cá nhân
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {summaryCards.map((card) => (
          <MetricCard key={card.label} {...card} />
        ))}
      </div>

      <OverviewCharts />

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
            <h3 className="text-base font-semibold text-gray-800 dark:text-white">
              Cần chú ý
            </h3>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {focusItems.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="block px-5 py-4 transition hover:bg-gray-50 dark:hover:bg-white/[0.03]"
              >
                <p className="font-medium text-gray-800 dark:text-white">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {item.detail}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Truy cập nhanh
          </h3>
          <div className="mt-4 grid gap-3">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-600 dark:border-gray-800 dark:text-gray-300 dark:hover:border-brand-500/40 dark:hover:bg-brand-500/10 dark:hover:text-brand-300"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
