import { Metadata } from "next";
import FitnessCategoryPage from "../_components/FitnessCategoryPage";

export const metadata: Metadata = {
  title: "Đạp xe | Đại quản gia",
  description: "Theo dõi các buổi đạp xe",
};

export default function CyclingPage() {
  return (
    <FitnessCategoryPage
      title="Đạp xe"
      description="Quản lý quãng đường, thời lượng và mục tiêu cho các buổi đạp xe"
      actionLabel="Thêm buổi đạp xe"
      stats={[
        { label: "Quãng đường tuần này", value: "42 km" },
        { label: "Buổi đạp xe", value: "2" },
        { label: "Tốc độ trung bình", value: "21 km/h" },
      ]}
      workouts={[
        {
          name: "Đạp xe công viên",
          duration: "50 phút",
          intensity: "Vừa",
          focus: "Sức bền và thư giãn",
        },
        {
          name: "Interval cycling",
          duration: "30 phút",
          intensity: "Cao",
          focus: "Tăng nhịp tim",
        },
      ]}
    />
  );
}
