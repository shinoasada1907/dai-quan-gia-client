"use client";

export interface Fund {
  id: string;
  name: string;
  icon: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string;
  color: string;
  status: "active" | "completed";
  createdDate: string;
}

interface FundsListProps {
  funds: Fund[];
  onEdit: (fund: Fund) => void;
  onDelete: (fundId: string) => void;
  onDeposit: (fund: Fund) => void;
  onWithdraw: (fund: Fund) => void;
}

export default function FundsList({
  funds,
  onEdit,
  onDelete,
  onDeposit,
  onWithdraw,
}: FundsListProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN").format(amount);
  };

  const getProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  if (funds.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 py-16 dark:border-gray-700 dark:bg-gray-800/50">
        <div className="mb-4 rounded-full bg-purple-100 p-6 dark:bg-purple-900/30">
          <svg
            className="h-12 w-12 text-purple-600 dark:text-purple-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        </div>
        <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
          Chưa có quỹ nào
        </h3>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
          Tạo quỹ tiết kiệm cho mục tiêu ngắn hạn của bạn
          <br />
          Ví dụ: Du lịch, mua sắm, sự kiện...
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {funds.map((fund) => {
        const progress = getProgress(fund.currentAmount, fund.targetAmount);
        const remaining = fund.targetAmount - fund.currentAmount;
        const isCompleted = fund.status === "completed";
        const isOverdue =
          fund.deadline && new Date(fund.deadline) < new Date() && !isCompleted;

        return (
          <div
            key={fund.id}
            className={`group relative overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition-all hover:shadow-lg dark:bg-gray-800 ${
              isCompleted
                ? "border-green-300 dark:border-green-700"
                : isOverdue
                  ? "border-red-300 dark:border-red-700"
                  : "border-gray-200 dark:border-gray-700"
            }`}
          >
            {/* Background decoration */}
            <div
              className={`absolute right-0 top-0 h-32 w-32 -translate-y-8 translate-x-8 rounded-full opacity-10`}
              style={{ backgroundColor: fund.color }}
            />

            {/* Status badge */}
            {isCompleted && (
              <div className="absolute right-4 top-4">
                <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-400">
                  <svg
                    className="h-3 w-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Hoàn thành
                </span>
              </div>
            )}

            {/* Icon and title */}
            <div className="relative mb-4 flex items-start gap-4">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl shadow-sm"
                style={{ backgroundColor: fund.color + "20" }}
              >
                {fund.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  {fund.name}
                </h3>
                {fund.deadline && (
                  <p
                    className={`mt-1 text-xs ${
                      isOverdue
                        ? "font-semibold text-red-600 dark:text-red-400"
                        : "text-gray-500 dark:text-gray-400"
                    }`}
                  >
                    {isOverdue ? "⚠️ Quá hạn: " : "Hạn: "}
                    {new Date(fund.deadline).toLocaleDateString("vi-VN")}
                  </p>
                )}
              </div>
            </div>

            {/* Progress */}
            <div className="relative mb-4">
              <div className="mb-2 flex items-end justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatCurrency(fund.currentAmount)} đ
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    / {formatCurrency(fund.targetAmount)} đ
                  </p>
                </div>
                <span
                  className="text-lg font-bold"
                  style={{ color: fund.color }}
                >
                  {progress.toFixed(0)}%
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-3 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${progress}%`,
                    backgroundColor: fund.color,
                  }}
                />
              </div>

              {!isCompleted && remaining > 0 && (
                <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                  Còn thiếu: {formatCurrency(remaining)} đ
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={() => onDeposit(fund)}
                disabled={isCompleted}
                className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isCompleted
                    ? "cursor-not-allowed bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-500"
                    : "bg-gradient-to-r from-green-600 to-green-500 text-white hover:from-green-700 hover:to-green-600"
                }`}
              >
                Nạp tiền
              </button>
              <button
                onClick={() => onWithdraw(fund)}
                disabled={fund.currentAmount === 0}
                className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              >
                Rút tiền
              </button>
              <div className="flex gap-1">
                <button
                  onClick={() => onEdit(fund)}
                  className="rounded-lg p-2 text-blue-600 transition-colors hover:bg-blue-100 dark:text-blue-400 dark:hover:bg-blue-900/30"
                  title="Chỉnh sửa"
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
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </button>
                <button
                  onClick={() => onDelete(fund.id)}
                  className="rounded-lg p-2 text-red-600 transition-colors hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-900/30"
                  title="Xóa"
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
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
