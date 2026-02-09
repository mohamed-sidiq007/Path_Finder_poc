"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Send } from "lucide-react"

type Props = {
  value: string
  onChange: (value: string) => void
  onSend: () => void
}

export function ChatFooter({ value, onChange, onSend }: Readonly<Props>) {
  return (
    <div className="border-t p-4">
      <div className="flex gap-2">
        <Input
          placeholder="Type your message..."
          value={value}
          onChange={(e) => onChange(e?.target?.value)}
          onKeyDown={(e) => e.key === "Enter" && onSend()}
        />
        <Button size="icon" onClick={onSend}>
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
