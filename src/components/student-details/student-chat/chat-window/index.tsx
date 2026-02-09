"use client"

import { Card} from "@/components/ui/card"
import { ChatHeader } from "./window-content/content-header"
import { ChatMessages } from "./window-content/content-message"
import { ChatFooter } from "./window-content/content-footer"

type Message = {
  id: string
  content: string
  timestamp: string
  isOwn: boolean
}

type Conversation = {
  participantName: string
  participantRole: string
  avatar?: string
}

type Props = {
  conversation?: Conversation
  messages: Message[]
  messageInput: string
  onMessageChange: (value: string) => void
  onSend: () => void
}

export function ChatWindow({
  conversation,
  messages,
  messageInput,
  onMessageChange,
  onSend,
}: Readonly<Props>) {
  return (
    <Card className="md:col-span-2 flex flex-col">
        
      <ChatHeader
        name={conversation?.participantName}
        role={conversation?.participantRole}
        avatar={conversation?.avatar}
      />

      <ChatMessages messages={messages} />

      <ChatFooter
        value={messageInput}
        onChange={onMessageChange}
        onSend={onSend}
      />
    </Card>
  )
}
