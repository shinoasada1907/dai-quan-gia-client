import { Metadata } from "next";
import FitnessCategoryPage from "../_components/FitnessCategoryPage";

export const metadata: Metadata = {
  title: "Cardio | Đại quản gia",
  description: "Theo dõi các bài tập cardio",
};

export default function CardioPage() {
  return (
    <FitnessCategoryPage
      title="Cardio"
      description="Theo dõi các buổi tập tim mạch, đốt năng lượng và sức bền"
      actionLabel="Thêm buổi cardio"
      stats={[
        { label: "Buổi tập tuần này", value: "3" },
        { label: "Tổng thời lượng", value: "120 phút" },
        { label: "Cường độ trung bình", value: "Vừa" },
      ]}
      workouts={[
        {
          name: "HIIT 20 phút",
          duration: "20 phút",
          intensity: "Cao",
          focus: "Đốt năng lượng nhanh",
        },
        {
          name: "Cardio steady-state",
          duration: "40 phút",
          intensity: "Vừa",
          focus: "Sức bền tim mạch",
        },
      ]}
    />
  );
}
