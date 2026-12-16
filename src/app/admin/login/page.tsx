import type { Metadata } from "next";
import { AdminLoginPage } from "@/views/AdminLogin";

export const metadata: Metadata = {
  title: "Admin Sign In — Mashariki Life CMS",
  description: "Sign in to manage news, careers, products, and site settings.",
};

export default function Page() {
  return <AdminLoginPage />;
}
