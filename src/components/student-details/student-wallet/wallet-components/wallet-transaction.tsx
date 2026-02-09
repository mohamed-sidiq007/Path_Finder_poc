"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CardHeaderComponent from "@/components/ui/header-card";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { WalletTransaction } from "@/types/wallet";
import { DEFAULT_PAGINATION } from "@/utils/constant";
import { getTransactionHistory } from "@/utils/graphql/wallet/action";
import { Badge } from "@/components/ui/badge";

type Props = Readonly<{
  transaction: WalletTransaction[];
  total: number;
}>;

export function WalletTransactions({
  transaction,
  total,
}: Props) {
  const [transactions, setTransactions] = useState(transaction);
  const [page, setPage] = useState<number>(DEFAULT_PAGINATION?.PAGE);
  const [loading, setLoading] = useState(false);

  const hasMore = transactions?.length < total;

  const handleLoadMore = async () => {
    try {
      setLoading(true);
      const nextPage = page + 1;

      const res = await getTransactionHistory({
        page: nextPage,
        limit: DEFAULT_PAGINATION.LIMIT,
      });

      const newTxns = res?.getStudentTransactionHistory?.transactions ?? [];

      setTransactions((prev) => [...prev, ...newTxns]);
      setPage(nextPage);
    } finally {
      setLoading(false);
    }
  };

  if (transactions?.length === 0) {
    return <p className="text-center text-sm">No transactions found</p>;
  }

  return (
    <Card>
      <CardHeaderComponent
        title="Transaction History"
        description="Your recent token activity"
      />

      <CardContent className="space-y-3">
        {transactions?.map((tx) => (
          <div
              key={tx?.id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              {/* Left section */}
              <div className="flex items-center gap-4">
                <div className={"w-10 h-10 rounded-full flex items-center justify-center"}>
            
                  {tx?.transaction_type === "REFUND" && (
                    <RefreshCw className="w-5 h-5 text-blue-500" />
                  )}
                  {tx?.transaction_type === "SESSION" && (
                    <ArrowUpRight className="w-5 h-5 text-red-500" />
                  )}
                </div>

                <div>
                  <p className="font-medium">{tx?.transaction_type === "REFUND" ? 'Token Refunded' : 'Token spent on Session'}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(tx?.created_at).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Right section */}
              <div className="text-right">
                <p
                  className={`text-lg font-semibold ${
                    tx?.transaction_type === "REFUND" ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {tx?.transaction_type  === "REFUND" ? "+": "-" }
                  {tx?.amount} tokens
                </p>
                <Badge variant="secondary">
                  Completed
                </Badge>
              </div>
            </div>
        ))}

        {hasMore && (
          <div className="flex justify-center pt-4">
            <Button onClick={handleLoadMore} disabled={loading}>
              {loading ? "Loading..." : "Load more"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}