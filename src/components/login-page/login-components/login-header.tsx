"use client"

import { CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export function LoginHeader() {
  return (
    <CardHeader className="space-y-1">
      <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
      <CardDescription>
        Sign in to your Pathfinder account
      </CardDescription>
    </CardHeader>
  )
}