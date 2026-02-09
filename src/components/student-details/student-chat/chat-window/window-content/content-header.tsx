"use client"

import { CardHeader, CardTitle } from "@/components/ui/card"

type Props = {
  name?: string
  role?: string
  avatar?: string
}

export function ChatHeader({ name, role, avatar }: Readonly<Props>) {
  return (
    <CardHeader className="border-b">
      <div className="flex items-center gap-3">
        <img
          src={avatar || "/placeholder.svg"}
          alt={name}
          className="w-10 h-10 rounded-full"
        />
        <div>
          <CardTitle>{name}</CardTitle>
          <p className="text-sm text-muted-foreground capitalize">
            {role}
          </p>
        </div>
      </div>
    </CardHeader>
  )
}
