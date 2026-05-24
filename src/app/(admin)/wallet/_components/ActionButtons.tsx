"use client";

import { useState } from "react";
import TransactionModal from "./TransactionModal";
import IncomeForm from "./forms/IncomeForm";
import ExpenseForm from "./forms/ExpenseForm";
import TransferForm from "./forms/TransferForm";
import PiggyBankForm from "./forms/PiggyBankForm";

type ModalType =
  | "income"
  | "expense"
  | "transfer"
  | "deposit-piggy"
  | "withdraw-piggy"
  | null;

export default function ActionButtons() {
  const [openModal, setOpenModal] = useState<ModalType>(null);
  const handleSubmit = (data: any) => {
    console.log("Form submitted:", openModal, data);
    // TODO: Call API to save transaction
    setOpenModal(null);
  };

  const actions = [
    {
      id: "add-income",
      label: "Thêm thu nhập",
      icon: (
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
            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
          />
        </svg>
      ),
      color: "green",
      onClick: () => setOpenModal("income"),
    },
    {
      id: "add-expense",
      label: "Thêm chi tiêu",
      icon: (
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
            d="M20 12H4"
          />
        </svg>
      ),
      color: "red",
      onClick: () => setOpenModal("expense"),
    },
    {
      id: "transfer",
      label: "Chuyển tiền",
      icon: (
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
            d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
          />
        </svg>
      ),
      color: "blue",
      onClick: () => setOpenModal("transfer"),
    },
    {
      id: "deposit-piggy",
      label: "Bỏ heo đất",
      icon: (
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
            d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      color: "pink",
      onClick: () => setOpenModal("deposit-piggy"),
    },
    {
      id: "withdraw-piggy",
      label: "Đập heo đất",
      icon: (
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
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      color: "orange",
      onClick: () => setOpenModal("withdraw-piggy"),
    },
  ];

  const getButtonClasses = (color: string) => {
    const baseClasses =
      "flex items-center gap-2 rounded-xl px-4 py-3 font-medium transition-all hover:shadow-md";

    const colorMap: Record<string, string> = {
      green:
        "bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400 dark:hover:bg-green-900/50",
      red: "bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50",
      blue: "bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50",
      pink: "bg-pink-100 text-pink-700 hover:bg-pink-200 dark:bg-pink-900/30 dark:text-pink-400 dark:hover:bg-pink-900/50",
      orange:
        "bg-orange-100 text-orange-700 hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:hover:bg-orange-900/50",
    };

    return `${baseClasses} ${colorMap[color]}`;
  };

  return (
    <>
      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white">
          Thao tác nhanh
        </h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {actions.map((action) => (
            <button
              key={action.id}
              onClick={action.onClick}
              className={getButtonClasses(action.color)}
            >
              {action.icon}
              <span className="text-sm">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Modals */}
      <TransactionModal
        isOpen={openModal === "income"}
        onClose={() => setOpenModal(null)}
        title="Thêm thu nhập"
      >
        <IncomeForm
          onSubmit={handleSubmit}
          onCancel={() => setOpenModal(null)}
        />
      </TransactionModal>

      <TransactionModal
        isOpen={openModal === "expense"}
        onClose={() => setOpenModal(null)}
        title="Thêm chi tiêu"
      >
        <ExpenseForm
          onSubmit={handleSubmit}
          onCancel={() => setOpenModal(null)}
        />
      </TransactionModal>

      <TransactionModal
        isOpen={openModal === "transfer"}
        onClose={() => setOpenModal(null)}
        title="Chuyển tiền"
      >
        <TransferForm
          onSubmit={handleSubmit}
          onCancel={() => setOpenModal(null)}
        />
      </TransactionModal>

      <TransactionModal
        isOpen={openModal === "deposit-piggy"}
        onClose={() => setOpenModal(null)}
        title="Bỏ heo đất"
      >
        <PiggyBankForm
          type="deposit"
          onSubmit={handleSubmit}
          onCancel={() => setOpenModal(null)}
        />
      </TransactionModal>

      <TransactionModal
        isOpen={openModal === "withdraw-piggy"}
        onClose={() => setOpenModal(null)}
        title="Đập heo đất"
      >
        <PiggyBankForm
          type="withdraw"
          onSubmit={handleSubmit}
          onCancel={() => setOpenModal(null)}
        />
      </TransactionModal>
    </>
  );
}
