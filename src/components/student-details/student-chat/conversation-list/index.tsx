"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type Conversation = {
  id: string
  participantName: string
  avatar?: string
  lastMessage: string
  lastMessageTime: string
  unread: number
}

type Props = {
  conversations: Conversation[]
  selectedConversationId: string
  onSelect: (id: string) => void
}

export function ConversationList({
  conversations,
  selectedConversationId,
  onSelect,
}: Readonly<Props>) {
  return (
    <Card className="md:col-span-1">
      <CardHeader>
        <CardTitle>Conversations</CardTitle>
      </CardHeader>

      <CardContent className="space-y-2 p-0">
        {conversations.map((conv) => (
          <button
            key={conv?.id}
            onClick={() => onSelect(conv?.id)}
            className={`w-full p-4 text-left hover:bg-muted transition-colors ${
              selectedConversationId === conv?.id ? "bg-muted" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              <img
                src={conv?.avatar || "/placeholder.svg"}
                alt={conv?.participantName}
                className="w-10 h-10 rounded-full"
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="font-medium truncate">{conv?.participantName}</p>

                  {conv?.unread > 0 && (
                    <Badge variant="default">{conv?.unread}</Badge>
                  )}
                </div>

                <p className="text-sm text-muted-foreground truncate">
                  {conv?.lastMessage}
                </p>

                <p className="text-xs text-muted-foreground mt-1">
                  {conv?.lastMessageTime}
                </p>
              </div>
            </div>
          </button>
        ))}
      </CardContent>
    </Card>
  )
}
