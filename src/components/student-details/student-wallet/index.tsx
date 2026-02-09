"use client";

import { PageHeader } from "@/components/ui/welcome-card";
import { WalletBalanceCard } from "./wallet-components/wallet-balancecard";
import { WalletStatsCard } from "./wallet-components/wallet-statscard";
import { WalletTransactions } from "./wallet-components/wallet-transaction";
import type { StudentDashboardData } from "@/types/dashboard";
import { WalletSummaryResponse, WalletTransaction } from "@/types/wallet";

interface StudentDashboardProps {
  walletBalance: StudentDashboardData;
  WalletStats: WalletSummaryResponse;
  walletTrans: {
    total: number;
    transactions: WalletTransaction[];
  };
}

export default function StudentWallet({
  walletBalance,
  WalletStats,
  walletTrans,
}: Readonly<StudentDashboardProps>) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <PageHeader
            title="My Wallet"
            description="Manage your tokens and transactions"
          />

          <WalletBalanceCard walletBalance={walletBalance} />

          <WalletStatsCard transactions={WalletStats} />

          <WalletTransactions transaction={walletTrans.transactions} total={walletTrans.total} />

        </div>
      </div>
    </div>
  );
}
