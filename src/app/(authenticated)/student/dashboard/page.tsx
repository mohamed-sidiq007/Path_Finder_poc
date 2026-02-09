
"use server";

import StudentDashboard from "@/components/student-details/student-dashboard";
import { getStudentDashboardAction } from "@/utils/graphql/dashboard/action";
import { getSessionsAction } from "@/utils/graphql/sessions/action";
import { cookies } from "next/headers";
import { DEFAULT_PAGINATION, STORAGE_KEYS } from "@/utils/constant";
import type { StudentDashboardData } from "@/types/dashboard";
import { Session } from "@/types/sessions";
import { getUserAction } from "@/utils/graphql/users/action";
import { User } from "@/types/users";



const StudentDashboardPage = async () => {
  const cookieStore = await cookies();
  const userCookie = cookieStore.get(STORAGE_KEYS.USER)?.value;

  let dashboardRes: any = null;
  let userId: string | null = null;

  // UUID regex for strict validation
  
  const uuidRegex =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  if (userCookie) {
    try {
      const parsedUser = JSON.parse(userCookie);
      if (parsedUser?.id && uuidRegex.test(parsedUser.id)) {
        userId = parsedUser.id;
        dashboardRes = await getStudentDashboardAction({ userId });
      } else {
        console.warn("Invalid or missing UUID in cookie:", parsedUser?.id);
      }
    } catch (err) {
      console.error("Failed to parse user cookie:", err);
    } 
  }
  
    let users: User | null = null;
  
  if (userCookie) {
    const parsedUser = JSON.parse(userCookie);
    if (parsedUser?.id) {
      users = await getUserAction(parsedUser.id);
    }
  }

  const dashboardData: StudentDashboardData =
    dashboardRes?.getStudentDashboard || {
      completedSessions: 0,
      tokenBalance: 0,
      upcomingSessions: 0,
    };

  let upcomingSessions: Session[] = [];
  try {
    const sessionRes = await getSessionsAction({
      input: {
        limit: DEFAULT_PAGINATION?.LIMIT,
        page: DEFAULT_PAGINATION?.PAGE,
        filter: "UPCOMING",
      },
    });
    upcomingSessions = sessionRes?.getSessions?.sessions || [];
  } catch (err) {
    console.error("Failed to fetch upcoming sessions:", err);
  }

  

  return (
    <StudentDashboard
      dashboardData={dashboardData}
      upcomingSessions={upcomingSessions}
      users={users}
    />

  );
};

export default StudentDashboardPage;
