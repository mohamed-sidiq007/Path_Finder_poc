// payout-information.tsx
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import CardHeaderComponent from "@/components/ui/header-card"

type Props = {
  pendingEarnings: number
}

export function PayoutInformation({ pendingEarnings }: Readonly<Props>) {
  return (
    <Card>
      <CardHeaderComponent
        title="Payout Information"
        description="How and when you get paid"
      />

      <CardContent className="space-y-4">
        <div className="p-4 bg-muted rounded-lg space-y-2">
          <p className="font-medium">Next Payout</p>
          <p className="text-2xl font-bold">${pendingEarnings}</p>
          <p className="text-sm text-muted-foreground">
            Scheduled for end of month
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="text-muted-foreground">
            <strong>Payment Method:</strong> Bank Transfer
          </p>
          <p className="text-muted-foreground">
            <strong>Account:</strong> ****1234
          </p>
          <Button variant="outline" size="sm">
            Update Payment Method
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
