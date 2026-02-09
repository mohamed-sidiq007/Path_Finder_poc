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


export default function EducatorUsersTab({ users }: Props) {
  return (
    <Card>
      <CardHeaderComponent
        title="Educators"
        description="All registered educators"
      />

      <CardContent>
        <div className="space-y-3">
          {users.map((user) => (
            <div key={user?.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <img
                  src={user?.avatar_path || "/educator-woman.jpg"}
                  alt={user?.first_name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-medium">{user?.first_name}{user?.last_name}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Badge variant="default" className="capitalize">
                      {user?.role}
                    </Badge>
                    <span>•</span>
                    <span>
                      Joined {new Date(user?.created_at)?.toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant={user?.active_status === true ? "secondary" : "default"}>
                  {user?.active_status === true ? "Active" : "Inactive"} 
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
