// admin-quick-actions.tsx
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, DollarSign, TrendingUp, Calendar } from "lucide-react"
import Link from "next/link"
import CardHeaderComponent from "@/components/ui/header-card"

export function AdminQuickActions() {
  return (
    <Card>
      <CardHeaderComponent
        title="Quick Actions"
        description="Common administrative tasks"
      />

      <CardContent>
        <div className="grid gap-4 md:grid-cols-4">
          <Button variant="outline" className="h-24 flex-col gap-2" asChild>
            <Link href="/admin/users">
              <Users className="w-6 h-6" />
              Manage Users
            </Link>
          </Button>

          <Button variant="outline" className="h-24 flex-col gap-2" asChild>
            <Link href="/admin/payments">
              <DollarSign className="w-6 h-6" />
              View Payments
            </Link>
          </Button>

          <Button variant="outline" className="h-24 flex-col gap-2" asChild>
            <Link href="/admin/analytics">
              <TrendingUp className="w-6 h-6" />
              Analytics
            </Link>
          </Button>

          <Button variant="outline" className="h-24 flex-col gap-2" asChild>
            <Link href="/admin/settings">
              <Calendar className="w-6 h-6" />
              Settings
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
