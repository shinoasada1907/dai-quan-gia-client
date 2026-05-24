"use client";

import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function FitnessDashboardCharts() {
  const activityOptions: ApexOptions = {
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
        columnWidth: "42%",
      },
    },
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

  const bodyMetricsOptions: ApexOptions = {
    chart: {
      type: "line",
      fontFamily: "Outfit, sans-serif",
      parentHeightOffset: 0,
      toolbar: { show: false },
    },
    colors: ["#12B76A", "#F79009"],
    dataLabels: { enabled: false },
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
    markers: { size: 4 },
    stroke: { curve: "smooth", width: 3 },
    xaxis: {
      categories: ["Tuần 1", "Tuần 2", "Tuần 3", "Tuần 4"],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: [
      {
        labels: { formatter: (value) => `${value.toFixed(1)}kg` },
      },
      {
        opposite: true,
        labels: { formatter: (value) => `${value.toFixed(1)}%` },
      },
    ],
  };

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-5">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Vận động trong tuần
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Thời lượng tập luyện theo từng ngày
          </p>
        </div>
        <Chart
          options={activityOptions}
          series={[{ name: "Thời lượng", data: [35, 0, 50, 25, 60, 45, 30] }]}
          type="bar"
          height={300}
        />
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-5">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Chỉ số cơ thể
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Cân nặng và tỷ lệ mỡ trong 4 tuần
          </p>
        </div>
        <Chart
          options={bodyMetricsOptions}
          series={[
            { name: "Cân nặng", data: [69.3, 69.1, 68.8, 68.5] },
            { name: "Tỷ lệ mỡ", data: [19, 18.7, 18.4, 18.2] },
          ]}
          type="line"
          height={300}
        />
      </div>
    </div>
  );
}
