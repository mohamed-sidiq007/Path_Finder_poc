import StudentWallet from "@/components/student-details/student-wallet";
import { cookies } from "next/headers";
import { STORAGE_KEYS, DEFAULT_PAGINATION } from "@/utils/constant";
import type { StudentDashboardData } from "@/types/dashboard";
import { getStudentDashboardAction } from "@/utils/graphql/dashboard/action";
import {
  getTransactionHistory,
  getWalletSummary,
} from "@/utils/graphql/wallet/action";
import { WalletSummaryResponse } from "@/types/wallet";

const StudentWalletpage = async () => {
  const cookieStore = await cookies();
  const user = cookieStore.get(STORAGE_KEYS.USER)?.value;
  const userId = JSON.parse(user || "{}")?.id;

  const dashboardRes = await getStudentDashboardAction({
    userId: userId || "",
  });

  const walletBalance: StudentDashboardData =
    dashboardRes?.getStudentDashboard || {
      tokenBalance: 0,
    };

  const WalletStatsRes = await getWalletSummary();  

  const WalletStats: WalletSummaryResponse = WalletStatsRes ?? {
    getStudentWalletSummary: {
      purchaseCount: 0,
      refundCount: 0,
      sessionsCount: 0,
    },
  };

  const TransactionRes = await getTransactionHistory({
    page: DEFAULT_PAGINATION?.PAGE,
    limit: DEFAULT_PAGINATION?.LIMIT,
  });

  const walletTrans = TransactionRes?.getStudentTransactionHistory;

  return (
    <StudentWallet
      walletBalance={walletBalance}
      WalletStats={WalletStats}
      walletTrans={walletTrans}
    />
  );
};

export default StudentWalletpage;
