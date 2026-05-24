"use client";

import { useState } from "react";
import { Fund } from "./FundsList";

export interface FundFormData {
  name: string;
  icon: string;
  targetAmount: number;
  deadline?: string;
  color: string;
}

interface CreateFundFormProps {
  fund?: Fund;
  onSubmit: (data: FundFormData) => void;
  onCancel: () => void;
}

const iconOptions = [
  { value: "🏖️", label: "Du lịch" },
  { value: "📱", label: "Điện thoại" },
  { value: "💻", label: "Laptop" },
  { value: "🏠", label: "Nhà cửa" },
  { value: "🚗", label: "Xe cộ" },
  { value: "🎓", label: "Học tập" },
  { value: "💍", label: "Cưới hỏi" },
  { value: "🎉", label: "Sự kiện" },
  { value: "🎁", label: "Quà tặng" },
  { value: "🏥", label: "Y tế" },
  { value: "👕", label: "Quần áo" },
  { value: "🍔", label: "Ăn uống" },
];

const colorOptions = [
  "#8B5CF6", // Purple
  "#3B82F6", // Blue
  "#10B981", // Green
  "#F59E0B", // Orange
  "#EF4444", // Red
  "#EC4899", // Pink
  "#14B8A6", // Teal
  "#6366F1", // Indigo
];

export default function CreateFundForm({
  fund,
  onSubmit,
  onCancel,
}: CreateFundFormProps) {
  const [formData, setFormData] = useState({
    name: fund?.name || "",
    icon: fund?.icon || "🎯",
    targetAmount: fund?.targetAmount.toString() || "",
    deadline: fund?.deadline || "",
    color: fund?.color || "#8B5CF6",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name: formData.name,
      icon: formData.icon,
      targetAmount: parseFloat(formData.targetAmount) || 0,
      deadline: formData.deadline || undefined,
      color: formData.color,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Tên quỹ */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Tên quỹ <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          placeholder="Ví dụ: Du lịch Đà Nẵng, Mua iPhone..."
        />
      </div>

      {/* Icon */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Biểu tượng <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-6 gap-2">
          {iconOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setFormData({ ...formData, icon: option.value })}
              className={`flex aspect-square items-center justify-center rounded-lg border-2 text-2xl transition-all hover:scale-105 ${
                formData.icon === option.value
                  ? "border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-900/30"
                  : "border-gray-300 bg-white hover:border-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600"
              }`}
              title={option.label}
            >
              {option.value}
            </button>
          ))}
        </div>
      </div>

      {/* Màu sắc */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Màu sắc <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-3">
          {colorOptions.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setFormData({ ...formData, color })}
              className={`h-10 w-10 rounded-full border-2 transition-all hover:scale-110 ${
                formData.color === color
                  ? "border-gray-900 ring-2 ring-gray-400 dark:border-white dark:ring-gray-500"
                  : "border-gray-300 dark:border-gray-600"
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* Mục tiêu tiền */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Mục tiêu số tiền <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            type="number"
            required
            min="0"
            step="100000"
            value={formData.targetAmount}
            onChange={(e) =>
              setFormData({ ...formData, targetAmount: e.target.value })
            }
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 pr-12 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            placeholder="0"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
            đ
          </span>
        </div>
      </div>

      {/* Hạn hoàn thành */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Hạn hoàn thành (tùy chọn)
        </label>
        <input
          type="date"
          value={formData.deadline}
          onChange={(e) =>
            setFormData({ ...formData, deadline: e.target.value })
          }
          min={new Date().toISOString().split("T")[0]}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
        />
      </div>

      {/* Preview */}
      <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 dark:border-gray-700 dark:from-gray-800 dark:to-gray-800">
        <p className="mb-2 text-xs font-medium text-gray-500 dark:text-gray-400">
          Xem trước:
        </p>
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl shadow-sm"
            style={{ backgroundColor: formData.color + "20" }}
          >
            {formData.icon}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">
              {formData.name || "Tên quỹ"}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Mục tiêu:{" "}
              {new Intl.NumberFormat("vi-VN").format(
                parseFloat(formData.targetAmount) || 0
              )}{" "}
              đ
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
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
          className="flex-1 rounded-lg bg-gradient-to-r from-purple-600 to-purple-500 px-4 py-2.5 font-medium text-white transition-all hover:from-purple-700 hover:to-purple-600"
        >
          {fund ? "Cập nhật quỹ" : "Tạo quỹ"}
        </button>
      </div>
    </form>
  );
}
