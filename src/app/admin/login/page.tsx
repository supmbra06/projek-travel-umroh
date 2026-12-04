import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginClient } from "@/components/AdminLoginClient";
import { getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Login Admin",
};

export default async function AdminLoginPage() {
  const user = await getSessionUser();
  if (user) {
    redirect("/admin");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <AdminLoginClient />
    </div>
  );
}
