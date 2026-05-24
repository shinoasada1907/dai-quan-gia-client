"use client";

import { useState } from "react";
import { Contact } from "./ContactList";

export interface DebtFormData {
  type: "lend" | "borrow";
  personName: string;
  amount: number;
  date: string;
  dueDate?: string;
  note?: string;
}

interface CreateDebtFormProps {
  contacts: Contact[];
  onSubmit: (data: DebtFormData) => void;
  onCancel: () => void;
}

export default function CreateDebtForm({
  contacts,
  onSubmit,
  onCancel,
}: CreateDebtFormProps) {
  const [formData, setFormData] = useState({
    type: "lend" as "lend" | "borrow",
    personName: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    dueDate: "",
    note: "",
    useCustomName: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      type: formData.type,
      personName: formData.personName,
      amount: parseFloat(formData.amount) || 0,
      date: formData.date,
      dueDate: formData.dueDate || undefined,
      note: formData.note || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Loại giao dịch */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Loại giao dịch <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setFormData({ ...formData, type: "lend" })}
            className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-3 font-medium transition-all ${
              formData.type === "lend"
                ? "border-green-500 bg-green-100 text-green-700 dark:border-green-500 dark:bg-green-900/30 dark:text-green-400"
                : "border-gray-300 bg-white hover:border-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600"
            }`}
          >
            <svg
              className="h-5 w-5"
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
            Cho vay
          </button>
          <button
            type="button"
            onClick={() => setFormData({ ...formData, type: "borrow" })}
            className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-3 font-medium transition-all ${
              formData.type === "borrow"
                ? "border-red-500 bg-red-100 text-red-700 dark:border-red-500 dark:bg-red-900/30 dark:text-red-400"
                : "border-gray-300 bg-white hover:border-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600"
            }`}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 13l-5 5m0 0l-5-5m5 5V6"
              />
            </svg>
            Mượn
          </button>
        </div>
      </div>

      {/* Chọn người */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          {formData.type === "lend" ? "Người vay" : "Người cho vay"}{" "}
          <span className="text-red-500">*</span>
        </label>
        {!formData.useCustomName ? (
          <div className="space-y-2">
            <select
              required
              value={formData.personName}
              onChange={(e) =>
                setFormData({ ...formData, personName: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            >
              <option value="">Chọn từ danh bạ</option>
              {contacts.map((contact) => (
                <option key={contact.id} value={contact.name}>
                  {contact.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() =>
                setFormData({ ...formData, useCustomName: true, personName: "" })
              }
              className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              + Nhập tên mới
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <input
              type="text"
              required
              value={formData.personName}
              onChange={(e) =>
                setFormData({ ...formData, personName: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              placeholder="Nhập tên người"
            />
            <button
              type="button"
              onClick={() =>
                setFormData({ ...formData, useCustomName: false, personName: "" })
              }
              className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              ← Chọn từ danh bạ
            </button>
          </div>
        )}
      </div>

      {/* Số tiền */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Số tiền <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            type="number"
            required
            min="0"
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
      </div>

      {/* Ngày và hạn trả */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Ngày giao dịch <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Hạn trả
          </label>
          <input
            type="date"
            value={formData.dueDate}
            onChange={(e) =>
              setFormData({ ...formData, dueDate: e.target.value })
            }
            min={formData.date}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          />
        </div>
      </div>

      {/* Ghi chú */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Ghi chú
        </label>
        <textarea
          value={formData.note}
          onChange={(e) => setFormData({ ...formData, note: e.target.value })}
          rows={3}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          placeholder="Mục đích, thỏa thuận..."
        />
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
          className={`flex-1 rounded-lg px-4 py-2.5 font-medium text-white transition-colors ${
            formData.type === "lend"
              ? "bg-green-600 hover:bg-green-700"
              : "bg-red-600 hover:bg-red-700"
          }`}
        >
          Tạo giao dịch
        </button>
      </div>
    </form>
  );
}
