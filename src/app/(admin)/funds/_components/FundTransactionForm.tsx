"use client";

import { useState } from "react";
import { Fund } from "./FundsList";

export interface FundTransactionData {
  amount: number;
  note?: string;
}

interface FundTransactionFormProps {
  fund: Fund;
  type: "deposit" | "withdraw";
  onSubmit: (data: FundTransactionData) => void;
  onCancel: () => void;
}

export default function FundTransactionForm({
  fund,
  type,
  onSubmit,
  onCancel,
}: FundTransactionFormProps) {
  const [formData, setFormData] = useState({
    amount: "",
    note: "",
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN").format(amount);
  };

  const maxAmount =
    type === "withdraw" ? fund.currentAmount : fund.targetAmount - fund.currentAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(formData.amount) || 0;

    if (type === "withdraw" && amount > fund.currentAmount) {
      alert("Số tiền rút không được lớn hơn số dư hiện tại!");
      return;
    }

    if (type === "deposit" && fund.currentAmount + amount > fund.targetAmount) {
      if (
        !confirm(
          "Số tiền nạp sẽ vượt quá mục tiêu. Bạn có muốn tiếp tục và hoàn thành quỹ?"
        )
      ) {
        return;
      }
    }

    onSubmit({
      amount,
      note: formData.note || undefined,
    });
  };

  const isDeposit = type === "deposit";
  const newAmount = fund.currentAmount + (isDeposit ? 1 : -1) * (parseFloat(formData.amount) || 0);
  const newProgress = Math.min((newAmount / fund.targetAmount) * 100, 100);

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Fund info */}
      <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 dark:border-gray-700 dark:from-gray-800 dark:to-gray-800">
        <div className="mb-3 flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl shadow-sm"
            style={{ backgroundColor: fund.color + "20" }}
          >
            {fund.icon}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">
              {fund.name}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {formatCurrency(fund.currentAmount)} / {formatCurrency(fund.targetAmount)} đ
            </p>
          </div>
        </div>

        {/* Current progress */}
        <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${(fund.currentAmount / fund.targetAmount) * 100}%`,
              backgroundColor: fund.color,
            }}
          />
        </div>
      </div>

      {/* Amount */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Số tiền {isDeposit ? "nạp" : "rút"}{" "}
          <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            type="number"
            required
            min="0"
            max={maxAmount}
            step="10000"
            value={formData.amount}
            onChange={(e) =>
              setFormData({ ...formData, amount: e.target.value })
            }
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 pr-12 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            placeholder="0"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
            đ
          </span>
        </div>
        {type === "withdraw" && (
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Số dư khả dụng: {formatCurrency(fund.currentAmount)} đ
          </p>
        )}
        {type === "deposit" && maxAmount > 0 && (
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Còn thiếu để đạt mục tiêu: {formatCurrency(maxAmount)} đ
          </p>
        )}
      </div>

      {/* Quick amounts */}
      {type === "deposit" && maxAmount > 0 && (
        <div>
          <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Số tiền nhanh:
          </p>
          <div className="grid grid-cols-4 gap-2">
            {[
              Math.min(100000, maxAmount),
              Math.min(500000, maxAmount),
              Math.min(1000000, maxAmount),
              maxAmount,
            ].map((amount, index) => (
              <button
                key={index}
                type="button"
                onClick={() =>
                  setFormData({ ...formData, amount: amount.toString() })
                }
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                {index === 3
                  ? "Tất cả"
                  : formatCurrency(amount).replace(/\s/g, "")}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Note */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Ghi chú
        </label>
        <textarea
          value={formData.note}
          onChange={(e) => setFormData({ ...formData, note: e.target.value })}
          rows={2}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          placeholder="Ghi chú về giao dịch..."
        />
      </div>

      {/* Preview after transaction */}
      {formData.amount && parseFloat(formData.amount) > 0 && (
        <div className={`rounded-xl border p-4 ${
          isDeposit
            ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20"
            : "border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-900/20"
        }`}>
          <p className={`mb-2 text-xs font-medium ${
            isDeposit
              ? "text-green-700 dark:text-green-400"
              : "text-orange-700 dark:text-orange-400"
          }`}>
            Sau giao dịch:
          </p>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-lg font-bold ${
                isDeposit
                  ? "text-green-900 dark:text-green-100"
                  : "text-orange-900 dark:text-orange-100"
              }`}>
                {formatCurrency(newAmount)} đ
              </p>
              <p className={`text-sm ${
                isDeposit
                  ? "text-green-700 dark:text-green-400"
                  : "text-orange-700 dark:text-orange-400"
              }`}>
                {newProgress.toFixed(0)}% mục tiêu
              </p>
            </div>
            {newProgress >= 100 && (
              <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-400">
                🎉 Hoàn thành!
              </span>
            )}
          </div>

          {/* New progress bar */}
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white dark:bg-gray-700">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${newProgress}%`,
                backgroundColor: fund.color,
              }}
            />
          </div>
        </div>
      )}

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
          className={`flex-1 rounded-lg px-4 py-2.5 font-medium text-white transition-colors ${
            isDeposit
              ? "bg-green-600 hover:bg-green-700"
              : "bg-orange-600 hover:bg-orange-700"
          }`}
        >
          {isDeposit ? "Nạp tiền" : "Rút tiền"}
        </button>
      </div>
    </form>
  );
}
