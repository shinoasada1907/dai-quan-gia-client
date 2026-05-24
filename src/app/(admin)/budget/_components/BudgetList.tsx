"use client";

import BudgetMenu from "./BudgetMenu";

export interface Budget {
  id: string;
  name: string;
  category: string;
  totalAmount: number;
  spentAmount: number;
  period: string;
  startDate: string;
  endDate: string;
  status: "active" | "exceeded" | "completed";
}

interface BudgetListProps {
  budgets: Budget[];
  onEdit: (budget: Budget) => void;
  onDelete: (budgetId: string) => void;
}

export default function BudgetList({
  budgets,
  onEdit,
  onDelete,
}: BudgetListProps) {

  const getProgressPercentage = (spent: number, total: number) => {
    return Math.min((spent / total) * 100, 100);
  };

  const getProgressColor = (status: Budget["status"]) => {
    switch (status) {
      case "active":
        return "bg-blue-600";
      case "exceeded":
        return "bg-red-600";
      case "completed":
        return "bg-green-600";
      default:
        return "bg-gray-600";
    }
  };

  const getStatusBadge = (status: Budget["status"]) => {
    switch (status) {
      case "active":
        return (
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
            Đang diễn ra
          </span>
        );
      case "exceeded":
        return (
          <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700 dark:bg-red-900/30 dark:text-red-400">
            Vượt ngân sách
          </span>
        );
      case "completed":
        return (
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
            Hoàn thành
          </span>
        );
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN").format(amount);
  };

  if (budgets.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-12 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="mb-4 rounded-full bg-gray-100 p-6 dark:bg-gray-800">
            <svg
              className="h-12 w-12 text-gray-400 dark:text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2zM10 8.5a.5.5 0 11-1 0 .5.5 0 011 0zm5 5a.5.5 0 11-1 0 .5.5 0 011 0z"
              />
            </svg>
          </div>
          <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
            Chưa có ngân sách nào
          </h3>
          <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
            Tạo ngân sách đầu tiên để bắt đầu quản lý chi tiêu của bạn
          </p>
          <button className="rounded-lg bg-blue-600 px-6 py-2.5 font-medium text-white transition-colors hover:bg-blue-700">
            Tạo ngân sách mới
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {budgets.map((budget) => {
        const percentage = getProgressPercentage(
          budget.spentAmount,
          budget.totalAmount
        );

        return (
          <div
            key={budget.id}
            className="rounded-2xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-white/[0.03]"
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-3">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {budget.name}
                  </h3>
                  {getStatusBadge(budget.status)}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <span className="rounded bg-gray-100 px-2 py-1 dark:bg-gray-800">
                    {budget.category}
                  </span>
                  <span>•</span>
                  <span>{budget.period}</span>
                </div>
              </div>
              <BudgetMenu
                onEdit={() => onEdit(budget)}
                onDelete={() => onDelete(budget.id)}
              />
            </div>

            <div className="mb-3">
              <div className="mb-2 flex items-end justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatCurrency(budget.spentAmount)} đ
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    / {formatCurrency(budget.totalAmount)} đ
                  </p>
                </div>
                <p
                  className={`text-sm font-medium ${
                    budget.status === "exceeded"
                      ? "text-red-600 dark:text-red-400"
                      : budget.status === "completed"
                        ? "text-green-600 dark:text-green-400"
                        : "text-blue-600 dark:text-blue-400"
                  }`}
                >
                  {percentage.toFixed(0)}%
                </p>
              </div>

              {/* Progress Bar */}
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <div
                  className={`h-full transition-all ${getProgressColor(budget.status)}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>

            {budget.status === "exceeded" && (
              <div className="mt-4 rounded-lg bg-red-50 p-3 dark:bg-red-900/20">
                <div className="flex items-start gap-2">
                  <svg
                    className="h-5 w-5 flex-shrink-0 text-red-600 dark:text-red-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                  <p className="text-sm text-red-800 dark:text-red-200">
                    Bạn đã vượt ngân sách{" "}
                    <span className="font-semibold">
                      {formatCurrency(budget.spentAmount - budget.totalAmount)}{" "}
                      đ
                    </span>
                  </p>
                </div>
              </div>
            )}

            {budget.status === "active" && percentage >= 80 && (
              <div className="mt-4 rounded-lg bg-orange-50 p-3 dark:bg-orange-900/20">
                <div className="flex items-start gap-2">
                  <svg
                    className="h-5 w-5 flex-shrink-0 text-orange-600 dark:text-orange-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <p className="text-sm text-orange-800 dark:text-orange-200">
                    Cảnh báo: Bạn đã sử dụng {percentage.toFixed(0)}% ngân sách
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
