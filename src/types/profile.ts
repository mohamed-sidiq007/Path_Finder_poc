export interface ChangePasswordType {
    currentPassword: string;
    newPassword: string;
    confirmPassword?: string;
}

export interface UpdateUserType {
    updateUserId: string;
    first_name: string;
    last_name: string;
    phone: string;
    selectedFilePath?: string;
    email: string;
    role: string;
    avatar_path: string;
    session_description?: string;
    session_topic?: string;
    specialization?: string;

}

export interface GetProfileResponse {
  getProfile: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    role: string;
    avatar_path: string;
    profile: {
    session_description: string;
    session_topic: string;
    specialization: string;
  };
  };
}

export interface PresignedUrlData {
  signedUrl: string;
  file_path: string;
}

export interface GetPresignedUrlResponse {
  getPresignedUrlForArray: {
    success: boolean;
    message?: string;
    data?: PresignedUrlData[];
  };
}

