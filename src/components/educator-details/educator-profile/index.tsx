"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/ui/welcome-card";
import SimpleReactValidator from "simple-react-validator";
import {
  getprofileAction,
  updateUserAction,
  changePasswordAction,
  getPresignedUrlAction,
} from "@/utils/graphql/auth/action";
import { useToast } from "@/hooks/use-toast";
import { GetPresignedUrlResponse } from "@/types/profile";
import ProfileTab from "./profile-component/profile-tab";
import PasswordTab from "./profile-component/password-tab";

type PasswordField = "current" | "new" | "reEnter";

interface EducatorProfileProps {
  userId: string;
}

export interface EducatorProfileType {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  role: string;
  avatar_path: string | null;
  profile: {
    session_description: string;
    session_topic: string;
    specialization: string;
  };
}

const EducatorProfile = ({ userId }: EducatorProfileProps) => {
  const [activeTab, setActiveTab] = useState("profile");
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    reEnter: false,
  });

  const togglePassword = (field: PasswordField) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const [profile, setProfile] = useState<EducatorProfileType | null>(null);
  const [previewAvatar, setPreviewAvatar] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const [, forceUpdate] = useReducer((x) => x + 1, 0);

  const validator = useRef<SimpleReactValidator>(
    new SimpleReactValidator({
      autoForceUpdate: { forceUpdate },
      messages: {
        required: "This field is required",
        regex:
          "Password must be at least 8 characters with uppercase, lowercase, numbers, and special characters",
      },
    }),
  );

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    session_description: "",
    session_topic: "",
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const formatPhoneNumber = (value: string) => {
    const digits = value.replaceAll(/\D/g, "").slice(0, 10);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "phone") {
      setForm((prev) => ({
        ...prev,
        phone: value.replaceAll(/\D/g, "").slice(0, 10),
      }));
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
    if (value) validator.current.showMessageFor(name);
    else validator.current.hideMessageFor(name);
  };

  const handleCancelPassword = () => {
    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    validator.current.hideMessages();
    validator.current.visibleFields = [];
    forceUpdate();
  };

  const handleChangePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validator.current.allValid()) {
      validator.current.showMessages();
      forceUpdate();
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) return;

    try {
      const res = await changePasswordAction({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });

      if (res.ChangePassword.success) {
        toast({
          title: "Password updated",
          description: res.ChangePassword.message,
        });
        setPasswordForm({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
        validator.current.hideMessages();
        validator.current.visibleFields = [];
        forceUpdate();
      }
    } catch (error: any) {
      const message = error?.message || "Unable to update password";
      toast({
        title: "Password update failed",
        description:
          message === "Incorrect Current Password."
            ? "Current password is incorrect"
            : message,
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    if (!userId) return;

    const fetchProfile = async () => {
      try {
        const res = await getprofileAction({ getProfileId: userId });
        const data = res.getProfile;
        setProfile(data);
        setForm({
          first_name: data.first_name || "",
          last_name: data.last_name || "",
          phone: data.phone || "",
          session_description: data.profile.session_description || "",
          session_topic: data.profile.session_topic || "",
        });
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userId]);

  const handleProfilePicChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPreviewAvatar(URL.createObjectURL(file));

    if (!profile) return;
    try {
      const presignedRes: GetPresignedUrlResponse =
        await getPresignedUrlAction(file);
      const presignedData = presignedRes?.getPresignedUrlForArray?.data?.[0];
      const presignedSuccess = presignedRes?.getPresignedUrlForArray.message;

      if (!presignedSuccess || !presignedData)
        throw new Error(
          presignedRes?.getPresignedUrlForArray?.message || "No presigned URL",
        );

      const { signedUrl, file_path } = presignedData;

      const uploadRes = await fetch(signedUrl, {
        method: "PUT",
        body: file,
        headers: { "Content-Type": file.type },
      });
      if (!uploadRes.ok) throw new Error("Failed to upload file to S3");

      const updateRes = await updateUserAction({
        updateUserId: userId,
        first_name: form.first_name,
        last_name: form.last_name,
        phone: form.phone,
        email: profile.email,
        role: profile.role,
        avatar_path: file_path,
        session_description: form.session_description,
        session_topic: form.session_topic,
        specialization: profile.profile.specialization,
      });

      if (updateRes.updateUser.success) {
        setProfile((prev) =>
          prev ? { ...prev, avatar_path: file_path } : prev,
        );
        toast({
          title: "Profile photo updated",
          description: "Profile picture updated successfully.",
        });
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    try {
      const updateRes = await updateUserAction({
        updateUserId: userId,
        first_name: form.first_name,
        last_name: form.last_name,
        phone: form.phone,
        email: profile.email,
        role: profile.role,
        avatar_path: profile.avatar_path || "",
        session_description: form.session_description,
        session_topic: form.session_topic,
        specialization: profile.profile.specialization,
      });

      if (updateRes.updateUser.success) {
        setProfile((prev) =>
          prev
            ? { ...prev, ...updateRes.updateUser.user }
            : updateRes.updateUser.user,
        );
        toast({
          title: "Profile updated",
          description: "Profile updated successfully.",
        });
      }
    } catch {
      toast({
        title: "Update failed",
        description: "Unable to update profile",
        variant: "destructive",
      });
    }
  };

  if (loading) return <p className="p-8">Loading profile...</p>;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4topic py-8">
        <PageHeader
          title="My Profile"
          description="Update your personal information"
        />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-3">
          <TabsList>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="password">Change Password</TabsTrigger>
          </TabsList>

          {/* PROFILE TAB */}
          <TabsContent value="profile">
            <ProfileTab
              profile={profile}
              form={form}
              previewAvatar={previewAvatar}
              handleChange={handleChange}
              handleProfilePicChange={handleProfilePicChange}
              handleUpdateProfile={handleUpdateProfile}
              formatPhoneNumber={formatPhoneNumber}
            />
          </TabsContent>
          {/* PASSWORD TAB */}
          <TabsContent value="password">
            <PasswordTab
              showPassword={showPassword}
              togglePassword={togglePassword}
              passwordForm={passwordForm}
              handleChangePassword={handleChangePassword}
              handleChangePasswordSubmit={handleChangePasswordSubmit}
              handleCancelPassword={handleCancelPassword}
              validator={validator}
            />
            
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default EducatorProfile;
