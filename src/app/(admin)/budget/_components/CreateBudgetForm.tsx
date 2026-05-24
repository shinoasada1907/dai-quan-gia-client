"use client";

import { useState } from "react";

export interface BudgetFormData {
  name: string;
  category: string;
  totalAmount: number;
  startDate: string;
  endDate: string;
}

interface CreateBudgetFormProps {
  onSubmit: (data: BudgetFormData) => void;
  onCancel: () => void;
}

export default function CreateBudgetForm({
  onSubmit,
  onCancel,
}: CreateBudgetFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    totalAmount: "",
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date(new Date().setMonth(new Date().getMonth() + 1))
      .toISOString()
      .split("T")[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      totalAmount: parseFloat(formData.totalAmount) || 0,
    });
  };

  const categories = [
    { id: "food", name: "Ăn uống", icon: "🍔" },
    { id: "shopping", name: "Mua sắm", icon: "🛍️" },
    { id: "transport", name: "Di chuyển", icon: "🚗" },
    { id: "bills", name: "Hóa đơn", icon: "📄" },
    { id: "entertainment", name: "Giải trí", icon: "🎮" },
    { id: "health", name: "Sức khỏe", icon: "⚕️" },
    { id: "education", name: "Giáo dục", icon: "📚" },
    { id: "other", name: "Khác", icon: "📦" },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Tên ngân sách <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          placeholder="Ví dụ: Chi tiêu ăn uống tháng 1"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Danh mục <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() =>
                setFormData({ ...formData, category: cat.name })
              }
              className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-left transition-all ${
                formData.category === cat.name
                  ? "border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-900/30 dark:text-blue-400"
                  : "border-gray-300 bg-white hover:border-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600"
              }`}
            >
              <span className="text-xl">{cat.icon}</span>
              <span className="text-sm font-medium">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Số tiền ngân sách <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            type="number"
            required
            min="0"
            step="100000"
            value={formData.totalAmount}
            onChange={(e) =>
              setFormData({
                ...formData,
                totalAmount: e.target.value,
              })
            }
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 pr-12 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            placeholder="0"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
            đ
          </span>
        </div>
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          Số tiền tối đa bạn muốn chi tiêu cho mục này
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Ngày bắt đầu <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            required
            value={formData.startDate}
            onChange={(e) =>
              setFormData({ ...formData, startDate: e.target.value })
            }
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Ngày kết thúc <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            required
            value={formData.endDate}
            onChange={(e) =>
              setFormData({ ...formData, endDate: e.target.value })
            }
            min={formData.startDate}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          />
        </div>
      </div>

      <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
        <div className="flex gap-3">
          <svg
            className="h-5 w-5 flex-shrink-0 text-blue-600 dark:text-blue-400"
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
          <div className="text-sm text-blue-800 dark:text-blue-200">
            <p className="font-medium">Mẹo:</p>
            <p className="mt-1">
              Hệ thống sẽ tự động theo dõi chi tiêu của bạn và cảnh báo khi gần
              vượt ngân sách.
            </p>
          </div>
        </div>
      </div>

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
          className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition-colors hover:bg-blue-700"
        >
          Tạo ngân sách
        </button>
      </div>
    </form>
  );
}
