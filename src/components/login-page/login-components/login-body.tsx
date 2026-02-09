"use client";

import type React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import { loginForm } from "..";
import Link from "next/link";

type LoginBodyProps = Readonly<{
  isLoading: boolean;
  form: loginForm;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  handlePassword: () => void;
  showPassword: boolean;
}>;

export function LoginBody({
  form,
  isLoading,
  handleChange,
  onSubmit,
  showPassword,
  handlePassword,
}: LoginBodyProps) {
  return (
    <div className="space-y-4">
      {/* Email Login */}
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form?.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative w-full">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="••••••••"
              value={form?.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              onClick={handlePassword}
              className=" absolute right-3 top-1/2 -translate-y-1/2
             text-muted-foreground
             hover:text-foreground
             focus:outline-none "
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="text-right">
          <Link
            href="/forgot-password"
            className="text-sm text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </div>
  );
}
