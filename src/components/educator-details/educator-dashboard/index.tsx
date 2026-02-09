"use client";

import { PageHeader } from "@/components/ui/welcome-card";
import { EducatorStatsGrid } from "./dashboard-stats";
import { EducatorUpcomingSessions } from "./dashboard-sessions";
import { EducatorDashboardAvailability } from "./dashboard-availability";
import { EducatorQuickActions } from "./dashboard-quickactions";
import { EducatorDashboardData } from "@/types/dashboard";
import { Session } from "@/types/sessions";
import { GetEducatorAvailability } from "@/types/availability";
import { User } from "@/types/users";

type Props = Readonly<{
  dashboardData: EducatorDashboardData;
  upcomingSessions: Session[];
  availability: GetEducatorAvailability | null;
  users: User | null;
}>;

export default function EducatorDashboard({
  dashboardData,
  upcomingSessions,
  availability,
  users,
}: Props) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <PageHeader
            title={`Welcome back, ${users?.first_name} ${users?.last_name} !`}
            description="Manage your sessions and help students succeed"
          />

          {/* Stats Grid */}
          <EducatorStatsGrid dashboardData={dashboardData} />
          <div className="grid gap-6 md:grid-cols-2">
            <EducatorUpcomingSessions upcomingSessions={upcomingSessions} />
            {/* Availability */}
            <EducatorDashboardAvailability availability={availability} />
          </div>
          {/* Quick Actions */}
          <EducatorQuickActions />
        </div>
      </div>
    </div>
  );
}
