"use client"

import Link from "next/link"

export function LoginFooter() {
  return (
    <div className="text-center text-sm">
      {"Don't have an account? "}
      <Link href="/signup" className="text-primary hover:underline">
        Sign up
      </Link>
    </div>
  )
}
