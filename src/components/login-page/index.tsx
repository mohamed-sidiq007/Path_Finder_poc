"use client";

import type React from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { LoginHeader } from "./login-components/login-header";
import { LoginFooter } from "./login-components/login-footer";
import { LoginBody } from "./login-components/login-body";
import { signInAction } from "@/utils/graphql/auth/action";
import { useDispatch } from "react-redux";
import { login } from "@/store/reducers/authReducer";



export type loginForm = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const defaultValue: loginForm = {
    email: "",
    password: "",
  };
  const [form, setForm] = useState<loginForm>(defaultValue);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
 
  const router = useRouter();
  const { toast } = useToast();
  const dispatch = useDispatch();

   const handlePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

  try {
  const res = await signInAction({
    input: {
      email: form?.email,
      password: form?.password,
    },
  });

  if (res?.signIn?.success) {
    const { accessToken, refreshToken, user, token } = res.signIn;
  dispatch(
    login({
      access_token: accessToken,
      refresh_token: refreshToken,
      user,
      token,
    })
  );
  toast({
    title: "Welcome back!.",
    description: res.signIn.message
  })
 router.push("/");
} else {
    toast({
      variant: "destructive",
      title: "Login failed",
      description: res?.signIn?.message,
    });
  }
} catch (error) {
  console.log("Error", error);
} finally {
  setIsLoading(false);
}
}


  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <LoginHeader />

        <CardContent className="space-y-4">
          <LoginBody
            form={form}
            handleChange={handleChange}
            isLoading={isLoading}
            onSubmit={handleSubmit}
            showPassword={showPassword}
            handlePassword={handlePassword}
          />
          <LoginFooter />
        </CardContent>
      </Card>
    </div>
  );
}
