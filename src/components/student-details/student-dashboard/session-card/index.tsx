"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CardHeaderComponent from "@/components/ui/header-card";
import UpcomingSessionItem from "./session-item";
import { Session } from "@/types/sessions";

type Props = Readonly<{
  sessions: Session[]
}>

function UpcomingSessionsCard({ sessions }: Props) {
  return (
    <Card>
      <CardHeaderComponent
        title="Upcoming Sessions"
        description="Your scheduled counseling sessions"
      />

      <CardContent className="space-y-4">
        {sessions?.length > 0 ? (
          <>
            {sessions?.map((session) => (
              <UpcomingSessionItem key={session?.id} session={session} />
            ))}

            <Button className="w-full" asChild>
              <Link href="/student/sessions">View All Sessions</Link>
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
  );
}

export default UpcomingSessionsCard;
