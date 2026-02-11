"use client";

import { useState, useMemo } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PageHeader } from "@/components/ui/welcome-card";
import { Button } from "@/components/ui/button";
import { DEFAULT_PAGINATION } from "@/utils/constant";
import { SessionsList } from "./session-list";
import { getSessionsAction } from "@/utils/graphql/sessions/action";

import type { Session as ApiSession } from "@/types/sessions";

type SessionStatus = "UPCOMING" | "COMPLETED" | "CANCELLED" | "EXPIRED";

type SessionsByTab = Record<SessionStatus, ApiSession[]>;
type CountsByTab = Record<SessionStatus, number>;

interface Props {
  initialSessions: SessionsByTab;
  counts: CountsByTab;
}

export default function StudentSessions({
  initialSessions,
  counts,
}: Readonly<Props>) {
  const [activeTab, setActiveTab] = useState<SessionStatus>("UPCOMING");

  const [tabSessions, setTabSessions] =
    useState<SessionsByTab>(initialSessions);

  const [tabPage, setTabPage] = useState<Record<SessionStatus, number>>({
    UPCOMING: 1,
    COMPLETED: 1,
    CANCELLED: 1,
    EXPIRED: 1,
  });

  const loadMore = async () => {
    const nextPage = tabPage[activeTab] + 1;

    const res = await getSessionsAction({
      input: {
        page: nextPage,
        limit: DEFAULT_PAGINATION.LIMIT,
        filter: activeTab,
      },
    });

    setTabSessions((prev: SessionsByTab) => ({
      ...prev,
      [activeTab]: [...prev[activeTab], ...(res?.getSessions?.sessions ?? [])],
    }));

    setTabPage((prev: Record<SessionStatus, number>) => ({
      ...prev,
      [activeTab]: nextPage,
    }));
  };

  const uiSessions = useMemo(() => {
    return tabSessions[activeTab].map((s: ApiSession) => {
      const dateObj = new Date(s.scheduled_at_start_time);

      return {
        id: s?.id,
        title: s?.title || "Counselling Session",
        educatorName: `${s?.educator?.first_name} ${s?.educator?.last_name}`,
        status: s?.status,
        date: dateObj.toISOString(),
        startTime: dateObj.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        duration: s?.durationMin || 30,
        notes: s?.description || "No description yet.",
        specialization: s?.educator.profile?.specialization,
      };
    });
  }, [tabSessions, activeTab]);

  return (
    <div className="container mx-auto py-8 space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader title="My Sessions" description="Manage your sessions" />
        <Button>Book New Session</Button>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as SessionStatus)}
      >
        {" "}
        <TabsList>
          <TabsTrigger value="UPCOMING">
            Upcoming ({counts?.UPCOMING})
          </TabsTrigger>
          <TabsTrigger value="COMPLETED">
            Completed ({counts?.COMPLETED})
          </TabsTrigger>
          <TabsTrigger value="CANCELLED">
            Cancelled ({counts?.CANCELLED})
          </TabsTrigger>
          <TabsTrigger value="EXPIRED">Expired ({counts?.EXPIRED})</TabsTrigger>
        </TabsList>
        <TabsContent value={activeTab}>
          <SessionsList sessions={uiSessions} />

          {tabSessions[activeTab].length < counts[activeTab] && (
            <div className="text-center mt-4">
              <Button onClick={loadMore}>Load More</Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
