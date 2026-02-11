

import AdminDashboard from '@/components/admin-details/admin-dashboard'
import { AdminDashboardData, AdminUser } from '@/types/dashboard';
import { User } from '@/types/users';
import { STORAGE_KEYS } from '@/utils/constant';
import { getAdminDashboardAction } from '@/utils/graphql/dashboard/action';
import { getUserAction } from '@/utils/graphql/users/action';
import { cookies } from 'next/headers';

const AdminDashboardpage = async () => {
  const cookieStore = await cookies();
  const user = cookieStore?.get(STORAGE_KEYS?.USER)?.value;
  const userId = JSON.parse(user || "{}")?.id;

  const dashboardRes = await getAdminDashboardAction({ userId });

  const dashboardData: AdminDashboardData =
    dashboardRes?.getAdminDashboard || {
      users: [],
      activeSessions: 0,
      growthRate: 0,
      revenue: 0,
      totalusers: 0,
    };

          let users: User | null = null;
        
        if (user) {
          const parsedUser = JSON.parse(user);
          if (parsedUser?.id) {
            users = await getUserAction(parsedUser.id);
          }
        }

  const recentData: AdminUser[] = dashboardData?.users;

  return (
    <AdminDashboard
      dashboardData={dashboardData}
      recentData={recentData}
      users={users}

    />
  );
};

export default AdminDashboardpage;
