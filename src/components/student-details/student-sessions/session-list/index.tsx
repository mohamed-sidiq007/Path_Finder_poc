"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, User, LucideAward } from "lucide-react";

type UISession = {
  id: string;
  title: string;
  educatorName: string;
  status: string;
  date: string;
  duration: number;
  notes: string;
  specialization?: string;
  startTime: string;
};

interface SessionsListProps {
  sessions: UISession[];
}

export function SessionsList({ sessions }: Readonly<SessionsListProps>) {
  if (!sessions.length) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">No sessions found</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {sessions?.map((session) => (
        <Card key={session?.id} className="m-6">
          <CardContent className="p-6 ">
            <div className="flex items-start justify-between">
              <div className="space-y-3 flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">
                      {session?.title || "Counselling Session"}
                    </h3>
                    <p className="text-muted-foreground flex items-center gap-2 mt-1">
                      <User className="w-4 h-4" />
                      {session?.educatorName}{" "}
                      <LucideAward className="w-4 h-4" /> Specialization :
                      {session?.specialization}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {new Date(session?.date).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {session?.startTime} - ({session?.duration} min)
                  </span>
                </div>

                <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                  {session?.notes}
                </p>
              </div>

              <div className="flex flex-col gap-2 ml-4">
                <Button size="sm" variant="outline">
                  View Notes
                </Button>
                <Button size="sm" variant="outline">
                  Book Again
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
