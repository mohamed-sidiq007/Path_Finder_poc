// recent-transactions.tsx
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import CardHeaderComponent from "@/components/ui/header-card"

type Transaction = {
  id: string
  userName: string
  type: string
  date: string
  time: string
  amount: number
  status: string
}

type Props = {
  transactions: Transaction[]
}

export function RecentTransactions({ transactions }: Props) {
  return (
    <Card>
      <CardHeaderComponent
        title="Recent Transactions"
        description="Latest payment activity"
      />

      <CardContent className="space-y-4">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between p-4 border rounded-lg"
          >
            <div className="space-y-1">
              <p className="font-medium">{transaction.userName}</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{transaction.type}</span>
                <span>•</span>
                <span>
                  {transaction.date} at {transaction.time}
                </span>
              </div>
            </div>

            <div className="text-right">
              <p className="font-medium">${transaction.amount}</p>
              <Badge
                variant={
                  transaction.status === "completed"
                    ? "default"
                    : "secondary"
                }
              >
                {transaction.status}
              </Badge>
            </div>
          </div>
        ))}

        <Button className="w-full" asChild>
          <Link href="/admin/payments">View All Transactions</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
