// earnings-history.tsx
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import CardHeaderComponent from "@/components/ui/header-card"

type Earning = {
  id: string
  studentName: string
  date: string
  amount: number
  status: string
}

type Props = {
  earnings: Earning[]
}

export function EarningsHistory({ earnings }: Readonly<Props>) {
  return (
    <Card>
      <CardHeaderComponent
        title="Earnings History"
        description="Your session earnings and payouts"
      />

      <CardContent>
        <div className="space-y-3">
          {earnings?.map((earning) => (
            <div
              key={earning?.id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              <div className="space-y-1">
                <p className="font-medium">
                  Session with {earning?.studentName}
                </p>
                <p className="text-sm text-muted-foreground">
                  {new Date(earning?.date).toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>

              <div className="text-right">
                <p className="text-lg font-semibold">${earning?.amount}</p>
                <Badge
                  variant={earning?.status === "paid" ? "default" : "secondary"}
                >
                  {earning?.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
