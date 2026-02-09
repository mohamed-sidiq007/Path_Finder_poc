"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/ui/welcome-card";
import AdminSearch from "./user-search";
import AllUsersTab from "./all-users";
import StudentUsersTab from "./student-user";
import EducatorUsersTab from "./educator-user";
import { getUsersAction } from "@/utils/graphql/users/action";
import { DEFAULT_PAGINATION } from "@/utils/constant";
import { User } from "@/types/users";

type TabType = "all" | "students" | "educators";

type UsersByTab = Record<TabType, User[]>;
type PageByTab = Record<TabType, number>;

type Props = Readonly<{
  initialData: {
    items: User[];
    totalUsers: number;
    totalStudents: number;
    totalEducators: number;
  };
}>;

export default function AdminUsers({ initialData }: Props) {
  const [activeTab, setActiveTab] = useState<TabType>("all");
  const [search, setSearch] = useState("");

  const [tabUsers, setTabUsers] = useState<UsersByTab>({
    all: initialData?.items,
    students: [],
    educators: [],
  });

  const [tabPage, setTabPage] = useState<PageByTab>({
    all: 1,
    students: 0,
    educators: 0,
  });

  const loadMore = async () => {
    const nextPage = tabPage[activeTab] + 1;

    let role: "STUDENT" | "EDUCATOR" | null = null;

    if (activeTab === "students") {
      role = "STUDENT";
    } else if (activeTab === "educators") {
      role = "EDUCATOR";
    }

    const res = await getUsersAction({
      filter: {
        page: nextPage,
        limit: DEFAULT_PAGINATION?.LIMIT,
        role,
        search: null,
        sortOrder: "DESC",
      },
    });

    setTabUsers((prev) => {
      const merged = [...prev[activeTab], ...res.users.items];
      const unique = Array.from(
        new Map(merged?.map((u) => [u?.id, u]))?.values(),
      );
      return {
        ...prev,
        [activeTab]: unique,
      };
    });

    setTabPage((prev) => ({
      ...prev,
      [activeTab]: nextPage,
    }));
  };

  const counts = {
    all: initialData?.totalUsers,
    students: initialData?.totalStudents,
    educators: initialData?.totalEducators,
  };

  const fetchUsers = async ({
    tab,
    page = 1,
    append = false,
  }: {
    tab: TabType;
    page?: number;
    append?: boolean;
  }) => {
    let role: "STUDENT" | "EDUCATOR" | null = null;

    if (activeTab === "students") {
      role = "STUDENT";
    } else if (activeTab === "educators") {
      role = "EDUCATOR";
    }

    const res = await getUsersAction({
      filter: {
        page,
        limit: DEFAULT_PAGINATION?.LIMIT,
        role,
        search: search || null,
        sortOrder: "DESC",
      },
    });

    setTabUsers((prev) => {
      const newItems = res?.users?.items ?? [];

      const users = append ? [...prev[tab], ...newItems] : newItems;

      const unique = Array.from(new Map(users.map((u) => [u.id, u])).values());

      return {
        ...prev,
        [tab]: unique,
      };
    });

    setTabPage((prev) => ({
      ...prev,
      [tab]: page,
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <PageHeader
            title="User Management"
            description="Manage all platform users"
          />
          <Button>Add New User</Button>
        </div>

        <AdminSearch
          value={search}
          onChange={(value) => {
            setSearch(value);
            fetchUsers({ tab: activeTab, page: 1 });
          }}
        />

        <Tabs
          value={activeTab}
          onValueChange={(v) => {
            const tab = v as TabType;
            setActiveTab(tab);
            fetchUsers({ tab, page: 1 });
          }}
        >
          <TabsList>
            <TabsTrigger value="all">All Users ({counts?.all})</TabsTrigger>
            <TabsTrigger value="students">
              Students ({counts?.students})
            </TabsTrigger>
            <TabsTrigger value="educators">
              Educators ({counts?.educators})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <AllUsersTab users={tabUsers?.all} />
          </TabsContent>

          <TabsContent value="students">
            <StudentUsersTab users={tabUsers?.students} />
          </TabsContent>

          <TabsContent value="educators">
            <EducatorUsersTab users={tabUsers?.educators} />
          </TabsContent>
        </Tabs>

        {tabUsers[activeTab]?.length < counts[activeTab] && (
          <div className="text-center">
            <Button onClick={loadMore}>Load More</Button>
          </div>
        )}
      </div>
    </div>
  );
}
