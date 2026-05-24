import { Metadata } from "next";
import FitnessScheduleBoard from "./_components/FitnessScheduleBoard";

export const metadata: Metadata = {
  title: "Lịch tập | Đại quản gia",
  description: "Quản lý lịch tập fitness theo ngày và theo tuần",
};

export default function FitnessSchedulePage() {
  return <FitnessScheduleBoard />;
}
