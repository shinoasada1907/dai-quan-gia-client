import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Phương tiện | Đại quản gia",
  description: "Quản lý phương tiện giao thông cá nhân",
};

const vehicles = [
  {
    name: "Honda Air Blade",
    plate: "59A1-123.45",
    type: "Xe máy",
    status: "Đang sử dụng",
    nextService: "15/06/2026",
    insurance: "Còn hạn",
  },
  {
    name: "Toyota Vios",
    plate: "51H-678.90",
    type: "Ô tô",
    status: "Đang sử dụng",
    nextService: "01/07/2026",
    insurance: "Sắp hết hạn",
  },
];

const stats = [
  { label: "Tổng phương tiện", value: "2" },
  { label: "Lịch bảo dưỡng", value: "2" },
  { label: "Giấy tờ cần theo dõi", value: "1" },
];

export default function VehiclesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Phương tiện
          </h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Quản lý phương tiện cá nhân, lịch bảo dưỡng và giấy tờ liên quan
          </p>
        </div>
        <button className="inline-flex items-center justify-center rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          Thêm phương tiện
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {stat.label}
            </p>
            <p className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Danh sách phương tiện
          </h3>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {vehicles.map((vehicle) => (
            <div
              key={vehicle.plate}
              className="grid gap-4 px-5 py-4 md:grid-cols-[1.5fr_1fr_1fr_1fr]"
            >
              <div>
                <p className="font-medium text-gray-800 dark:text-white">
                  {vehicle.name}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {vehicle.plate} · {vehicle.type}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Trạng thái
                </p>
                <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {vehicle.status}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Bảo dưỡng tiếp theo
                </p>
                <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {vehicle.nextService}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Bảo hiểm
                </p>
                <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {vehicle.insurance}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
