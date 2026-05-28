import { Metadata } from "next";
import MetricCard from "@/components/common/MetricCard";
import FinanceCharts from "./_components/FinanceCharts";

export const metadata: Metadata = {
  title: "Tổng quan tài chính | Đại quản gia",
  description: "Tổng quan ví, ngân sách, sổ nợ và quỹ",
};

const metrics = [
  { label: "Số dư ví", value: "24.500.000 đ", href: "/wallet" },
  { label: "Ngân sách đã dùng", value: "68%", href: "/budget" },
  { label: "Nợ cần thu/trả", value: "8.000.000 đ", href: "/debt-ledger" },
  { label: "Quỹ đang góp", value: "3 quỹ", href: "/funds" },
];

const cashflow = [
  { month: "Tháng 4", income: "21.000.000 đ", expense: "14.100.000 đ" },
  { month: "Tháng 5", income: "22.400.000 đ", expense: "13.200.000 đ" },
  { month: "Tháng 6", income: "23.800.000 đ", expense: "15.500.000 đ" },
];

export default function FinanceDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Tổng quan tài chính
        </h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Nhìn nhanh dòng tiền, ngân sách, nợ và các quỹ đang theo dõi
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <FinanceCharts />

      <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Dòng tiền gần đây
          </h3>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {cashflow.map((item) => (
            <div
              key={item.month}
              className="grid gap-4 px-5 py-4 md:grid-cols-3"
            >
              <p className="font-medium text-gray-800 dark:text-white">
                {item.month}
              </p>
              <p className="text-sm text-emerald-600 dark:text-emerald-400">
                Thu: {item.income}
              </p>
              <p className="text-sm text-red-500 dark:text-red-400">
                Chi: {item.expense}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
