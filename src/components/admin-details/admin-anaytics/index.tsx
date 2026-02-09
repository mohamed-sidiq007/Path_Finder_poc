"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
);

import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/welcome-card";
import { Pie, Bar } from "react-chartjs-2";
import { AnalyticsDataResponse } from "@/types/analytics";
import CardHeaderComponent from "@/components/ui/header-card";

type Props = Readonly<{
  data: AnalyticsDataResponse;
}>;

export default function AdminAnalytics({ data }: Props) {
  const userOverview = data?.getAnalytics?.userOverview;
  const sessionStatus = data?.getAnalytics?.sessionStatus;

  const pieData = {
    labels: ["Educators", "Students", "Total Users"],
    datasets: [
      {
        data: [
          userOverview?.educators,
          userOverview?.students,
          userOverview?.total,
        ],
        backgroundColor: [
          "rgba(106,90,205, 0.8)",
          "rgba(72,209,204, 0.8)",
          "rgba(144,238,144, 0.8)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const barData = {
    labels: ["Cancelled", "Completed", "Expired", "Upcoming"],
    datasets: [
      {
        label: "Sessions",
        data: [
          sessionStatus?.cancelled,
          sessionStatus?.completed,
          sessionStatus?.expired,
          sessionStatus?.upcoming,
        ],
        backgroundColor: ["#EF4444", "#22C55E", "#F97316", "#3B82F6"],
        borderRadius: 6,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 space-y-6">
        <PageHeader
          title="Analytics Dashboard"
          description="Platform metrics and insights"
        />

        <div className="grid gap-8 md:grid-cols-2">
          <Card className="h-[500px]">
            <CardHeaderComponent title="User Overview" description="" />

            <CardContent className="flex items-center justify-center h-full">
              <div className="w-[360px] h-[270px]">
                <Pie
                  data={pieData}
                  options={{
                    maintainAspectRatio: false,
                  }}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="h-[500px]">
            <CardHeaderComponent title="Session Overview" description="" />

            <CardContent className="flex items-center justify-center h-full">
              <div className="w-full max-w-[480px] h-60">
                <Bar
                  data={barData}
                  options={{
                    maintainAspectRatio: false,
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
