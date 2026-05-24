"use client";

import { useState } from "react";

type TransactionType = "income" | "expense" | "transfer";

interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category?: string;
  fromWallet?: string;
  toWallet?: string;
}

export default function TransactionTables() {
  const [activeTab, setActiveTab] = useState<TransactionType>("income");

  // Dữ liệu mẫu - sau này sẽ lấy từ API
  const incomeTransactions: Transaction[] = [];
  const expenseTransactions: Transaction[] = [];
  const transferTransactions: Transaction[] = [];

  const tabs = [
    { id: "income" as TransactionType, label: "Thu nhập", color: "green" },
    { id: "expense" as TransactionType, label: "Chi tiêu", color: "red" },
    { id: "transfer" as TransactionType, label: "Luân chuyển", color: "blue" },
  ];

  const renderTable = () => {
    let transactions: Transaction[] = [];
    let emptyMessage = "";

    switch (activeTab) {
      case "income":
        transactions = incomeTransactions;
        emptyMessage = "Chưa có giao dịch thu nhập nào";
        break;
      case "expense":
        transactions = expenseTransactions;
        emptyMessage = "Chưa có giao dịch chi tiêu nào";
        break;
      case "transfer":
        transactions = transferTransactions;
        emptyMessage = "Chưa có giao dịch luân chuyển nào";
        break;
    }

    if (transactions.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-12">
          <svg
            className="h-16 w-16 text-gray-300 dark:text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            {emptyMessage}
          </p>
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">
                Ngày
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">
                Mô tả
              </th>
              {activeTab !== "transfer" && (
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">
                  Danh mục
                </th>
              )}
              {activeTab === "transfer" && (
                <>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">
                    Từ ví
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">
                    Đến ví
                  </th>
                </>
              )}
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400">
                Số tiền
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/50"
              >
                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">
                  {transaction.date}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                  {transaction.description}
                </td>
                {activeTab !== "transfer" && (
                  <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">
                    {transaction.category}
                  </td>
                )}
                {activeTab === "transfer" && (
                  <>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">
                      {transaction.fromWallet}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">
                      {transaction.toWallet}
                    </td>
                  </>
                )}
                <td
                  className={`px-4 py-3 text-right text-sm font-semibold ${
                    activeTab === "income"
                      ? "text-green-600 dark:text-green-400"
                      : activeTab === "expense"
                        ? "text-red-600 dark:text-red-400"
                        : "text-blue-600 dark:text-blue-400"
                  }`}
                >
                  {activeTab === "income" && "+"}
                  {activeTab === "expense" && "-"}
                  {transaction.amount.toLocaleString("vi-VN")} đ
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-800">
        <div className="flex space-x-1 p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? tab.color === "green"
                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                    : tab.color === "red"
                      ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                  : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table Content */}
      <div className="p-6">{renderTable()}</div>
    </div>
  );
}
