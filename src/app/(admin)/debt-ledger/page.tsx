import { Metadata } from "next";
import React from "react";
import DebtContainer from "./_components/DebtContainer";

export const metadata: Metadata = {
  title: "Sổ nợ | Đại quản gia",
  description: "Quản lý công nợ và thanh toán",
};

export default function DebtLedger() {
  return <DebtContainer />;
}
