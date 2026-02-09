"use client";

import type React from "react";
import { useState, useRef, useReducer } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import type { UserRole } from "@/lib/types";
import SimpleReactValidator from "simple-react-validator";
import { SignupHeader } from "./signup-components/signup-header";
import { SignupBody } from "./signup-components/signup-body";
import { SignupFooter } from "./signup-components/signup-footer";
import { signUpMutation } from "@/utils/graphql/auth/action";

export type SignupForm = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  active_status: boolean;
  role: UserRole;
  platform: string;
  timezone: string;
};


export default function SignupPage() {
  const defaultValue: SignupForm = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    active_status: true,
    role: "student",
    platform: "WEB",
    timezone: "PST",
  };
  const [form, setForm] = useState<SignupForm>(defaultValue);
  const [isLoading, setIsLoading] = useState(false);
  const [_, forceUpdate] = useReducer( x => x + 1 ,0);
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();
  const { toast } = useToast();

  const validator = useRef(
    new SimpleReactValidator({
      autoForceUpdate: {forceUpdate},
    })
  );

  const handlePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e?.target?.name]: e?.target?.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validator?.current?.allValid()) {
      validator?.current?.showMessages();
      return;
    }

    setIsLoading(true);

    try {
      const res = await signUpMutation({
        input: {
          firstName: form?.firstName,
          lastName: form?.lastName,
          email: form?.email,
          password: form?.password,
          active_status: form?.active_status,
          role: "STUDENT",
          platform: "WEB",
          timezone: form?.timezone,
        },
      });
      if (res?.signUp?.success) {
        toast({ description: res?.signUp?.message });
        router.push("/login");
      } else {
        toast({
          variant: "destructive",
          title: "Signup failed",
          description: res.signUp.message,
        });
      }
    } catch (err: any) {
      console.log("Error",err)
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <SignupHeader />

        <CardContent className="space-y-4">
          <SignupBody
            formData={form}
            isLoading={isLoading}
            handleChange={handleChange}
            onSubmit={handleSubmit}
            validator={validator?.current}
            showPassword={showPassword}
            handlePassword={handlePassword}
            forceUpdate={forceUpdate}
          />
          <SignupFooter />
        </CardContent>
      </Card>
    </div>
  );
}
