import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Giấy tờ xe | Đại quản gia",
  description: "Theo dõi giấy tờ xe, bảo hiểm và đăng kiểm",
};

const documents = [
  {
    name: "Đăng ký xe",
    vehicle: "Honda Air Blade",
    code: "59A1-123.45",
    status: "Đã lưu",
    expiresAt: "Không thời hạn",
  },
  {
    name: "Bảo hiểm TNDS",
    vehicle: "Toyota Vios",
    code: "51H-678.90",
    status: "Sắp hết hạn",
    expiresAt: "30/06/2026",
  },
  {
    name: "Đăng kiểm",
    vehicle: "Toyota Vios",
    code: "51H-678.90",
    status: "Còn hạn",
    expiresAt: "15/12/2026",
  },
];

export default function VehicleDocumentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Giấy tờ xe
          </h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Theo dõi đăng ký, bảo hiểm, đăng kiểm và các giấy tờ liên quan
          </p>
        </div>
        <button className="inline-flex items-center justify-center rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          Thêm giấy tờ
        </button>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Hồ sơ giấy tờ
          </h3>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {documents.map((document) => (
            <div
              key={`${document.name}-${document.code}`}
              className="grid gap-4 px-5 py-4 md:grid-cols-[1.4fr_1fr_1fr_1fr]"
            >
              <div>
                <p className="font-medium text-gray-800 dark:text-white">
                  {document.name}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {document.vehicle} · {document.code}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Trạng thái
                </p>
                <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {document.status}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Ngày hết hạn
                </p>
                <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {document.expiresAt}
                </p>
              </div>
              <div className="flex items-center md:justify-end">
                <button className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-white/[0.03]">
                  Chi tiết
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
