"use client";

import type React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { GraduationCap, Eye, EyeOff } from "lucide-react";
import SimpleReactValidator from "simple-react-validator";
import type { SignupForm } from "..";

type SignupBodyProps = Readonly<{
  formData: SignupForm;
  isLoading: boolean;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  validator: SimpleReactValidator;
  showPassword: boolean;
  handlePassword: () => void;
  forceUpdate: () => void;
}>;

export function SignupBody({
  formData,
  isLoading,
  handleChange,
  onSubmit,
  validator,
  showPassword,
  handlePassword,
  forceUpdate,
}: SignupBodyProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-5 ">
      <div className="space-y-2">
        <Label htmlFor="firstName">First Name</Label>
        <Input
          id="firstName"
          name="firstName"
          value={formData?.firstName}
          placeholder="First Name"
          onChange={handleChange}
          onBlur={() => {
            validator.showMessageFor("firstName");
            forceUpdate();
          }}
          className={
            validator.message("firstName", formData?.firstName, "required")
              ? "border-red-500 ring-red-500/50 ring-[3px]"
              : ""
          }
        />
        <div className="text-red-500">
          {validator.message("firstName", formData?.firstName, "required")}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="lastName">Last Name</Label>
        <Input
          id="lastName"
          name="lastName"
          value={formData?.lastName}
          placeholder="Last Name"
          onChange={handleChange}
          onBlur={() => {
            validator.showMessageFor("lastName");
            forceUpdate();
          }}
          className={
            validator.message("lastName", formData?.lastName, "required")
              ? "border-red-500 ring-red-500/50 ring-[3px]"
              : ""
          }
        />
        <div className="text-red-500">
          {validator.message("lastName", formData?.lastName, "required")}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={formData?.email}
          placeholder="Email"
          onChange={handleChange}
          onBlur={() => {
            validator.showMessageFor("email");
            forceUpdate();
          }}
          className={
            validator.message("email", formData?.email, "required|email")
              ? "border-red-500 ring-red-500/50 ring-[3px]"
              : ""
          }
        />
        <div className="text-red-500">
          {validator.message("email", formData?.email, "required|email")}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <div className="relative w-full">
          <Input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            minLength={8}
            value={formData?.password}
            placeholder="• • • • • • • • "
            onChange={handleChange}
            onBlur={() => {
              validator.showMessageFor("password");
              forceUpdate();
            }}
            className={
              validator.message(
                "password",
                formData?.password,
                "required|min:8|regex",
              )
                ? "border-red-500 ring-red-500/50 ring-[3px]"
                : ""
            }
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
        <div className="text-red-500  whitespace-pre-line">
          {validator.message(
            "password",
            formData?.password,
            String.raw`required|min:8|regex:^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#]).*$`,
            {
              messages: {
                required: "Password is required",
                min: "Password must be at least 8 characters",
                regex: `Your password should include:\n • An uppercase letter (A-Z)\n • A number (0-9)\n • A special character (e.g. ! @ # $)`,
              },
            },
          )}
        </div>
      </div>

      <div className="space-y-3">
        <Label>I am a...</Label>
        <RadioGroup
          value={formData?.role}
          onValueChange={(value) =>
            handleChange({
              target: { name: "role", value },
            } as React.ChangeEvent<HTMLInputElement>)
          }
        >
          <Label
            htmlFor="student"
            className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-muted"
          >
            <RadioGroupItem value="student" id="student" />
            <span className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Student
            </span>
          </Label>

          <Label
            htmlFor="educator"
            className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-muted"
          >
            <RadioGroupItem value="educator" id="educator" />
            <span className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Educator / Counselor
            </span>
          </Label>

          <Label
            htmlFor="admin"
            className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-muted"
          >
            <RadioGroupItem value="admin" id="admin" />
            <span className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Admin / Staff
            </span>
          </Label>
        </RadioGroup>
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
