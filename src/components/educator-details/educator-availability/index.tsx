"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui/welcome-card";
import { useToast } from "@/hooks/use-toast";

import {
  AvailabilityDay,
  GetEducatorAvailability,
  SetAvailabilityInput,
  UnavailabilityDay,
} from "@/types/availability";
import { setAvailability as setAvailabilityApi } from "@/utils/graphql/availability/action";
import { useRouter } from "next/navigation";
import { AvailabilityCard } from "./available-components/availability";
import { UnavailabilityCard } from "./available-components/unavailability";

type DayAvailability = {
  enabled: boolean;
  startTime: string;
  endTime: string;
};

type AvailabilityState = Record<string, DayAvailability>;

interface Props {
  availabilityData: GetEducatorAvailability;
}

export default function EducatorAvailability({
  availabilityData,
}: Readonly<Props>) {

  const [availability, setAvailability] = useState<AvailabilityState>({});
  const [checked, setChecked] = useState(false);
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [slotDurations, setSlotDurations] = useState<number[]>([]);
  const [unavailableDates, setUnavailableDates] = useState<Date[]>([]);
  const [saving, setSaving] = useState(false);
  const [unavailableStartTime, setUnavailableStartTime] = useState("");
  const [unavailableEndTime, setUnavailableEndTime] = useState("");

  const router = useRouter();
  const { toast } = useToast();

  const handleCancel = () => {
    router.push("/educator/dashboard");
  };

  useEffect(() => {
    const mapped: AvailabilityState = {};

    availabilityData.availabilityDays.forEach((day: AvailabilityDay) => {
      const uiDay = toUiDay(day.dayOfWeek);

      mapped[uiDay] = {
        enabled: day.fullDay || !!day.startTime,
        startTime: formatTime(day.startTime),
        endTime: formatTime(day.endTime),
      };
    });

    setAvailability(mapped);
    setSlotDurations(availabilityData.slot_duration || []);

    const blockedDates = availabilityData.unavailabilityDays
      .filter((item) => item.unavailable_date_at)
      .map((item) => new Date(item.unavailable_date_at as string));

    setUnavailableDates(blockedDates);
  }, [availabilityData]);

  const formatTime = (time?: string | null) => {
    if (!time) return "";
    if (time.includes(".")) return time.replace(".", ":");
    if (time.includes("T")) return time.slice(11, 16);
    return time;
  };

  const toUiDay = (day: string) => day.charAt(0) + day.slice(1).toLowerCase();

  const today = new Date();
  const isPastDate = (day: Date) => {
    const startOfToday = new Date(today);
    startOfToday.setHours(0, 0, 0, 0);
    return day < startOfToday;
  };

  //  UI state  API format
  const mapAvailabilityToApi = (): AvailabilityDay[] => {
    return Object.entries(availability).map(([day, value]) => ({
      dayOfWeek: day.toUpperCase(),
      startTime: value.enabled ? value.startTime : "",
      endTime: value.enabled ? value.endTime : "",
      fullDay: value.enabled,
    }));
  };

  const handleSaveAvailability = async () => {
    setSaving(true);

    const availabilityDays = mapAvailabilityToApi();

    const payload: SetAvailabilityInput = {
      availabilityDays,
      slot_duration: slotDurations,
      overrides: availabilityData.overrides ?? [],
      unavailabilityDays: availabilityData.unavailabilityDays ?? [],
      break: availabilityData.break,
      lunchBreak: availabilityData.lunchBreak,
    };
    console.log(payload);

    try {
      const res = await setAvailabilityApi(payload);

      if (res.SetEducatorAvailability.success) {
        toast({ title: "Availability updated successfully" });
      } else {
        toast({
          title: res.SetEducatorAvailability.message,
          variant: "destructive",
        });
      }
    } catch (error: any) {
      toast({
        title: error.message || "Failed to update availability",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  // ================= for set unavailability=============

  const getDayOfWeek = (date: Date) =>
    date.toLocaleDateString("en-US", { weekday: "long" }).toUpperCase();

  const buildDateTime = (date: Date, time: string) => {
    const [hours, minutes] = time.split(":");

    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");

    return `${yyyy}-${mm}-${dd}T${hours}:${minutes}:00`;
  };

  const handleApplyUnavailability = async () => {
    if (!date) {
      toast({
        title: "Please select a date",
        variant: "destructive",
      });
      return;
    }

    if (checked) {
      if (!unavailableStartTime || !unavailableEndTime) {
        toast({
          title: "Please select start and end time",
          variant: "destructive",
        });
        return;
      }

      if (unavailableStartTime >= unavailableEndTime) {
        toast({
          title: "End time must be after start time",
          variant: "destructive",
        });
        return;
      }
    }

    const newUnavailability: UnavailabilityDay = {
      dayOfWeek: getDayOfWeek(date),
      unavailable_date_at: date.toLocaleDateString("en-CA"),
      unavailableWholeDay: !checked,
      startTime: checked
        ? buildDateTime(date, unavailableStartTime)
        : undefined,
      endTime: checked ? buildDateTime(date, unavailableEndTime) : undefined,
    };

    const payload: SetAvailabilityInput = {
      availabilityDays: availabilityData.availabilityDays,
      slot_duration: slotDurations,
      overrides: availabilityData.overrides ?? [],
      break: availabilityData.break,
      lunchBreak: availabilityData.lunchBreak,
      unavailabilityDays: [
        ...(availabilityData.unavailabilityDays ?? []),
        newUnavailability,
      ],
    };

    try {
      const res = await setAvailabilityApi(payload);

      if (res.SetEducatorAvailability.success) {
        toast({ title: "Unavailability added successfully" });

        // Update calendar UI only after success
        setUnavailableDates((prev) => [...prev, date]);

        // reset UI
        setDate(undefined);
        setUnavailableStartTime("");
        setUnavailableEndTime("");
        setChecked(false);
      } else {
        toast({
          title: res.SetEducatorAvailability.message,
          variant: "destructive",
        });
      }
    } catch (error: any) {
      toast({
        title: error.message || "Failed to update unavailability",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 space-y-8">
        <PageHeader
          title="Availability Management"
          description="Manage your educator availability and schedule"
        />

        <div className="grid gap-8 md:grid-cols-2">
          {/* ================= LEFT CARD ================= */}

          <AvailabilityCard
            availability={availability}
            setAvailability={setAvailability}
            slotDurations={slotDurations}
            saving={saving}
            onSave={handleSaveAvailability}
          />

          {/* ================= RIGHT CARD ================= */}

          <UnavailabilityCard
            date={date}
            setDate={setDate}
            checked={checked}
            setChecked={setChecked}
            unavailableDates={unavailableDates}
            unavailableStartTime={unavailableStartTime}
            unavailableEndTime={unavailableEndTime}
            setUnavailableStartTime={setUnavailableStartTime}
            setUnavailableEndTime={setUnavailableEndTime}
            isPastDate={isPastDate}
            today={today}
            onApply={handleApplyUnavailability}
            onCancel={handleCancel}
          />
        </div>
      </div>
    </div>
  );
}
