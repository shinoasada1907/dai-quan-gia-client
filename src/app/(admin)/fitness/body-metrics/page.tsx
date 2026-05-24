import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chỉ số cơ thể | Đại quản gia",
  description: "Theo dõi cân nặng, BMI và các chỉ số cơ thể",
};

const metrics = [
  { label: "Cân nặng", value: "68.5 kg", trend: "-0.8 kg trong 30 ngày" },
  { label: "BMI", value: "22.4", trend: "Trong vùng khỏe mạnh" },
  { label: "Tỷ lệ mỡ", value: "18.2%", trend: "-1.1% trong 30 ngày" },
  { label: "Vòng eo", value: "78 cm", trend: "-2 cm trong 30 ngày" },
];

const history = [
  {
    date: "24/05/2026",
    weight: "68.5 kg",
    bmi: "22.4",
    bodyFat: "18.2%",
    note: "Sau buổi cardio nhẹ",
  },
  {
    date: "17/05/2026",
    weight: "69.1 kg",
    bmi: "22.6",
    bodyFat: "18.7%",
    note: "Duy trì ăn uống ổn định",
  },
  {
    date: "10/05/2026",
    weight: "69.3 kg",
    bmi: "22.7",
    bodyFat: "19.0%",
    note: "Bắt đầu chu kỳ theo dõi mới",
  },
];

export default function BodyMetricsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Chỉ số cơ thể
          </h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Theo dõi cân nặng, BMI, tỷ lệ mỡ và các số đo quan trọng
          </p>
        </div>
        <button className="inline-flex items-center justify-center rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          Cập nhật chỉ số
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {metric.label}
            </p>
            <p className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
              {metric.value}
            </p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              {metric.trend}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Lịch sử đo
          </h3>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {history.map((record) => (
            <div
              key={record.date}
              className="grid gap-4 px-5 py-4 md:grid-cols-[1fr_1fr_1fr_1fr_1.4fr]"
            >
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Ngày đo
                </p>
                <p className="mt-1 text-sm font-medium text-gray-800 dark:text-white">
                  {record.date}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Cân nặng
                </p>
                <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {record.weight}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">BMI</p>
                <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {record.bmi}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Tỷ lệ mỡ
                </p>
                <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {record.bodyFat}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Ghi chú
                </p>
                <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {record.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
