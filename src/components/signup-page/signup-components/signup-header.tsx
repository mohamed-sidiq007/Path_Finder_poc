"use client";

import {
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export function SignupHeader() {
  return (
    <CardHeader className="space-y-1">
      <CardTitle className="text-2xl font-bold">
        Create an account
      </CardTitle>
      <CardDescription>
        Get started with Pathfinder today
      </CardDescription>
    </CardHeader>
  );
}
