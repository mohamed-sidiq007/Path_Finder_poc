"use client";

import {
  useState,
  useRef,
  useReducer,
} from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import CardHeaderComponent from "@/components/ui/header-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import SimpleReactValidator from "simple-react-validator";
import { useToast } from "@/hooks/use-toast";
import {
  forgotPasswordAction,
  resetPasswordAction,
} from "@/utils/graphql/auth/action";

const ForgotPassword = () => {
  const [form, setForm] = useState({
    email: "",
    code: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState({
    newPassword: false,
    confirmPassword: false,
  });

  const [status, setStatus] = useState({
    step: "email" as "email" | "reset",
    loading: false,
  });

  const [_, forceUpdate] = useReducer((x) => x + 1, 0);
  const { toast } = useToast();


  const validator = useRef(
    new SimpleReactValidator({ autoForceUpdate: { forceUpdate } }),
  );

  //function for email
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validator?.current?.allValid()) {
      validator?.current?.showMessages();
      forceUpdate();
      return;
    }

    setStatus((prev) => ({ ...prev, loading: true }));
    try {
      const res = await forgotPasswordAction({
        variables: { username: form.email },
      });

      if (res?.forgetPassword?.success) {
        toast({
          title: "Email sent",
          description: res?.forgetPassword?.message,
        });
        setStatus((prev) => ({ ...prev, step: "reset" }));
      } else {
        toast({
          variant: "destructive",
          title: "Request failed",
          description: res?.forgetPassword?.message || "Something went wrong",
        });
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error";
      toast({
        variant: "destructive",
        title: "Error",
        description: `Failed to send reset email. ${errorMessage}`,
      });
    } finally {
      setStatus((prev) => ({ ...prev, loading: false }));
    }
  };
  // function for reset
  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validator?.current?.allValid()) {
      validator?.current?.showMessages();
      forceUpdate();
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      toast({
        variant: "destructive",
        title: "Password mismatch",
        description: "New password and confirm password do not match.",
      });
      return;
    }

    setStatus((prev) => ({ ...prev, loading: true }));
    try {
      const res = await resetPasswordAction({
        variables: {
          code: form?.code,
          newPassword: form?.newPassword,
          username: form?.email,
        },
      });

      if (res?.resetPassword?.success) {
        toast({
          title: "Password Reset Successful",
          description: res.resetPassword.message,
        });
        setStatus({ step: "email", loading: false });
        setForm({ email: "", code: "", newPassword: "", confirmPassword: "" });
      } else {
        toast({
          variant: "destructive",
          title: "Reset Failed",
          description: res?.resetPassword?.message || "Something went wrong",
        });
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error";
      toast({
        variant: "destructive",
        title: "Error",
        description: `Failed to reset password. ${errorMessage}`,
      });
    } finally {
      setStatus((prev) => ({ ...prev, loading: false }));
    }
  };

  

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Email Step */}
      {status.step === "email" && (
        <Card className="w-full max-w-md">
          <CardHeaderComponent
            title="Forgot password"
            description="Enter the email associated with your account"
          />
          <form onSubmit={handleEmailSubmit} className="space-y-4 p-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={form?.email}
                autoComplete="email"
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
              />
              {validator.current.message(
                "email",
                form?.email,
                "required|email",
                {
                  className: "text-sm text-red-600 mt-1",
                },
              )}
            </div>
            <Button className="w-full" disabled={status?.loading}>
              {status.loading ? "Sending..." : "Send Code"}
            </Button>
          </form>
        </Card>
      )}

      {/* Reset Step */}
      {status.step === "reset" && (
        <Card className="w-full max-w-md">
          <CardHeaderComponent
            title="Reset Password"
            description="Enter the code and new password"
          />
          <form onSubmit={handleResetSubmit} className="space-y-4 p-5">
            {/* Verification Code */}
            <div className="space-y-2">
              <Label htmlFor="code">Verification code</Label>
              <Input
                id="code"
                type="text"
                placeholder="Enter the Code"
                value={form?.code}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, code: e.target.value }))
                }
              />
              {validator.current.message(
                "code",
                form?.code,
                "required|min:8|max:8",
                { className: "text-sm text-red-600 mt-1" },
              )}
            </div>

            {/* New Password */}
            <div className="space-y-2">
              <Label htmlFor="new-password">New Password</Label>
              <div className="relative w-full">
                <Input
                  id="new-password"
                  type={showPassword?.newPassword ? "text" : "password"}
                  placeholder="Enter New Password"
                  value={form?.newPassword}
                  autoComplete="new-password"
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      newPassword: e.target.value,
                    }))
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((prev) => ({
                      ...prev,
                      newPassword: !prev.newPassword,
                    }))
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
                >
                  {showPassword?.newPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
              {validator?.current?.message(
                "newPassword",
                form?.newPassword,
                "required|min:8",
                { className: "text-sm text-red-600 mt-1" },
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm New Password</Label>
              <div className="relative w-full">
                <Input
                  id="confirm-password"
                  type={showPassword?.confirmPassword ? "text" : "password"}
                  placeholder="Re-enter New Password"
                  value={form?.confirmPassword}
                  autoComplete="new-password"
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      confirmPassword: e.target.value,
                    }))
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((prev) => ({
                      ...prev,
                      confirmPassword: !prev.confirmPassword,
                    }))
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
                >
                  {showPassword?.confirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
              {validator?.current?.message(
                "confirmPassword",
                form?.confirmPassword,
                "required|min:8",
                { className: "text-sm text-red-600 mt-1" },
              )}
            </div>

            <Button className="w-full" disabled={status?.loading}>
              {status.loading ? "Resetting..." : "Reset Password"}
            </Button>
          </form>
        </Card>
      )}
    </div>
  );
};

export default ForgotPassword;
