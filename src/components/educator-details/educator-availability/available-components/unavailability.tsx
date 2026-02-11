"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import CardHeaderComponent from "@/components/ui/header-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface UnavailabilityCardProps {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  checked: boolean;
  setChecked: React.Dispatch<React.SetStateAction<boolean>>;
  unavailableDates: Date[];
  unavailableStartTime: string;
  unavailableEndTime: string;
  setUnavailableStartTime: (v: string) => void;
  setUnavailableEndTime: (v: string) => void;
  isPastDate: (date: Date) => boolean;
  today: Date;
  onApply: () => void;
  onCancel: () => void;
}

export function UnavailabilityCard({
  date,
  setDate,
  checked,
  setChecked,
  unavailableDates,
  unavailableStartTime,
  unavailableEndTime,
  setUnavailableStartTime,
  setUnavailableEndTime,
  isPastDate,
  today,
  onApply,
  onCancel,
}: Readonly<UnavailabilityCardProps>) {
  return (
    <Card className="self-start min-h-[540px]">
      <CardHeaderComponent
        title="Mark Your Unavailability"
        description="Block dates and add breaks"
      />

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="pl-5">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            disabled={isPastDate}
            modifiers={{
              unavailable: unavailableDates,
            }}
            modifiersClassNames={{
              unavailable: "bg-yellow-700 text-black m-0.5",
            }}
          />
        </div>

        <div className="pl-5 w-full">
          <div className="p-3">
            <div className="flex justify-between border p-3 rounded-xl">
              <span className="text-sm">Blocks selected dates entirely</span>
              <button
                role="switch"
                aria-checked={checked}
                onClick={() => setChecked((v) => !v)}
                className={cn(
                  "inline-flex h-5 w-8 items-center rounded-full transition",
                  checked ? "bg-primary" : "bg-input",
                )}
              >
                <span
                  className={cn(
                    "h-4 w-4 rounded-full transition-transform",
                    checked
                      ? "bg-black translate-x-[calc(100%-2px)]"
                      : "bg-white",
                  )}
                />
              </button>
            </div>
          </div>

          {/* Only show time inputs if toggle is ON */}
          {checked &&  (
            <div className="flex gap-4 p-4">
              <div>
                <Label>Start time</Label>
                <Input
                  type="time"
                  value={unavailableStartTime}
                  onChange={(e) => setUnavailableStartTime(e.target.value)}
                  className="text-white [&::-webkit-calendar-picker-indicator]:invert"
                />
              </div>

              <div>
                <Label>End time</Label>
                <Input
                  type="time"
                  value={unavailableEndTime}
                  onChange={(e) => setUnavailableEndTime(e.target.value)}
                  className="text-white [&::-webkit-calendar-picker-indicator]:invert"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-row-reverse mr-4 mt-4 gap-2">
        <Button onClick={onApply}>Apply</Button>
        <Button type="button" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </Card>
  );
}
