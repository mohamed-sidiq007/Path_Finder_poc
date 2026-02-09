"use client"

import { Button } from "@/components/ui/button"

type Message = {
  id: string
  from: string
  message: string
  time: string
}

type RecentMessageItemProps = {
  message: Message
}

function RecentMessageItem({ message }: RecentMessageItemProps) {
  return (
    <div className="flex items-start justify-between p-4 border rounded-lg">
      <div className="space-y-1">
        <p className="font-medium">{message.from}</p>
        <p className="text-sm text-muted-foreground">{message.message}</p>
        <p className="text-xs text-muted-foreground">{message.time}</p>
      </div>

      <Button size="sm" variant="outline">
        Reply
      </Button>
    </div>
  )
}

export default RecentMessageItem
