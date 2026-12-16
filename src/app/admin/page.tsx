import type { Metadata } from "next";
import { AdminDashboardPage } from "@/views/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Console & CMS — Mashariki Life",
  description: "Mashariki Life Group Administration & Content Management",
};

export default function Page() {
  return <AdminDashboardPage />;
}
