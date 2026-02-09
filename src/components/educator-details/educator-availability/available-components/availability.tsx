"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import CardHeaderComponent from "@/components/ui/header-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Clock } from "lucide-react";

type DayAvailability = {
  enabled: boolean;
  startTime: string;
  endTime: string;
};

type AvailabilityState = Record<string, DayAvailability>;

interface AvailabilityCardProps {
  availability: AvailabilityState;
  setAvailability: React.Dispatch<React.SetStateAction<AvailabilityState>>;
  slotDurations: number[];
  saving: boolean;
  onSave: () => void;
}

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function AvailabilityCard({
  availability,
  setAvailability,
  slotDurations,
  saving,
  onSave,
}: Readonly<AvailabilityCardProps>) {
  return (
    <Card>
      <CardHeaderComponent
        title="Set Your Availability"
        description="Define your working hours for each day"
      />

      <div className="pl-5">
        <Label className="flex items-center gap-2">
          <Clock /> Session Duration
        </Label>
      </div>

      <div className="grid gap-6 md:grid-cols-2 px-4">
        {slotDurations.map((duration) => (
          <Card key={duration}>
            <CardHeaderComponent
              title={`${duration}`}
              description="100 tokens"
            />
          </Card>
        ))}
      </div>

      <div className="space-y-5 px-4 pb-6 mt-6">
        {DAYS.map((day) => {
          const dayData = availability[day];
          const isEnabled = dayData?.enabled;

          return (
            <div key={day} className="flex items-center gap-6 pb-3">
              <div className="flex items-center gap-3 w-32 ml-10">
                <Checkbox
                  checked={isEnabled}
                  onCheckedChange={(checked) =>
                    setAvailability((prev) => ({
                      ...prev,
                      [day]: {
                        enabled: Boolean(checked),
                        startTime: prev[day]?.startTime || "",
                        endTime: prev[day]?.endTime || "",
                      },
                    }))
                  }
                />
                <Label className="uppercase text-sm font-semibold">
                  {day}
                </Label>
              </div>

              {isEnabled ? (
                <>
                  <Input
                    type="time"
                    value={dayData?.startTime || ""}
                    onChange={(e) =>
                      setAvailability((prev) => ({
                        ...prev,
                        [day]: { ...prev[day], startTime: e.target.value },
                      }))
                    }
                    className="w-50 bg-background/50 border-muted-foreground/20
                    text-white [&::-webkit-calendar-picker-indicator]:invert"
                  />

                  <span className="text-muted-foreground text-sm">To</span>

                  <Input
                    type="time"
                    value={dayData?.endTime || ""}
                    onChange={(e) =>
                      setAvailability((prev) => ({
                        ...prev,
                        [day]: { ...prev[day], endTime: e.target.value },
                      }))
                    }
                    className="w-50 bg-background/50 border-muted-foreground/20
                    text-white [&::-webkit-calendar-picker-indicator]:invert"
                  />
                </>
              ) : (
                <div className="w-[465px] h-10 rounded-md bg-background/40 border
                border-muted-foreground/20 flex items-center justify-center">
                  <span className="text-muted-foreground">Unavailable</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-row-reverse mr-4">
        <Button onClick={onSave} disabled={saving}>
          Save & Update
        </Button>
      </div>
    </Card>
  );
}