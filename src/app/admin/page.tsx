import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { getSessionUser } from "@/lib/auth";
import {
  getAdminSummary,
  listAllPaymentConfirmations,
  listArticles,
  listBookings,
  listInquiries,
  listPackages,
} from "@/lib/repositories";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard Pengelola",
};

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/admin/login");
  }

  const [summary, packages, bookings, articles, inquiries, confirmations] =
    await Promise.all([
      getAdminSummary(),
      listPackages({ includeInactive: true }),
      listBookings(),
      listArticles(false),
      listInquiries(),
      listAllPaymentConfirmations(),
    ]);

  return (
    <AdminDashboardClient
      user={user}
      initialSummary={summary}
      initialPackages={packages}
      initialBookings={bookings}
      initialArticles={articles}
      initialInquiries={inquiries}
      initialConfirmations={confirmations}
    />
  );
}
