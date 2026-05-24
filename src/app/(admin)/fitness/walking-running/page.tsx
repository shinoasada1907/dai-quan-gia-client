import { Metadata } from "next";
import FitnessCategoryPage from "../_components/FitnessCategoryPage";

export const metadata: Metadata = {
  title: "Đi bộ / Chạy bộ | Đại quản gia",
  description: "Theo dõi đi bộ và chạy bộ",
};

export default function WalkingRunningPage() {
  return (
    <FitnessCategoryPage
      title="Đi bộ / Chạy bộ"
      description="Theo dõi quãng đường, thời lượng và nhịp độ vận động hằng ngày"
      actionLabel="Thêm hoạt động"
      stats={[
        { label: "Quãng đường tuần này", value: "18 km" },
        { label: "Hoạt động", value: "5" },
        { label: "Pace trung bình", value: "8:20/km" },
      ]}
      workouts={[
        {
          name: "Đi bộ buổi sáng",
          duration: "35 phút",
          intensity: "Nhẹ",
          focus: "Duy trì thói quen",
        },
        {
          name: "Chạy easy run",
          duration: "45 phút",
          intensity: "Vừa",
          focus: "Sức bền nền",
        },
      ]}
    />
  );
}
