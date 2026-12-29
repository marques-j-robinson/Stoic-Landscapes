import { getAdminSession } from "@/lib/auth-guard";
import { Suspense } from "react";
import { connection } from "next/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import AdminSidebar from "./components/AdminSidebar";
import AdminHeader from "./components/AdminHeader";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F7F7F3] p-6">
          Loading admin...
        </div>
      }
    >
      <AuthenticatedAdminLayout>
        {children}
      </AuthenticatedAdminLayout>
    </Suspense>
  );
}

async function AuthenticatedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();

  const session = await getAdminSession(await headers());

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-[#F7F7F3]">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
