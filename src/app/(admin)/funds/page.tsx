import { Metadata } from "next";
import React from "react";
import FundsContainer from "./_components/FundsContainer";

export const metadata: Metadata = {
  title: "Quỹ tiết kiệm | Đại quản gia",
  description: "Quản lý các quỹ tiết kiệm ngắn hạn",
};

export default function FundsPage() {
  return <FundsContainer />;
}
