import EducatorDashboard from "@/components/educator-details/educator-dashboard";
import { EducatorDashboardData } from "@/types/dashboard";
import { Session } from "@/types/sessions";
import { User } from "@/types/users";
import { DEFAULT_PAGINATION, STORAGE_KEYS } from "@/utils/constant";
import { getAvailability } from "@/utils/graphql/availability/action";
import { getEducatorDashboardAction } from "@/utils/graphql/dashboard/action";
import { getSessionsAction } from "@/utils/graphql/sessions/action";
import { getUserAction } from "@/utils/graphql/users/action";
import { cookies } from "next/headers";

const EducatorDashboardpage = async () => {
  const cookieStore = await cookies();
  const user = cookieStore.get(STORAGE_KEYS.USER)?.value;
  const userId = JSON.parse(user || "{}")?.id;

  const dashboardRes = await getEducatorDashboardAction({ userId });

  const dashboardData: EducatorDashboardData =
    dashboardRes?.getEducatorDashboard || {
      activeStudents: 0,
      averageRating: 0,
      sessionsThisWeek: 0,
      totalEarnings: 0,
    };

  const sessionRes = await getSessionsAction({
    input: {
      limit: DEFAULT_PAGINATION?.LIMIT,
      page: DEFAULT_PAGINATION?.PAGE,
      filter: "UPCOMING",
    },
  });

      let users: User | null = null;
    
    if (user) {
      const parsedUser = JSON.parse(user);
      if (parsedUser?.id) {
        users = await getUserAction(parsedUser.id);
      }
    }

  const availabilityRes = await getAvailability();
  const availability = availabilityRes?.GetEducatorAvailability ?? null;

  const upcomingSessions: Session[] = sessionRes?.getSessions?.sessions || [];

  return (
    <EducatorDashboard
      dashboardData={dashboardData}
      upcomingSessions={upcomingSessions}
      availability={availability}
      users={users}

    />
  );
};

export default EducatorDashboardpage;
