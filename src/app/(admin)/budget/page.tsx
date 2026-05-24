import { Metadata } from "next";
import React from "react";
import BudgetContainer from "./_components/BudgetContainer";

export const metadata: Metadata = {
  title: "Ngân sách | Đại quản gia",
  description: "Quản lý ngân sách và kế hoạch chi tiêu",
};

export default function Budget() {
  return <BudgetContainer />;
}
