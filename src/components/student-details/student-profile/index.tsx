"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PageHeader } from "@/components/ui/welcome-card";
import {
  getprofileAction,
  updateUserAction,
  changePasswordAction,
  getPresignedUrlAction,
} from "@/utils/graphql/auth/action";
import { useToast } from "@/hooks/use-toast";
import SimpleReactValidator from "simple-react-validator";
import ProfileForm from "./Profile-component/profile-section";
import PasswordForm from "./Profile-component/password-section";

type PasswordField = "current" | "new" | "reEnter";

export interface PasswordForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ProfileType {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  role: string;
  avatar_path: string;
}

interface StudentProfileProps {
  userId: string;
}

const StudentProfile = ({ userId }: StudentProfileProps) => {
  const [activeTab, setActiveTab] = useState("profile");
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const [_, forceUpdate] = useReducer((x) => x + 1, 0);
  const [previewAvatar, setPreviewAvatar] = useState<string | null>(null);

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    phone: "",
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    reEnter: false,
  });

  const validator = useRef(
    new SimpleReactValidator({
      autoForceUpdate: { forceUpdate },
      messages: {
        required: "This field is required",
        regex:
          "Password must be at least 8 characters long and include uppercase, lowercase, numbers, and special characters.",
      },
    }),
  );

  const handleCancel = () => {
    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    validator.current.hideMessages();
    validator.current.visibleFields = [];
    forceUpdate();
  };

  const togglePassword = (field: PasswordField) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  useEffect(() => {
    if (!userId) return;

    const fetchProfile = async () => {
      try {
        const res = await getprofileAction({ getProfileId: userId });

        setProfile(res.getProfile);
        setForm({
          first_name: res.getProfile.first_name || "",
          last_name: res.getProfile.last_name || "",
          phone: res.getProfile.phone || "",
        });
      } catch (error) {
        console.error("Error fetching profile", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userId]);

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

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    try {
      const res = await updateUserAction({
        updateUserId: userId,
        first_name: form.first_name,
        last_name: form.last_name,
        phone: form.phone,
        email: profile.email,
        role: profile.role,
        avatar_path: profile.avatar_path,
      });

      if (res.updateUser.success) {
        setProfile((prev) =>
          prev ? { ...prev, ...res.updateUser.user } : res.updateUser.user,
        );

        toast({
          title: "Updated successfully",
          description: "Your profile has been updated successfully.",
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

  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setPasswordForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (value) {
      validator.current.showMessageFor(name);
    } else {
      validator.current.hideMessageFor(name);
    }
  };

  const handleChangePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validator.current.allValid()) {
      validator.current.showMessages();
      forceUpdate();
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      return;
    }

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

  //function for profile

  const handleProfilePicChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // to Show preview immediately
    const previewUrl = URL.createObjectURL(file);
    setPreviewAvatar(previewUrl);

    try {
      //  for presigned URL
      const presignedRes = await getPresignedUrlAction(file);

      const presignedData = presignedRes?.getPresignedUrlForArray?.data?.[0];
      const presignedSuccess = presignedRes?.getPresignedUrlForArray?.success;

      if (!presignedSuccess || !presignedData) {
        throw new Error(
          presignedRes?.getPresignedUrlForArray?.message ||
            "No presigned URL returned",
        );
      }

      const { signedUrl, file_path } = presignedData;

      //  Upload to S3
      const uploadRes = await fetch(signedUrl, {
        method: "PUT",
        body: file,
        headers: {
          "Content-Type": file.type,
        },
      });

      if (!uploadRes.ok) {
        throw new Error("Failed to upload file to S3");
      }

      //  Update user profile with filepath
      const updateRes = await updateUserAction({
        updateUserId: userId,
        avatar_path: file_path,
        first_name: form?.first_name,
        last_name: form?.last_name,
        phone: form?.phone,
        email: profile!.email,
        role: profile!.role,
      });

      if (updateRes.updateUser.success) {
        setProfile((prev) =>
          prev ? { ...prev, avatar_path: file_path } : prev,
        );

        toast({
          title: "Profile photo updated",
          description: "Your profile picture has been updated successfully.",
        });
      } 
    } catch (error: any) {
      console.log(error);
      
    }
  };

  if (loading) return <p className="p-8">Loading profile...</p>;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <PageHeader
          title="My Profile"
          description="Update your personal information"
        />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-3">
          <TabsList>
            <TabsTrigger value="profile">User Profile Detail</TabsTrigger>
            <TabsTrigger value="password">Change Password</TabsTrigger>
          </TabsList>

          {/* PROFILE TAB */}
          <TabsContent value="profile">
            <ProfileForm
              profile={profile}
              form={form}
              previewAvatar={previewAvatar}
              handleChange={handleChange}
              formatPhoneNumber={formatPhoneNumber}
              handleProfilePicChange={handleProfilePicChange}
              handleUpdateProfile={handleUpdateProfile}
            />
          </TabsContent>

          {/* PASSWORD TAB */}
          <TabsContent value="password">
            <PasswordForm
              passwordForm={passwordForm}
              showPassword={showPassword}
              togglePassword={togglePassword}
              handleChangePassword={handleChangePassword}
              handleChangePasswordSubmit={handleChangePasswordSubmit}
              handleCancel={handleCancel}
              validator={validator}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default StudentProfile;
