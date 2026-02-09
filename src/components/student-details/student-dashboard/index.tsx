
"use client";

import { PageHeader } from "@/components/ui/welcome-card";
import StudentDashboardStats from "./student-stats";
import UpcomingSessionsCard from "./session-card";
import { RecentMessagesCard } from "./message-card";
import QuickActionsCard from "./quick-actions";
import type { StudentDashboardData } from "@/types/dashboard";
import { mockChatConversations, } from "@/lib/mock-data";
import { Session } from "@/types/sessions";
import { User } from "@/types/users";

interface StudentDashboardProps {
  dashboardData: StudentDashboardData;
  upcomingSessions: Session[];
  users: User | null
}

const StudentDashboard = ({ dashboardData , upcomingSessions, users}: StudentDashboardProps) => {


  const recentMessages = mockChatConversations.slice(0, 2).map((conv) => ({
    id: conv?.id,
    from: conv?.participantName,
    message: conv?.lastMessage,
    time: conv?.lastMessageTime,
  }));

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 space-y-8">
        <PageHeader
          title={`Welcome back ${users?.first_name} ${users?.last_name},`}
          description="Here's what's happening with your journey"
        />

        <StudentDashboardStats dashboardData={dashboardData} />

        <div className="grid gap-6 md:grid-cols-2">
          <UpcomingSessionsCard sessions={upcomingSessions} />
          <RecentMessagesCard messages={recentMessages} />
        </div>

        <QuickActionsCard />
      </div>
    </div>
  );
};

export default StudentDashboard;
