"use client";

import { useState } from "react";
import FundsList, { Fund } from "./FundsList";
import SectionModal from "@/components/common/SectionModal";
import CreateFundForm, { FundFormData } from "./CreateFundForm";
import FundTransactionForm, {
  FundTransactionData,
} from "./FundTransactionForm";
import ConfirmDialog from "@/components/common/ConfirmDialog";

export default function FundsContainer() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [transactionType, setTransactionType] = useState<
    "deposit" | "withdraw"
  >("deposit");
  const [editingFund, setEditingFund] = useState<Fund | null>(null);
  const [selectedFund, setSelectedFund] = useState<Fund | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    fundId: string | null;
  }>({ isOpen: false, fundId: null });

  const [funds, setFunds] = useState<Fund[]>([
    {
      id: "1",
      name: "Du lịch Đà Nẵng",
      icon: "🏖️",
      targetAmount: 15000000,
      currentAmount: 10000000,
      deadline: "2026-06-15",
      color: "#3B82F6",
      status: "active",
      createdDate: "2026-01-15",
    },
    {
      id: "2",
      name: "Mua iPhone",
      icon: "📱",
      targetAmount: 25000000,
      currentAmount: 5000000,
      deadline: "2026-09-01",
      color: "#8B5CF6",
      status: "active",
      createdDate: "2026-01-20",
    },
    {
      id: "3",
      name: "Nâng cấp Laptop",
      icon: "💻",
      targetAmount: 30000000,
      currentAmount: 30000000,
      deadline: "2026-03-01",
      color: "#10B981",
      status: "completed",
      createdDate: "2025-12-01",
    },
  ]);

  const handleCreateFund = (data: FundFormData) => {
    if (editingFund) {
      // Update existing fund
      setFunds(
        funds.map((f) =>
          f.id === editingFund.id
            ? {
                ...f,
                ...data,
              }
            : f
        )
      );
      setEditingFund(null);
    } else {
      // Create new fund
      const newFund: Fund = {
        id: Date.now().toString(),
        ...data,
        currentAmount: 0,
        status: "active",
        createdDate: new Date().toISOString().split("T")[0],
      };
      setFunds([newFund, ...funds]);
    }
    setIsCreateModalOpen(false);
  };

  const handleEditFund = (fund: Fund) => {
    setEditingFund(fund);
    setIsCreateModalOpen(true);
  };

  const handleDeleteFund = (fundId: string) => {
    setDeleteConfirm({ isOpen: true, fundId });
  };

  const confirmDelete = () => {
    if (deleteConfirm.fundId) {
      setFunds(funds.filter((f) => f.id !== deleteConfirm.fundId));
    }
  };

  const handleDeposit = (fund: Fund) => {
    setSelectedFund(fund);
    setTransactionType("deposit");
    setIsTransactionModalOpen(true);
  };

  const handleWithdraw = (fund: Fund) => {
    setSelectedFund(fund);
    setTransactionType("withdraw");
    setIsTransactionModalOpen(true);
  };

  const handleTransaction = (data: FundTransactionData) => {
    if (!selectedFund) return;

    const updatedAmount =
      transactionType === "deposit"
        ? selectedFund.currentAmount + data.amount
        : selectedFund.currentAmount - data.amount;

    const isCompleted = updatedAmount >= selectedFund.targetAmount;

    setFunds(
      funds.map((f) =>
        f.id === selectedFund.id
          ? {
              ...f,
              currentAmount: updatedAmount,
              status: isCompleted ? "completed" : "active",
            }
          : f
      )
    );

    setIsTransactionModalOpen(false);
    setSelectedFund(null);
  };

  const getTotalSaved = () => {
    return funds.reduce((sum, f) => sum + f.currentAmount, 0);
  };

  const getTotalTarget = () => {
    return funds
      .filter((f) => f.status === "active")
      .reduce((sum, f) => sum + f.targetAmount, 0);
  };

  const getActiveFunds = () => {
    return funds.filter((f) => f.status === "active").length;
  };

  const getCompletedFunds = () => {
    return funds.filter((f) => f.status === "completed").length;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN").format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Quỹ tiết kiệm
          </h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Quản lý tiết kiệm ngắn hạn cho các mục tiêu cụ thể
          </p>
        </div>
        <button
          onClick={() => {
            setEditingFund(null);
            setIsCreateModalOpen(true);
          }}
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-purple-500 px-4 py-2.5 font-medium text-white transition-all hover:from-purple-700 hover:to-purple-600"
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
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
          Tạo quỹ mới
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Tổng tiết kiệm */}
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-purple-50 to-purple-100 p-6 dark:border-gray-800 dark:from-purple-900/20 dark:to-purple-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-700 dark:text-purple-400">
                Tổng tiết kiệm
              </p>
              <p className="mt-2 text-3xl font-bold text-purple-900 dark:text-purple-100">
                {formatCurrency(getTotalSaved())} đ
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-200 dark:bg-purple-800/50">
              <svg
                className="h-6 w-6 text-purple-600 dark:text-purple-400"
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
            </div>
          </div>
          <div className="mt-4 text-sm text-purple-700 dark:text-purple-400">
            Tổng số tiền đã tiết kiệm
          </div>
        </div>

        {/* Mục tiêu còn lại */}
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-blue-50 to-blue-100 p-6 dark:border-gray-800 dark:from-blue-900/20 dark:to-blue-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                Tổng mục tiêu
              </p>
              <p className="mt-2 text-3xl font-bold text-blue-900 dark:text-blue-100">
                {formatCurrency(getTotalTarget())} đ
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
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
              </svg>
            </div>
          </div>
          <div className="mt-4 text-sm text-blue-700 dark:text-blue-400">
            Tổng mục tiêu các quỹ đang hoạt động
          </div>
        </div>

        {/* Số quỹ */}
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-green-50 to-green-100 p-6 dark:border-gray-800 dark:from-green-900/20 dark:to-green-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700 dark:text-green-400">
                Số quỹ
              </p>
              <p className="mt-2 text-3xl font-bold text-green-900 dark:text-green-100">
                {getActiveFunds()} / {funds.length}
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
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
          </div>
          <div className="mt-4 text-sm text-green-700 dark:text-green-400">
            {getActiveFunds()} đang hoạt động, {getCompletedFunds()} đã hoàn
            thành
          </div>
        </div>
      </div>

      {/* Funds List */}
      <FundsList
        funds={funds}
        onEdit={handleEditFund}
        onDelete={handleDeleteFund}
        onDeposit={handleDeposit}
        onWithdraw={handleWithdraw}
      />

      {/* Create/Edit Fund Modal */}
      <SectionModal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false);
          setEditingFund(null);
        }}
        title={editingFund ? "Chỉnh sửa quỹ" : "Tạo quỹ mới"}
        className="max-w-2xl mx-4"
      >
        <CreateFundForm
          fund={editingFund || undefined}
          onSubmit={handleCreateFund}
          onCancel={() => {
            setIsCreateModalOpen(false);
            setEditingFund(null);
          }}
        />
      </SectionModal>

      {/* Transaction Modal */}
      {selectedFund && (
        <SectionModal
          isOpen={isTransactionModalOpen}
          onClose={() => {
            setIsTransactionModalOpen(false);
            setSelectedFund(null);
          }}
          title={
            transactionType === "deposit"
              ? `Nạp tiền vào ${selectedFund.name}`
              : `Rút tiền từ ${selectedFund.name}`
          }
          className="max-w-2xl mx-4"
        >
          <FundTransactionForm
            fund={selectedFund}
            type={transactionType}
            onSubmit={handleTransaction}
            onCancel={() => {
              setIsTransactionModalOpen(false);
              setSelectedFund(null);
            }}
          />
        </SectionModal>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, fundId: null })}
        onConfirm={confirmDelete}
        title="Xóa quỹ tiết kiệm"
        message="Bạn có chắc chắn muốn xóa quỹ này? Hành động này không thể hoàn tác."
        confirmText="Xóa quỹ"
        cancelText="Hủy"
        type="danger"
      />
    </div>
  );
}
