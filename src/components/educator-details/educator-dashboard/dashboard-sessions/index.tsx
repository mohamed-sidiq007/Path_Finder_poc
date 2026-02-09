"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import CardHeaderComponent from "@/components/ui/header-card"
import { Calendar, Clock } from "lucide-react"
import Link from "next/link"
import { Session } from "@/types/sessions"


type Props = {
  upcomingSessions: Session[]
}

export function EducatorUpcomingSessions({ upcomingSessions }: Readonly<Props>) {
  return (
    <Card>
      <CardHeaderComponent
        title="Upcoming Sessions"
        description="Your scheduled counseling sessions"
      />

      <CardContent className="space-y-4">
        {upcomingSessions?.length > 0 ? (
          <>
           {upcomingSessions?.map((session) => (
          <div
            key={session?.id}
            className="flex items-start justify-between p-4 border rounded-lg"
          >
            <div className="space-y-1">
              <p className="font-medium">{session?.title}</p>
              <p className="text-sm text-muted-foreground">
                {session?.student?.first_name}{session?.student?.last_name}
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(session?.createdAt)?.toLocaleDateString()} at {session?.duration_min}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {session?.durationMin} min
                </span>
              </div>
            </div>
            <Button size="sm" variant="outline">
              View
            </Button>
          </div>
        ))}

        <Button className="w-full" asChild>
          <Link href="/educator/sessions">View All Sessions</Link>
        </Button>
          </>
        ) : (
          <>
          <p className="py-6 text-center text-sm text-muted-foreground">
              No upcoming sessions
            </p>

            <Button className="w-full" disabled>
              No Sessions
            </Button>
          </>
        )}
       
      </CardContent>
    </Card>
  )
}
