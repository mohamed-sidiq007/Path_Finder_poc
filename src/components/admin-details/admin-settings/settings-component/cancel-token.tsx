"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface CancellationWindowCardProps {
  hours: number | "";
  minutes: number | "";
  onChangeHours: (val: number | "") => void;
  onChangeMinutes: (val: number | "") => void;
}

export const CancellationWindowCard = ({
  hours,
  minutes,
  onChangeHours,
  onChangeMinutes,
}: CancellationWindowCardProps) => {
  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
      <div className="flex flex-col">
        <Label className="pb-2">Cancellation window (before start)</Label>
        <span className="text-muted-foreground text-sm">Hours</span>
        <Input value={hours} onChange={(e) => onChangeHours(Number(e.target.value) || "")} />
      </div>

      <div className="flex flex-col justify-end">
        <span className="text-muted-foreground text-sm">Minutes</span>
        <Input value={minutes} onChange={(e) => onChangeMinutes(Number(e.target.value) || "")} />
      </div>
    </div>
  );
};

