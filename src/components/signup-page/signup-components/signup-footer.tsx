"use client";

import Link from "next/link";

export function SignupFooter() {
  return (
    <div className="text-center text-sm">
      Already have an account?{" "}
      <Link href="/login" className="text-primary hover:underline">
        Sign in
      </Link>
    </div>
  );
}
