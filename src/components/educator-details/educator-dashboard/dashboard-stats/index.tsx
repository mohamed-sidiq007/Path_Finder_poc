"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EducatorDashboardData } from "@/types/dashboard"
import { DollarSign, Users, Calendar, TrendingUp } from "lucide-react"

type Props = {
  dashboardData:EducatorDashboardData
}

export function EducatorStatsGrid({dashboardData} : Readonly<Props>) {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${dashboardData?.totalEarnings}</div>
          <p className="text-xs text-muted-foreground">+12% from last month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Active Students</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{dashboardData?.activeStudents}</div>
          <p className="text-xs text-muted-foreground">Current students</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Sessions This Week</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{dashboardData?.sessionsThisWeek}</div>
          <p className="text-xs text-muted-foreground">2 days</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{dashboardData?.averageRating}</div>
          <p className="text-xs text-muted-foreground">Based on reviews</p>
        </CardContent>
      </Card>
    </div>
  )
}
