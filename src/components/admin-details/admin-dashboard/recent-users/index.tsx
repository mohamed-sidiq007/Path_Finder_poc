import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import CardHeaderComponent from "@/components/ui/header-card"
import { AdminUser } from "@/types/dashboard"


type Props = {
recentData:AdminUser[]
}


export function RecentUsers({ recentData }: Readonly<Props>) {
  return (
    <Card>
      <CardHeaderComponent
        title="Recent Users"
        description="Newly registered users"
      />

      <CardContent className="space-y-4">
        {recentData?.slice(0,3)?.map((user) => (
          <div
            key={user?.id}
            className="flex items-center justify-between p-4 border rounded-lg"
          >
            <div className="space-y-1">
              <p className="font-medium">{user?.first_name}{user?.last_name} </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Badge variant="secondary" className="capitalize">
                  {user?.role}
                </Badge>
                <span>•</span>
                <span>{new Date(user?.created_at)?.toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}

        <Button className="w-full" asChild>
          <Link href="/admin/users">View All Users</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
