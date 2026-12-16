import type { Metadata } from "next";
import { BrandDashboard } from "@/components/shop/BrandDashboard";

export const metadata: Metadata = { title: "Brand dashboard" };

export default function DashboardPage() {
  return <BrandDashboard />;
}
