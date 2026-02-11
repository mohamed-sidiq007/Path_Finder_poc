

import StudentSessions from "@/components/student-details/student-sessions";
import { GetMySessionsResponse, Session } from "@/types/sessions";
import { getSessionsAction } from "@/utils/graphql/sessions/action";

const SESSION_TYPES = [
  "UPCOMING",
  "COMPLETED",
  "CANCELLED",
  "EXPIRED",
] as const;

const StudentSessionPage = async () => {
  // Fetch all session types in parallel
  const results = await Promise.all(
    SESSION_TYPES.map((type) =>
      getSessionsAction({ input: { page: 1, limit: 10, filter: type } }),
    ),
  );

  const initialSessions = {} as Record<(typeof SESSION_TYPES)[number], Session[]>;
  const counts = {} as Record<(typeof SESSION_TYPES)[number], number>;

  const getCountByType = (type: (typeof SESSION_TYPES)[number], res: GetMySessionsResponse["getSessions"]) => {
    switch (type) {
      case "UPCOMING":
        return res?.upcomingCount ?? 0;
      case "COMPLETED":
        return res?.completedCount ?? 0;
      case "CANCELLED":
        return res?.canceledCount ?? 0;
      case "EXPIRED":
        return res?.expiredCount ?? 0;
      default:
        return 0;
    }
  };

  SESSION_TYPES.forEach((type, index) => {
    const res = results[index]?.getSessions;
    initialSessions[type] = res?.sessions ?? [];
    counts[type] = getCountByType(type, res);
  });

  return <StudentSessions initialSessions={initialSessions} counts={counts} />;
};

export default StudentSessionPage;
