"use client";

import { useState } from "react";

interface PiggyBankFormProps {
  type: "deposit" | "withdraw";
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export default function PiggyBankForm({
  type,
  onSubmit,
  onCancel,
}: PiggyBankFormProps) {
  const [formData, setFormData] = useState({
    amount: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      amount: parseFloat(formData.amount),
      type,
    });
  };

  const isDeposit = type === "deposit";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Số tiền <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            type="number"
            required
            min="0"
            step="1000"
            value={formData.amount}
            onChange={(e) =>
              setFormData({ ...formData, amount: e.target.value })
            }
            className={`w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 pr-12 text-gray-900 focus:outline-none focus:ring-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white ${
              isDeposit
                ? "focus:border-pink-500 focus:ring-pink-500/20"
                : "focus:border-orange-500 focus:ring-orange-500/20"
            }`}
            placeholder="0"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
            đ
          </span>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Ghi chú
        </label>
        <input
          type="text"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          className={`w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white ${
            isDeposit
              ? "focus:border-pink-500 focus:ring-pink-500/20"
              : "focus:border-orange-500 focus:ring-orange-500/20"
          }`}
          placeholder={
            isDeposit ? "Ví dụ: Tiết kiệm tháng 1" : "Ví dụ: Mua điện thoại"
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Ngày
        </label>
        <input
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          className={`w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white ${
            isDeposit
              ? "focus:border-pink-500 focus:ring-pink-500/20"
              : "focus:border-orange-500 focus:ring-orange-500/20"
          }`}
        />
      </div>

      {!isDeposit && (
        <div className="rounded-lg bg-orange-50 p-4 dark:bg-orange-900/20">
          <div className="flex gap-3">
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
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <div className="text-sm text-orange-800 dark:text-orange-200">
              <p className="font-medium">Lưu ý:</p>
              <p className="mt-1">
                Việc đập heo đất sẽ lấy tiền từ tài khoản tiết kiệm. Hãy chắc
                chắn bạn thực sự cần sử dụng khoản tiền này.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
        >
          Hủy
        </button>
        <button
          type="submit"
          className={`flex-1 rounded-lg px-4 py-2.5 font-medium text-white transition-colors ${
            isDeposit
              ? "bg-pink-600 hover:bg-pink-700"
              : "bg-orange-600 hover:bg-orange-700"
          }`}
        >
          {isDeposit ? "Bỏ heo đất" : "Đập heo đất"}
        </button>
      </div>
    </form>
  );
}
