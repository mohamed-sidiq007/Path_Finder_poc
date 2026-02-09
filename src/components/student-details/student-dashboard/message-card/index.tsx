"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import CardHeaderComponent from "@/components/ui/header-card"
import RecentMessageItem from "./message-item"

type Message = {
  id: string
  from: string
  message: string
  time: string
}

type RecentMessagesCardProps = Readonly<{
  messages: Message[]
}>

export function RecentMessagesCard({ messages }: RecentMessagesCardProps) {
  return (
    <Card>
      <CardHeaderComponent
        title="Recent Messages"
        description="Latest conversations with educators"
      />

      <CardContent className="space-y-4">
        {messages.map((msg) => (
          <RecentMessageItem
            key={msg.id}
            message={msg}
          />
        ))}

        <Button className="w-full" asChild>
          <Link href="/student/chat">Open Chat</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
