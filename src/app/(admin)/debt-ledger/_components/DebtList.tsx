"use client";

import { useState } from "react";

export interface Debt {
  id: string;
  type: "lend" | "borrow";
  personName: string;
  amount: number;
  paidAmount: number;
  date: string;
  dueDate?: string;
  status: "unpaid" | "partial" | "paid";
  note?: string;
}

interface DebtListProps {
  debts: Debt[];
  onEdit: (debt: Debt) => void;
  onDelete: (debtId: string) => void;
  onMarkPaid: (debtId: string, amount: number) => void;
}

export default function DebtList({
  debts,
  onEdit,
  onDelete,
  onMarkPaid,
}: DebtListProps) {
  const [activeTab, setActiveTab] = useState<"lend" | "borrow">("lend");

  const lendDebts = debts.filter((d) => d.type === "lend");
  const borrowDebts = debts.filter((d) => d.type === "borrow");

  const displayDebts = activeTab === "lend" ? lendDebts : borrowDebts;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN").format(amount);
  };

  const getStatusBadge = (status: Debt["status"]) => {
    switch (status) {
      case "unpaid":
        return (
          <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700 dark:bg-red-900/30 dark:text-red-400">
            Chưa trả
          </span>
        );
      case "partial":
        return (
          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
            Trả một phần
          </span>
        );
      case "paid":
        return (
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
            Đã trả hết
          </span>
        );
    }
  };

  const isOverdue = (dueDate?: string) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  if (displayDebts.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-800">
          <div className="flex">
            <button
              onClick={() => setActiveTab("lend")}
              className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === "lend"
                  ? "border-b-2 border-green-600 text-green-700 dark:border-green-500 dark:text-green-400"
                  : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
              }`}
            >
              Cho vay
            </button>
            <button
              onClick={() => setActiveTab("borrow")}
              className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === "borrow"
                  ? "border-b-2 border-red-600 text-red-700 dark:border-red-500 dark:text-red-400"
                  : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
              }`}
            >
              Mượn
            </button>
          </div>
        </div>

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center p-12 text-center">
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
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
            {activeTab === "lend"
              ? "Chưa có khoản cho vay nào"
              : "Chưa có khoản mượn nào"}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {activeTab === "lend"
              ? "Tạo khoản cho vay đầu tiên để theo dõi"
              : "Tạo khoản mượn đầu tiên để theo dõi"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-800">
        <div className="flex">
          <button
            onClick={() => setActiveTab("lend")}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === "lend"
                ? "border-b-2 border-green-600 text-green-700 dark:border-green-500 dark:text-green-400"
                : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
            }`}
          >
            Cho vay ({lendDebts.length})
          </button>
          <button
            onClick={() => setActiveTab("borrow")}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === "borrow"
                ? "border-b-2 border-red-600 text-red-700 dark:border-red-500 dark:text-red-400"
                  : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
            }`}
          >
            Mượn ({borrowDebts.length})
          </button>
        </div>
      </div>

      {/* Debt Cards */}
      <div className="space-y-4 p-6">
        {displayDebts.map((debt) => {
          const remaining = debt.amount - debt.paidAmount;
          const percentage = (debt.paidAmount / debt.amount) * 100;
          const overdue = isOverdue(debt.dueDate);

          return (
            <div
              key={debt.id}
              className="rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800/50"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-3">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {debt.personName}
                    </h3>
                    {getStatusBadge(debt.status)}
                    {overdue && debt.status !== "paid" && (
                      <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700 dark:bg-red-900/30 dark:text-red-400">
                        Quá hạn
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                    <span>Ngày: {new Date(debt.date).toLocaleDateString("vi-VN")}</span>
                    {debt.dueDate && (
                      <>
                        <span>•</span>
                        <span>
                          Hạn: {new Date(debt.dueDate).toLocaleDateString("vi-VN")}
                        </span>
                      </>
                    )}
                  </div>
                  {debt.note && (
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                      {debt.note}
                    </p>
                  )}
                </div>
              </div>

              <div className="mb-3">
                <div className="mb-2 flex items-end justify-between">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Còn lại
                    </p>
                    <p
                      className={`text-2xl font-bold ${
                        activeTab === "lend"
                          ? "text-green-600 dark:text-green-400"
                          : "text-red-600 dark:text-red-400"
                      }`}
                    >
                      {formatCurrency(remaining)} đ
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      / {formatCurrency(debt.amount)} đ
                    </p>
                  </div>
                  {debt.status !== "paid" && (
                    <button
                      onClick={() => onMarkPaid(debt.id, remaining)}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                    >
                      Đánh dấu đã trả
                    </button>
                  )}
                </div>

                {/* Progress Bar */}
                {debt.status !== "unpaid" && (
                  <div className="mt-2">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                      <div
                        className={`h-full transition-all ${
                          activeTab === "lend" ? "bg-green-600" : "bg-red-600"
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      Đã trả: {formatCurrency(debt.paidAmount)} đ ({percentage.toFixed(0)}%)
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
