"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CardHeaderComponent from "@/components/ui/header-card";

import { PageHeader } from "@/components/ui/welcome-card";

import { useToast } from "@/hooks/use-toast";
import {
  getSettingsAction,
  updateAdminSettings,
} from "@/utils/graphql/settings/action";
import { Settings, SettingsDtoInput } from "@/types/settings";
import SignupTokensCard from "./settings-component/signup-token";
import SessionTokensCard from "./settings-component/session-token";
import { CancellationWindowCard } from "./settings-component/cancel-token";
import { RescheduleWindowCard } from "./settings-component/reschedule-token";

type SessionTokenMap = {
  [duration: string]: number | "";
};

type SettingsFormState = {
  defaultTokens: number | "";
  sessionTokens: SessionTokenMap;
  selectedDuration: string;
  cancellation: {
    hours: number | "";
    minutes: number | "";
  };
  reschedule: {
    hours: number | "";
    minutes: number | "";
  };
};

export default function AdminSettings() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState<SettingsFormState>({
    defaultTokens: "",
    sessionTokens: {},
    selectedDuration: "30",
    cancellation: { hours: "", minutes: "" },
    reschedule: { hours: "", minutes: "" },
  });

  const { toast } = useToast();

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await getSettingsAction();
        if (response?.getSettings?.success) {
          const s = response?.getSettings?.settings;

          const sessionTokens: SessionTokenMap = {};
          s.session_amount
            .replaceAll(/[{}]/g, "")
            .split(",")
            .forEach((item) => {
              const [duration, tokens] = item.split(":");
              if (duration === "30" || duration === "60") {
                sessionTokens[duration] = Number(tokens);
              }
            });

          setSettings(s);
          setForm({
            defaultTokens: s?.default_admin_token,
            sessionTokens,
            selectedDuration: Object.keys(sessionTokens)[0] || "30",
            cancellation: {
              hours: s?.cancellation_time.hours,
              minutes: s?.cancellation_time.minutes,
            },
            reschedule: {
              hours: s?.reschedule_time.hours,
              minutes: s?.reschedule_time.minutes,
            },
          });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const handleSave = async () => {
    if (!settings) return;

    const updatedInput: Partial<SettingsDtoInput> = {};

    if (form?.defaultTokens !== settings.default_admin_token) {
      updatedInput.default_admin_token =
        form?.defaultTokens === "" ? undefined : Number(form?.defaultTokens);
    }

    const sessionAmountStr = `{${Object.entries(form?.sessionTokens)
      .map(([dur, tok]) => `${dur}:${tok}`)
      .join(",")}}`;

    if (sessionAmountStr !== settings.session_amount) {
      updatedInput.session_amount = sessionAmountStr;
    }

    if (
      form?.cancellation?.hours !== settings.cancellation_time?.hours ||
      form?.cancellation?.minutes !== settings.cancellation_time?.minutes
    ) {
      updatedInput.cancellation_time = {
        hours: Number(form?.cancellation?.hours || 0),
        minutes: Number(form?.cancellation?.minutes || 0),
      };
    }

    if (
      form?.reschedule?.hours !== settings.reschedule_time?.hours ||
      form?.reschedule?.minutes !== settings.reschedule_time?.minutes
    ) {
      updatedInput.reschedule_time = {
        hours: Number(form?.reschedule?.hours || 0),
        minutes: Number(form?.reschedule?.minutes || 0),
      };
    }

    try {
      const response = await updateAdminSettings({ input: updatedInput });
      if (response.adminUpdateSettings?.success) {
        setSettings(response.adminUpdateSettings.settings);
        toast({ title: "Settings updated successfully" });
      } else {
        toast({ title: "Failed to update settings", variant: "destructive" });
      }
    } catch (error: any) {
      toast({
        title: error.message || "Error updating settings",
        variant: "destructive",
      });
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!settings) return <p>No settings found</p>;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <PageHeader
          title="Settings"
          description="View and manage all settings"
        />

        {/* Signup Tokens */}
        <SignupTokensCard
          defaultTokens={form?.defaultTokens}
          onChange={(val) => setForm((p) => ({ ...p, defaultTokens: val }))}
        />

        {/* Session Duration & Tokens */}
        <SessionTokensCard
          selectedDuration={form?.selectedDuration}
          sessionTokens={form?.sessionTokens}
          onDurationChange={(val) =>
            setForm((p) => ({ ...p, selectedDuration: val }))
          }
          onTokensChange={(val) =>
            setForm((p) => ({
              ...p,
              sessionTokens: { ...p.sessionTokens, [p.selectedDuration]: val },
            }))
          }
        />

        {/* For Cancellation & Rescheduling */}
        <Card className="mt-6">
          <CardHeaderComponent
            title="Cancellation & Rescheduling"
            description="Configure time windows. Refunds apply if action happens before the specified time."
          />
          <CardContent>
            <div className="grid w-full gap-6 grid-cols-1 lg:grid-cols-2">
              {/* Cancellation */}
              <CancellationWindowCard
                hours={form?.cancellation?.hours}
                minutes={form?.cancellation?.minutes}
                onChangeHours={(val) =>
                  setForm((p) => ({
                    ...p,
                    cancellation: { ...p.cancellation, hours: val },
                  }))
                }
                onChangeMinutes={(val) =>
                  setForm((p) => ({
                    ...p,
                    cancellation: { ...p.cancellation, minutes: val },
                  }))
                }
              />

              {/* For Reschedule */}
              <RescheduleWindowCard
                hours={form?.reschedule?.hours}
                minutes={form?.reschedule?.minutes}
                onChangeHours={(val) =>
                  setForm((p) => ({
                    ...p,
                    reschedule: { ...p.reschedule, hours: val },
                  }))
                }
                onChangeMinutes={(val) =>
                  setForm((p) => ({
                    ...p,
                    reschedule: { ...p.reschedule, minutes: val },
                  }))
                }
              />
            </div>

            <div className="mt-3 flex flex-row-reverse">
              <Button onClick={handleSave}>Save</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
