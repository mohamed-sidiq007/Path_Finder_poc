
"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import CardHeaderComponent from "@/components/ui/header-card"
import { MoreVertical } from "lucide-react"
import { User } from "@/types/users"

type Props = Readonly<{
  users: User[]
}>

export default function AllUsersTab({ users }: Props) {
  return (
    <Card>
      <CardHeaderComponent
        title="All Users"
        description="Complete list of platform users"
      />

      <CardContent>
        <div className="space-y-3">
          {users?.map((user) => (
            <div
              key={user?.id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              <div className="flex items-center gap-4">
                <img
                  src={user?.role === "STUDENT" ? "/student-boy.png" : "/educator-woman.jpg" }
                  alt={user?.first_name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-medium">
                    {user?.first_name} {user?.last_name}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Badge variant={user.role === "EDUCATOR" ? "default" : "secondary"} className="capitalize">{user?.role}</Badge>
                    <span>•</span>
                    <span>
                      Joined {new Date(user?.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant={user?.active_status ? "secondary" : "default"}>
                  {user?.active_status ? "Active" : "Inactive"}
                </Badge>
                <Button size="sm" variant="ghost">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}