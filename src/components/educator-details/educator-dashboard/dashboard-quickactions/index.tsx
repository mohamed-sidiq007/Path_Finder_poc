"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import CardHeaderComponent from "@/components/ui/header-card"
import { Calendar, MessageSquare, Clock, DollarSign } from "lucide-react"
import Link from "next/link"

export function EducatorQuickActions() {
  return (
    <Card>
      <CardHeaderComponent
        title="Quick Actions"
        description="Common tasks and tools"
      />

      <CardContent>
        <div className="grid gap-4 md:grid-cols-4">
          <Button variant="outline" className="h-24 flex-col gap-2" asChild>
            <Link href="/educator/sessions">
              <Calendar className="w-6 h-6" />
              View Schedule
            </Link>
          </Button>

          <Button variant="outline" className="h-24 flex-col gap-2" asChild>
            <Link href="/educator/chat">
              <MessageSquare className="w-6 h-6" />
              Message Students
            </Link>
          </Button>

          <Button variant="outline" className="h-24 flex-col gap-2" asChild>
            <Link href="/educator/availability">
              <Clock className="w-6 h-6" />
              Set Availability
            </Link>
          </Button>

          <Button variant="outline" className="h-24 flex-col gap-2" asChild>
            <Link href="/educator/earnings">
              <DollarSign className="w-6 h-6" />
              View Earnings
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
