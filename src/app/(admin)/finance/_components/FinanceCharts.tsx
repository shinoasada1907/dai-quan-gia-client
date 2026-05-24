"use client";

import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const currencyFormatter = (value: number) =>
  `${new Intl.NumberFormat("vi-VN").format(value)} đ`;

export default function FinanceCharts() {
  const cashFlowOptions: ApexOptions = {
    chart: {
      type: "area",
      fontFamily: "Outfit, sans-serif",
      parentHeightOffset: 0,
      toolbar: { show: false },
    },
    colors: ["#12B76A", "#F04438"],
    dataLabels: { enabled: false },
    fill: {
      type: "gradient",
      gradient: { opacityFrom: 0.24, opacityTo: 0 },
    },
    grid: {
      borderColor: "#E5E7EB",
      padding: { left: 8, right: 16 },
      strokeDashArray: 4,
    },
    legend: {
      horizontalAlign: "left",
      position: "top",
      fontFamily: "Outfit",
    },
    stroke: { curve: "smooth", width: 3 },
    xaxis: {
      categories: ["T1", "T2", "T3", "T4", "T5", "T6"],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      min: 0,
      max: 25000000,
      tickAmount: 5,
      labels: { formatter: (value) => `${Math.round(value / 1000000)}tr` },
    },
    tooltip: { y: { formatter: currencyFormatter } },
  };

  const budgetOptions: ApexOptions = {
    chart: {
      type: "bar",
      fontFamily: "Outfit, sans-serif",
      toolbar: { show: false },
    },
    colors: ["#465FFF", "#F79009"],
    dataLabels: { enabled: false },
    grid: { borderColor: "#E5E7EB", strokeDashArray: 4 },
    legend: {
      horizontalAlign: "left",
      position: "top",
      fontFamily: "Outfit",
    },
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: "46%",
      },
    },
    xaxis: {
      categories: ["Ăn uống", "Di chuyển", "Mua sắm", "Sức khỏe"],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: { formatter: (value) => `${Math.round(value / 1000000)}tr` },
    },
    tooltip: { y: { formatter: currencyFormatter } },
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.25fr_0.9fr]">
      <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-5">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Thu chi 6 tháng
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Xu hướng thu nhập và chi tiêu theo tháng
          </p>
        </div>
        <Chart
          options={cashFlowOptions}
          series={[
            {
              name: "Thu nhập",
              data: [18000000, 19500000, 17200000, 21000000, 22400000, 23800000],
            },
            {
              name: "Chi tiêu",
              data: [11200000, 12600000, 9800000, 14100000, 13200000, 15500000],
            },
          ]}
          type="area"
          height={300}
        />
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-5">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Ngân sách theo nhóm
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            So sánh hạn mức và số đã chi
          </p>
        </div>
        <Chart
          options={budgetOptions}
          series={[
            { name: "Hạn mức", data: [7000000, 2500000, 5000000, 3000000] },
            { name: "Đã chi", data: [5740000, 1800000, 3600000, 1500000] },
          ]}
          type="bar"
          height={300}
        />
      </div>
    </div>
  );
}
