"use client";

import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const currencyFormatter = (value: number) =>
  `${new Intl.NumberFormat("vi-VN").format(value)} đ`;

export default function OverviewCharts() {
  const cashFlowOptions: ApexOptions = {
    chart: {
      type: "area",
      fontFamily: "Outfit, sans-serif",
      toolbar: { show: false },
      parentHeightOffset: 0,
      zoom: { enabled: false },
    },
    colors: ["#12B76A", "#F04438"],
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 3 },
    fill: {
      type: "gradient",
      gradient: { opacityFrom: 0.28, opacityTo: 0 },
    },
    grid: {
      borderColor: "#E5E7EB",
      padding: { left: 8, right: 16 },
      strokeDashArray: 4,
    },
    legend: {
      position: "top",
      horizontalAlign: "left",
      fontFamily: "Outfit",
    },
    xaxis: {
      categories: ["T1", "T2", "T3", "T4", "T5", "T6"],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      min: 0,
      max: 25000000,
      tickAmount: 5,
      labels: {
        formatter: (value) => `${Math.round(value / 1000000)}tr`,
      },
    },
    tooltip: {
      y: { formatter: currencyFormatter },
    },
  };

  const cashFlowSeries = [
    {
      name: "Thu nhập",
      data: [18000000, 19500000, 17200000, 21000000, 22400000, 23800000],
    },
    {
      name: "Chi tiêu",
      data: [11200000, 12600000, 9800000, 14100000, 13200000, 15500000],
    },
  ];

  const allocationOptions: ApexOptions = {
    chart: {
      type: "donut",
      fontFamily: "Outfit, sans-serif",
    },
    colors: ["#465FFF", "#12B76A", "#F79009", "#7A5AF8"],
    labels: ["Ví", "Ngân sách", "Quỹ", "Sổ nợ"],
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
              label: "Tài chính",
              formatter: () => "100%",
            },
          },
        },
      },
    },
  };

  const fitnessOptions: ApexOptions = {
    chart: {
      type: "bar",
      fontFamily: "Outfit, sans-serif",
      toolbar: { show: false },
    },
    colors: ["#465FFF"],
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: "42%",
      },
    },
    dataLabels: { enabled: false },
    grid: { borderColor: "#E5E7EB", strokeDashArray: 4 },
    xaxis: {
      categories: ["T2", "T3", "T4", "T5", "T6", "T7", "CN"],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: { formatter: (value) => `${Math.round(value)}p` },
    },
    tooltip: {
      y: { formatter: (value) => `${value} phút` },
    },
  };

  const fitnessSeries = [
    {
      name: "Thời lượng",
      data: [35, 0, 50, 25, 60, 45, 30],
    },
  ];

  return (
    <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
      <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-5">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Dòng tiền 6 tháng
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            So sánh thu nhập và chi tiêu theo tháng
          </p>
        </div>
        <div className="w-full overflow-hidden [&_.apexcharts-canvas]:!w-full [&_.apexcharts-svg]:!w-full">
          <Chart
            options={cashFlowOptions}
            series={cashFlowSeries}
            type="area"
            height={260}
            width="100%"
          />
        </div>
      </div>

      <div className="grid gap-6">
        <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="mb-4">
            <h3 className="text-base font-semibold text-gray-800 dark:text-white">
              Phân bổ tài chính
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Tỷ trọng các mảng đang theo dõi
            </p>
          </div>
          <Chart
            options={allocationOptions}
            series={[42, 24, 21, 13]}
            type="donut"
            height={260}
          />
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="mb-4">
            <h3 className="text-base font-semibold text-gray-800 dark:text-white">
              Fitness tuần này
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Thời lượng vận động theo ngày
            </p>
          </div>
          <Chart
            options={fitnessOptions}
            series={fitnessSeries}
            type="bar"
            height={220}
          />
        </div>
      </div>
    </div>
  );
}
