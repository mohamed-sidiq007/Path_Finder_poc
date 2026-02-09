"use client";

import { PageHeader } from "@/components/ui/welcome-card";
import { AdminStatsGrid } from "./admin-stats";
import { RecentUsers } from "./recent-users";
import { AdminQuickActions } from "./admin-quickacions";
import { AdminDashboardData, AdminUser } from "@/types/dashboard";
import { User } from "@/types/users";

type props = {
  dashboardData: AdminDashboardData;
  recentData: AdminUser[];
  users: User | null
  
};

export default function AdminDashboard({
  dashboardData,
  recentData,
  users,
}: Readonly<props>) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <PageHeader
            title={`Welcome back, ${users?.first_name} ${users?.last_name} !`}
            description="Platform overview and management"
          />

          <AdminStatsGrid dashboardData={dashboardData} />

          <RecentUsers recentData={recentData} />

          <AdminQuickActions />
        </div>
      </div>
    </div>
  );
}
