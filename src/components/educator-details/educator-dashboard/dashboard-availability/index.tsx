
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import CardHeaderComponent from "@/components/ui/header-card";
import Link from "next/link";
import { GetEducatorAvailability } from "@/types/availability";

type Props = {
  availability: GetEducatorAvailability | null;
};

export function EducatorDashboardAvailability({ availability }: Readonly<Props>) {
  if (!availability) {
    return (
      <Card>
        <CardHeaderComponent
          title="Your Availability"
          description="Manage your schedule and time slots"
        />
        <CardContent className="text-sm text-muted-foreground">
          Availability not configured
        </CardContent>
      </Card>
    );
  }

  const { availabilityDays } = availability;

  return (
    <Card>
      <CardHeaderComponent
        title="Your Availability"
        description="Manage your schedule and time slots"
      />

      <CardContent className="space-y-4">
        <div className="space-y-3">
          {availabilityDays?.slice(0, 3)?.map((day) => (
            <div
              key={day?.dayOfWeek}
              className="flex items-center justify-between p-3 border rounded-lg"
            >
              <div>
                <p className="font-medium capitalize">
                  {day?.dayOfWeek?.toLowerCase()}
                </p>
                <p className="text-sm text-muted-foreground">
                  {day?.startTime} - {day?.endTime}
                </p>
              </div>
            </div>
          ))}
        </div>

        <Button className="w-full" asChild>
          <Link href="/educator/availability">Manage Availability</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
