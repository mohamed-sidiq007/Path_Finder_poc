"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MessageSquare, Wallet, CheckCircle2 } from "lucide-react";
import type { StudentDashboardData } from "@/types/dashboard";
import { mockChatConversations } from "@/lib/mock-data";

interface Props {
  dashboardData: StudentDashboardData;
}

const StudentDashboardStats = ({ dashboardData }: Props) => {
  const unreadMessages = mockChatConversations.reduce(
    (sum, conv) => sum + conv.unread,
    0
  );

  return (
    <div className="grid gap-4 md:grid-cols-4">
      <Card>
        <CardHeader className="flex justify-between pb-2">
          <CardTitle className="text-sm">Token Balance</CardTitle>
          <Wallet className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {dashboardData?.tokenBalance}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex justify-between pb-2">
          <CardTitle className="text-sm">Upcoming Sessions</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {dashboardData?.upcomingSessions}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex justify-between pb-2">
          <CardTitle className="text-sm">Completed Sessions</CardTitle>
          <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {dashboardData?.completedSessions}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex justify-between pb-2">
          <CardTitle className="text-sm">Unread Messages</CardTitle>
          <MessageSquare className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{unreadMessages}</div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentDashboardStats;
