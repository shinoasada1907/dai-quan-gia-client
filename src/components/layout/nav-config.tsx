import {
  BoltIcon,
  BoxCubeIcon,
  BudgetIcon,
  CalenderIcon,
  DebtLedgerIcon,
  DollarLineIcon,
  FitnessIcon,
  FundsIcon,
  GridIcon,
  PageIcon,
  PieChartIcon,
  UserCircleIcon,
  VehicleIcon,
  WalletIcon,
} from "@/icons";

export type NavSubItem = {
  name: string;
  path: string;
  icon?: React.ReactNode;
  pro?: boolean;
  new?: boolean;
};

export type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: NavSubItem[];
};

export const navItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Tổng quan",
    path: "/",
  },
  {
    icon: <FitnessIcon />,
    name: "Fitness",
    subItems: [
      { name: "Tổng quan", path: "/fitness", icon: <FitnessIcon /> },
      { name: "Lịch tập", path: "/fitness/schedule", icon: <CalenderIcon /> },
      {
        name: "Chỉ số cơ thể",
        path: "/fitness/body-metrics",
        icon: <PieChartIcon />,
      },
      { name: "Cardio", path: "/fitness/cardio", icon: <BoltIcon /> },
      { name: "Kháng lực", path: "/fitness/strength", icon: <BoxCubeIcon /> },
      {
        name: "Đi bộ / Chạy bộ",
        path: "/fitness/walking-running",
        icon: <UserCircleIcon />,
      },
      { name: "Đạp xe", path: "/fitness/cycling", icon: <VehicleIcon /> },
    ],
  },
  {
    icon: <DollarLineIcon />,
    name: "Tài chính",
    subItems: [
      { name: "Tổng quan", path: "/finance", icon: <DollarLineIcon /> },
      { name: "Ví", path: "/wallet", icon: <WalletIcon /> },
      { name: "Ngân sách", path: "/budget", icon: <BudgetIcon /> },
      { name: "Sổ nợ", path: "/debt-ledger", icon: <DebtLedgerIcon /> },
      { name: "Quỹ", path: "/funds", icon: <FundsIcon /> },
    ],
  },
  {
    icon: <VehicleIcon />,
    name: "Phương tiện",
    subItems: [
      { name: "Tổng quan", path: "/vehicles/overview", icon: <VehicleIcon /> },
      { name: "Phương tiện", path: "/vehicles", icon: <VehicleIcon /> },
      { name: "Giấy tờ xe", path: "/vehicle-documents", icon: <PageIcon /> },
    ],
  },
];
