"use client";

import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function VehicleOverviewCharts() {
  const documentOptions: ApexOptions = {
    chart: {
      type: "donut",
      fontFamily: "Outfit, sans-serif",
    },
    colors: ["#12B76A", "#F79009", "#F04438"],
    labels: ["Còn hạn", "Sắp hết hạn", "Quá hạn"],
    legend: {
      position: "bottom",
      fontFamily: "Outfit",
    },
    dataLabels: {
      enabled: true,
      formatter: (value) => `${Number(value).toFixed(0)}%`,
    },
    plotOptions: {
      pie: {
        donut: {
          size: "68%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Giấy tờ",
              formatter: () => "3",
            },
          },
        },
      },
    },
  };

  const maintenanceOptions: ApexOptions = {
    chart: {
      type: "bar",
      fontFamily: "Outfit, sans-serif",
      toolbar: { show: false },
    },
    colors: ["#465FFF"],
    dataLabels: { enabled: false },
    grid: { borderColor: "#E5E7EB", strokeDashArray: 4 },
    plotOptions: {
      bar: {
        borderRadius: 6,
        horizontal: true,
      },
    },
    xaxis: {
      categories: ["Honda Air Blade", "Toyota Vios", "Xe đạp"],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { formatter: (value) => `${value} ngày` },
    },
    tooltip: {
      y: { formatter: (value) => `${value} ngày nữa` },
    },
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
      <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-4">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Trạng thái giấy tờ
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Phân loại theo hạn sử dụng
          </p>
        </div>
        <Chart
          options={documentOptions}
          series={[2, 1, 0]}
          type="donut"
          height={300}
        />
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-5">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Lịch bảo dưỡng
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Số ngày còn lại trước mốc cần kiểm tra
          </p>
        </div>
        <Chart
          options={maintenanceOptions}
          series={[{ name: "Còn lại", data: [22, 38, 65] }]}
          type="bar"
          height={300}
        />
      </div>
    </div>
  );
}
