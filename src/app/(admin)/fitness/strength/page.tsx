import { Metadata } from "next";
import FitnessCategoryPage from "../_components/FitnessCategoryPage";

export const metadata: Metadata = {
  title: "Kháng lực | Đại quản gia",
  description: "Theo dõi các bài tập tạ, dây kháng lực và calisthenics",
};

export default function StrengthPage() {
  return (
    <FitnessCategoryPage
      title="Kháng lực"
      description="Quản lý bài tập tạ, dây kháng lực, bodyweight và calisthenics"
      actionLabel="Thêm buổi kháng lực"
      stats={[
        { label: "Buổi tập tuần này", value: "4" },
        { label: "Nhóm cơ đã tập", value: "5" },
        { label: "Mức tải trung bình", value: "Ổn định" },
      ]}
      workouts={[
        {
          name: "Upper body",
          duration: "55 phút",
          intensity: "Cao",
          focus: "Tạ, ngực, vai, tay sau",
        },
        {
          name: "Lower body",
          duration: "60 phút",
          intensity: "Cao",
          focus: "Tạ, chân, mông, core",
        },
        {
          name: "Bodyweight skill",
          duration: "35 phút",
          intensity: "Vừa",
          focus: "Calisthenics, push-up, pull-up, plank",
        },
      ]}
    />
  );
}
