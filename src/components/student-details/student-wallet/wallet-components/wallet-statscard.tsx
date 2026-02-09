"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { WalletSummaryResponse } from "@/types/wallet"
import { ArrowDownRight, ArrowUpRight, RefreshCw } from "lucide-react"



type Props = Readonly<{
  transactions: WalletSummaryResponse
}>;

export function WalletStatsCard({ transactions }: Props) {

  return (
    <div className="grid gap-4 md:grid-cols-3">
      
      {/* Total Purchased */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">
            Total Purchased
          </CardTitle>
          <ArrowDownRight className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{transactions?.getStudentWalletSummary?.totalPurchased} Tokens</div>
        </CardContent>
      </Card>

      {/* Total Spent */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">
            Total Spent
          </CardTitle>
          <ArrowUpRight className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{transactions?.getStudentWalletSummary?.totalSpent} Tokens</div>
         
        </CardContent>
      </Card>

      {/* Refunds */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">
            Refunds
          </CardTitle>
          <RefreshCw className="h-4 w-4 text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{transactions?.getStudentWalletSummary?.totalRefunded} Tokens</div>
          
        </CardContent>
      </Card>
    </div>
  )
}
