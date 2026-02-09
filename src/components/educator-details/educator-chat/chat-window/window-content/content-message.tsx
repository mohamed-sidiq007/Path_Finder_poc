"use client"

import { CardContent } from "@/components/ui/card"

type Message = {
  id: string
  content: string
  timestamp: string
  isOwn: boolean
}

type Props = {
  messages: Message[]
}

export function ChatMessages({ messages }: Readonly<Props>) {
  return (
    <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.map((message) => (
        <div
          key={message?.id}
          className={`flex ${
            message?.isOwn ? "justify-end" : "justify-start"
          }`}
        >
          <div
            className={`max-w-[70%] rounded-lg p-3 ${
              message?.isOwn
                ? "bg-primary text-primary-foreground"
                : "bg-muted"
            }`}
          >
            <p className="text-sm">{message?.content}</p>
            <p
              className={`text-xs mt-1 ${
                message?.isOwn
                  ? "text-primary-foreground/70"
                  : "text-muted-foreground"
              }`}
            >
              {new Date(message?.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>
      ))}
    </CardContent>
  )
}
