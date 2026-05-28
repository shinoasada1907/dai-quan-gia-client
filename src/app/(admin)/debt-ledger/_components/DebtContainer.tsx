"use client";

import { useState } from "react";
import DebtList, { Debt } from "./DebtList";
import ContactList, { Contact } from "./ContactList";
import ContactForm, { ContactFormData } from "./ContactForm";
import CreateDebtForm, { DebtFormData } from "./CreateDebtForm";
import SectionModal from "@/components/common/SectionModal";

export default function DebtContainer() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isCreateDebtModalOpen, setIsCreateDebtModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  const [contacts, setContacts] = useState<Contact[]>([
    { id: "1", name: "Nguyễn Văn A", phone: "0123456789", note: "Bạn học" },
    { id: "2", name: "Trần Thị B", phone: "0987654321" },
    { id: "3", name: "Lê Văn C" },
  ]);

  const [debts, setDebts] = useState<Debt[]>([
    {
      id: "1",
      type: "lend",
      personName: "Nguyễn Văn A",
      amount: 5000000,
      paidAmount: 2000000,
      date: "2026-01-15",
      dueDate: "2026-02-15",
      status: "partial",
      note: "Cho vay mua xe",
    },
    {
      id: "2",
      type: "lend",
      personName: "Trần Thị B",
      amount: 3000000,
      paidAmount: 0,
      date: "2026-01-20",
      dueDate: "2026-02-20",
      status: "unpaid",
      note: "Cho vay khẩn cấp",
    },
    {
      id: "3",
      type: "borrow",
      personName: "Lê Văn C",
      amount: 10000000,
      paidAmount: 5000000,
      date: "2026-01-10",
      dueDate: "2026-03-10",
      status: "partial",
      note: "Mượn để mua nhà",
    },
    {
      id: "4",
      type: "lend",
      personName: "Phạm Thị D",
      amount: 2000000,
      paidAmount: 2000000,
      date: "2025-12-01",
      status: "paid",
      note: "Đã trả hết",
    },
  ]);

  const handleCreateDebt = (data: DebtFormData) => {
    const newDebt: Debt = {
      id: Date.now().toString(),
      type: data.type,
      personName: data.personName,
      amount: data.amount,
      paidAmount: 0,
      date: data.date,
      dueDate: data.dueDate,
      status: "unpaid",
      note: data.note,
    };
    setDebts([newDebt, ...debts]);
    setIsCreateDebtModalOpen(false);
    console.log("Created debt:", newDebt);
  };

  const handleEdit = (debt: Debt) => {
    console.log("Edit debt:", debt);
    // TODO: Implement edit modal
  };

  const handleDelete = (debtId: string) => {
    console.log("Delete debt:", debtId);
    // TODO: Implement delete with confirm dialog
  };

  const handleMarkPaid = (debtId: string, amount: number) => {
    // TODO: Implement payment modal to specify amount
    // For now, mark as fully paid
    setDebts(
      debts.map((d) =>
        d.id === debtId
          ? {
              ...d,
              paidAmount: d.amount,
              status: "paid" as const,
            }
          : d
      )
    );
    console.log("Mark paid:", debtId, amount);
  };

  // Contact handlers
  const handleCreateContact = (data: ContactFormData) => {
    const newContact: Contact = {
      id: Date.now().toString(),
      ...data,
    };
    setContacts([...contacts, newContact]);
    setIsContactModalOpen(false);
    console.log("Created contact:", newContact);
  };

  const handleEditContact = (contact: Contact) => {
    setEditingContact(contact);
    setIsContactModalOpen(true);
  };

  const handleUpdateContact = (data: ContactFormData) => {
    if (!editingContact) return;
    setContacts(
      contacts.map((c) =>
        c.id === editingContact.id ? { ...c, ...data } : c
      )
    );
    setIsContactModalOpen(false);
    setEditingContact(null);
    console.log("Updated contact:", editingContact.id);
  };

  const handleDeleteContact = (contactId: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa người này?")) {
      setContacts(contacts.filter((c) => c.id !== contactId));
      console.log("Deleted contact:", contactId);
    }
  };

  const getTotalLend = () => {
    return debts
      .filter((d) => d.type === "lend" && d.status !== "paid")
      .reduce((sum, d) => sum + (d.amount - d.paidAmount), 0);
  };

  const getTotalBorrow = () => {
    return debts
      .filter((d) => d.type === "borrow" && d.status !== "paid")
      .reduce((sum, d) => sum + (d.amount - d.paidAmount), 0);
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
            Sổ nợ
          </h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Quản lý các khoản cho vay và mượn
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setIsContactModalOpen(true)}
            className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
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
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            Quản lý danh bạ
          </button>
          <button
            onClick={() => setIsCreateDebtModalOpen(true)}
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
            Tạo giao dịch
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Tổng cho vay */}
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-green-50 to-green-100 p-6 dark:border-gray-800 dark:from-green-900/20 dark:to-green-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700 dark:text-green-400">
                Tổng cho vay (chưa thu)
              </p>
              <p className="mt-2 text-3xl font-bold text-green-900 dark:text-green-100">
                {formatCurrency(getTotalLend())} đ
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
          <div className="mt-4 text-sm text-green-700 dark:text-green-400">
            Số tiền người khác đang nợ bạn
          </div>
        </div>

        {/* Tổng mượn */}
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-red-50 to-red-100 p-6 dark:border-gray-800 dark:from-red-900/20 dark:to-red-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-700 dark:text-red-400">
                Tổng mượn (chưa trả)
              </p>
              <p className="mt-2 text-3xl font-bold text-red-900 dark:text-red-100">
                {formatCurrency(getTotalBorrow())} đ
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-200 dark:bg-red-800/50">
              <svg
                className="h-6 w-6 text-red-600 dark:text-red-400"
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
            </div>
          </div>
          <div className="mt-4 text-sm text-red-700 dark:text-red-400">
            Số tiền bạn đang nợ người khác
          </div>
        </div>
      </div>

      {/* Debt List */}
      <DebtList
        debts={debts}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onMarkPaid={handleMarkPaid}
      />

      {/* Contact Management Modal */}
      <SectionModal
        isOpen={isContactModalOpen}
        onClose={() => {
          setIsContactModalOpen(false);
          setEditingContact(null);
        }}
        title={editingContact ? "Chỉnh sửa người" : "Quản lý danh bạ"}
      >
        {!editingContact ? (
          <div>
            <div className="mb-4">
              <button
                onClick={() => setEditingContact({} as Contact)}
                className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition-colors hover:bg-blue-700"
              >
                + Thêm người mới
              </button>
            </div>
            <ContactList
              contacts={contacts}
              onEdit={handleEditContact}
              onDelete={handleDeleteContact}
            />
          </div>
        ) : (
          <ContactForm
            contact={editingContact.id ? editingContact : undefined}
            onSubmit={
              editingContact.id ? handleUpdateContact : handleCreateContact
            }
            onCancel={() => setEditingContact(null)}
          />
        )}
      </SectionModal>

      {/* Create Debt Modal */}
      <SectionModal
        isOpen={isCreateDebtModalOpen}
        onClose={() => setIsCreateDebtModalOpen(false)}
        title="Tạo giao dịch mới"
      >
        <CreateDebtForm
          contacts={contacts}
          onSubmit={handleCreateDebt}
          onCancel={() => setIsCreateDebtModalOpen(false)}
        />
      </SectionModal>
    </div>
  );
}
