"use client";

import { useState } from "react";
import BudgetList, { Budget } from "./BudgetList";
import SectionModal from "@/components/common/SectionModal";
import CreateBudgetForm, { BudgetFormData } from "./CreateBudgetForm";
import EditBudgetForm from "./EditBudgetForm";
import ConfirmDialog from "@/components/common/ConfirmDialog";

export default function BudgetContainer() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null);
  const [deletingBudgetId, setDeletingBudgetId] = useState<string | null>(
    null
  );
  const [budgets, setBudgets] = useState<Budget[]>([
    {
      id: "1",
      name: "Chi tiêu ăn uống",
      category: "Ăn uống",
      totalAmount: 5000000,
      spentAmount: 3200000,
      period: "Tháng 1/2026",
      startDate: "2026-01-01",
      endDate: "2026-01-31",
      status: "active",
    },
    {
      id: "2",
      name: "Mua sắm quần áo",
      category: "Mua sắm",
      totalAmount: 3000000,
      spentAmount: 3500000,
      period: "Tháng 1/2026",
      startDate: "2026-01-01",
      endDate: "2026-01-31",
      status: "exceeded",
    },
    {
      id: "3",
      name: "Giải trí",
      category: "Giải trí",
      totalAmount: 2000000,
      spentAmount: 2000000,
      period: "Tháng 12/2025",
      startDate: "2025-12-01",
      endDate: "2025-12-31",
      status: "completed",
    },
  ]);

  const handleCreateBudget = (data: BudgetFormData) => {
    // Tạo budget mới
    const newBudget: Budget = {
      id: Date.now().toString(),
      name: data.name,
      category: data.category,
      totalAmount: data.totalAmount,
      spentAmount: 0,
      period: formatPeriod(data.startDate, data.endDate),
      startDate: data.startDate,
      endDate: data.endDate,
      status: "active",
    };

    // Thêm vào đầu danh sách
    setBudgets([newBudget, ...budgets]);

    // Đóng modal
    setIsCreateModalOpen(false);

    console.log("Created budget:", newBudget);
  };

  const handleEditBudget = (budget: Budget) => {
    setEditingBudget(budget);
    setIsEditModalOpen(true);
  };

  const handleUpdateBudget = (data: BudgetFormData) => {
    if (!editingBudget) return;

    // Cập nhật budget
    const updatedBudgets = budgets.map((b) =>
      b.id === editingBudget.id
        ? {
            ...b,
            name: data.name,
            category: data.category,
            totalAmount: data.totalAmount,
            period: formatPeriod(data.startDate, data.endDate),
            startDate: data.startDate,
            endDate: data.endDate,
            // Cập nhật status dựa trên spentAmount và totalAmount
            status:
              b.spentAmount > data.totalAmount
                ? ("exceeded" as const)
                : b.status === "completed"
                  ? ("completed" as const)
                  : ("active" as const),
          }
        : b
    );

    setBudgets(updatedBudgets);
    setIsEditModalOpen(false);
    setEditingBudget(null);

    console.log("Updated budget:", editingBudget.id);
  };

  const handleDeleteBudget = (budgetId: string) => {
    setDeletingBudgetId(budgetId);
    setIsDeleteDialogOpen(true);
  };

  const confirmDeleteBudget = () => {
    if (deletingBudgetId) {
      setBudgets(budgets.filter((b) => b.id !== deletingBudgetId));
      console.log("Deleted budget:", deletingBudgetId);
      setDeletingBudgetId(null);
    }
  };

  const formatPeriod = (startDate: string, endDate: string) => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    const startMonth = start.getMonth() + 1;
    const endMonth = end.getMonth() + 1;
    const startYear = start.getFullYear();
    const endYear = end.getFullYear();

    if (startMonth === endMonth && startYear === endYear) {
      return `Tháng ${startMonth}/${startYear}`;
    }

    return `${startMonth}/${startYear} - ${endMonth}/${endYear}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Ngân sách
          </h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Quản lý và theo dõi ngân sách chi tiêu
          </p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition-colors hover:bg-blue-700"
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
          Tạo ngân sách
        </button>
      </div>

      {/* Budget List */}
      <BudgetList
        budgets={budgets}
        onEdit={handleEditBudget}
        onDelete={handleDeleteBudget}
      />

      {/* Create Budget Modal */}
      <SectionModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Tạo ngân sách mới"
      >
        <CreateBudgetForm
          onSubmit={handleCreateBudget}
          onCancel={() => setIsCreateModalOpen(false)}
        />
      </SectionModal>

      {/* Edit Budget Modal */}
      {editingBudget && (
        <SectionModal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setEditingBudget(null);
          }}
          title="Chỉnh sửa ngân sách"
        >
          <EditBudgetForm
            budget={editingBudget}
            onSubmit={handleUpdateBudget}
            onCancel={() => {
              setIsEditModalOpen(false);
              setEditingBudget(null);
            }}
          />
        </SectionModal>
      )}

      {/* Delete Confirm Dialog */}
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => {
          setIsDeleteDialogOpen(false);
          setDeletingBudgetId(null);
        }}
        onConfirm={confirmDeleteBudget}
        title="Xóa ngân sách"
        message="Bạn có chắc chắn muốn xóa ngân sách này? Hành động này không thể hoàn tác."
        confirmText="Xóa"
        cancelText="Hủy"
        type="danger"
      />
    </div>
  );
}
