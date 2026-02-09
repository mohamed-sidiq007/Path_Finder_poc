"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import CardHeaderComponent from "@/components/ui/header-card";
import { Card, CardContent } from "@/components/ui/card";
import SimpleReactValidator from "simple-react-validator";

interface PasswordTabProps {
  showPassword: { current: boolean; new: boolean; reEnter: boolean };
  togglePassword: (field: "current" | "new" | "reEnter") => void;
  passwordForm: any;
  handleChangePassword: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleChangePasswordSubmit: (e: React.FormEvent) => void;
  handleCancelPassword: () => void;
  validator: React.RefObject<SimpleReactValidator>;
}

const PasswordTab = ({
  showPassword,
  togglePassword,
  passwordForm,
  handleChangePassword,
  handleChangePasswordSubmit,
  handleCancelPassword,
  validator,
}:PasswordTabProps) => {
  return (
    <Card className="mt-5">
      <CardContent>
        <CardHeaderComponent
          title="Change Password"
          description="Set a new password to keep your account secure"
        />
        <form onSubmit={handleChangePasswordSubmit} className="space-y-4 mt-6">
          {/* Current Password */}
          <div>
            <Label>Current Password</Label>
            <div className="relative mt-1">
              <Input
                id="current"
                autoComplete="off"
                name="currentPassword"
                type={showPassword.current ? "text" : "password"}
                value={passwordForm.currentPassword}
                onChange={handleChangePassword}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => togglePassword("current")}
                className="absolute top-1/2 right-2 -translate-y-1/2"
              >
                {showPassword.current ? (
                  <EyeOff size={15} />
                ) : (
                  <Eye size={15} />
                )}
              </button>
            </div>
            {validator.current.message(
              "currentPassword",
              passwordForm.currentPassword,
              "required",
              { className: "text-sm text-red-600 mt-1" },
            )}
          </div>

          {/* New Password */}
          <div>
            <Label>New Password</Label>
            <div className="relative mt-1">
              <Input
                id="new"
                autoComplete="off"
                name="newPassword"
                type={showPassword.new ? "text" : "password"}
                value={passwordForm.newPassword}
                onChange={handleChangePassword}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => togglePassword("new")}
                className="absolute top-1/2 right-2 -translate-y-1/2"
              >
                {showPassword.new ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {validator.current.message(
              "newPassword",
              passwordForm.newPassword,
              [
                "required",
                {
                  regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                },
              ],
              { className: "text-sm text-red-600 mt-1" },
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <Label>Confirm Password</Label>
            <div className="relative mt-1">
              <Input
                id="confirm"
                autoComplete="off"
                name="confirmPassword"
                type={showPassword.reEnter ? "text" : "password"}
                value={passwordForm.confirmPassword}
                onChange={handleChangePassword}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => togglePassword("reEnter")}
                className="absolute top-1/2 right-2 -translate-y-1/2"
              >
                {showPassword.reEnter ? (
                  <EyeOff size={15} />
                ) : (
                  <Eye size={15} />
                )}
              </button>
            </div>
            {validator.current.message(
              "confirmPassword",
              passwordForm.confirmPassword,
              "required|min:8",
              { className: "text-sm text-red-600 mt-1" },
            )}
            {passwordForm.confirmPassword &&
              passwordForm.newPassword !== passwordForm.confirmPassword && (
                <div className="text-sm text-red-500 mt-1">
                  Passwords do not match
                </div>
              )}
          </div>

          <Button
            type="button"
            className="bg-transparent text-white border px-5 py-4"
            onClick={handleCancelPassword}
          >
            Cancel
          </Button>
          <Button type="submit" className="px-3 mx-3">
            Update Password
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default PasswordTab;
