import { Metadata } from "next";
import React from "react";
import PiggyBankCard from "./_components/PiggyBankCard";
import ActionButtons from "./_components/ActionButtons";
import TransactionTables from "./_components/TransactionTables";

export const metadata: Metadata = {
  title: "Ví | Đại quản gia",
  description: "Quản lý ví và giao dịch tài chính",
};

export default function Wallet() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Ví</h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Quản lý tài chính và giao dịch
        </p>
      </div>

      {/* Wallet Balance Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Card 1: Tổng số dư */}
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-blue-50 to-blue-100 p-6 dark:border-gray-800 dark:from-blue-900/20 dark:to-blue-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                Tổng số dư
              </p>
              <p className="mt-2 text-3xl font-bold text-blue-900 dark:text-blue-100">
                0 đ
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-200 dark:bg-blue-800/50">
              <svg
                className="h-6 w-6 text-blue-600 dark:text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-blue-700 dark:text-blue-400">
              Số dư khả dụng trong tài khoản
            </span>
          </div>
        </div>

        {/* Card 2: Thu nhập tháng này */}
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-green-50 to-green-100 p-6 dark:border-gray-800 dark:from-green-900/20 dark:to-green-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700 dark:text-green-400">
                Thu nhập tháng này
              </p>
              <p className="mt-2 text-3xl font-bold text-green-900 dark:text-green-100">
                0 đ
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-200 dark:bg-green-800/50">
              <svg
                className="h-6 w-6 text-green-600 dark:text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 11l5-5m0 0l5 5m-5-5v12"
                />
              </svg>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-green-700 dark:text-green-400">
              Tổng thu nhập trong tháng
            </span>
          </div>
        </div>

        {/* Card 3: Heo đất */}
        <PiggyBankCard />
      </div>

      {/* Action Buttons */}
      <ActionButtons />

      {/* Transaction Tables */}
      <TransactionTables />
    </div>
  );
}
