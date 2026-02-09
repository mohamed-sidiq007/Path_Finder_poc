"use client";

import React from "react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera } from "lucide-react";
import { EducatorProfileType } from "..";

type form = {
  first_name: string;
  last_name: string;
  phone: string;
  session_description: string;
  session_topic: string;
};

interface ProfileTabProps {
  profile: EducatorProfileType | null;
  form: form;
  previewAvatar: string | null;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleProfilePicChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleUpdateProfile: (e: React.FormEvent) => void;
  formatPhoneNumber: (value: string) => string;
}

const ProfileTab: React.FC<ProfileTabProps> = ({
  profile,
  form,
  previewAvatar,
  handleChange,
  handleProfilePicChange,
  handleUpdateProfile,
  formatPhoneNumber,
}: ProfileTabProps) => {
  return (
    <Card className="mt-4">
      <CardContent>
        <form onSubmit={handleUpdateProfile}>
          <div className="flex items-center gap-4">
            <Avatar className="size-18 border">
              <AvatarImage
                src={
                  previewAvatar ||
                  profile?.avatar_path ||
                  "/student-black-boy.svg"
                }
              />
            </Avatar>
            <div className="flex flex-col gap-1">
              <span className="text-md font-medium">Profile pic</span>
              <Input
                id="profile-photo"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleProfilePicChange}
              />
              <label
                htmlFor="profile-photo"
                className="cursor-pointer text-sm border p-2 rounded-md inline-flex items-center gap-2"
              >
                <Camera className="size-4" /> <span>Change profile photo</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-8">
            <div>
              <Label>First Name</Label>
              <Input
                name="first_name"
                value={form.first_name}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label>Last Name</Label>
              <Input
                name="last_name"
                value={form.last_name}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input value={profile?.email} readOnly />
            </div>
            <div>
              <Label>Phone</Label>
              <Input
                name="phone"
                value={formatPhoneNumber(form.phone)}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label>Role</Label>
              <Input value={profile?.role} readOnly />
            </div>
            <div>
              <Label>Description</Label>
              <Input
                name="session_description"
                value={form.session_description}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label>Specialization</Label>
              <Input value={profile?.profile.specialization} readOnly />
            </div>
            <div>
              <Label>Topic</Label>
              <Input
                name="session_topic"
                value={form.session_topic}
                onChange={handleChange}
              />
            </div>
          </div>

          <Button className="mt-4 p-5" type="submit">
            Save & Update
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ProfileTab;
