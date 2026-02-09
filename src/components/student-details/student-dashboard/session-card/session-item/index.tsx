"use client";

import { Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Session } from "@/types/sessions";

type Props = {
  session: Session;
};

function UpcomingSessionItem({ session }: Props) {
  return (
    <div className="flex items-start justify-between p-4 border rounded-lg">
      
        <div className="space-y-1">
          <p className="font-medium">{session.title}</p>
          <p className="text-sm text-muted-foreground">
            {session.educator.first_name}{session.educator.last_name}
          </p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {new Date(session.createdAt).toLocaleDateString()} at {session.durationMin}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {session.duration_min} min
            </span>
          </div>
        </div>
      

      <Button size="sm" variant="outline">
        View
      </Button>
    </div>
  );
}

export default UpcomingSessionItem;
