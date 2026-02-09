"use server";

import { ChangePasswordType, GetProfileResponse, UpdateUserType } from "@/types/profile";
import { fetchGraphQLMutation, fetchGraphQLQuery,
  //  fetchGraphQLQuery
   } from "..";
import {
  CHANGE_PASSWORD_MUTATION,
  FORGOT_PASSWORD_MUTATION,
  GET_PRESIGNED_URL_MUTATION,
  GET_PROFILE_QUERY,
  REFRESH_TOKEN_MUTATION,
  // GET_USER_TOKEN,
  RESET_PASSWORD_MUTATION,
  SIGN_IN_MUTATION,
  SIGN_UP_MUTATION,
  UPDATE_USER_MUTATION,
} from "./query";
import { SignInInput, SignInResponse, SignUpInput, SignUpResponse} from "@/lib/types";
import { RefreshTokenRes } from "@/types/authType";

export const signInAction = async ( variables: { input: SignInInput }): Promise<SignInResponse> => {
  return await fetchGraphQLMutation<SignInResponse>(SIGN_IN_MUTATION, variables);
}

export const signUpMutation = async (variables: { input: SignUpInput }): Promise<SignUpResponse> => {
  return await fetchGraphQLMutation<SignUpResponse>(SIGN_UP_MUTATION, variables);
};

export const changePasswordAction = async (form: ChangePasswordType): Promise<any> => {
  const variables = {
    input: {...form}
  };
  const res: any = await fetchGraphQLMutation<any>(
    CHANGE_PASSWORD_MUTATION,
    variables
  );
  return res;  
};

export const forgotPasswordAction = async ({
  variables,
}: {
  variables: { username: string };
}): Promise<any> => {
  const res: any = await fetchGraphQLMutation<any>(
    FORGOT_PASSWORD_MUTATION,
    variables
  );
  return res;
};


export const resetPasswordAction = async ({
  variables,
}: {
  variables: { code: string; newPassword: string; username: string };
}): Promise<any> => {
  const res: any = await fetchGraphQLMutation<any>(
    RESET_PASSWORD_MUTATION,
    variables
  );
  return res;
};

export const getPresignedUrlAction = async (selectedFile: File): Promise<any> => {
  // Extract extension from file name reliably (e.g., 'xyz.docx' gets '.docx')
  const extension = selectedFile.name.includes(".")
  ? selectedFile.name.substring(selectedFile.name.lastIndexOf("."))
  : "";
  const variables = {
    input: { extensions: [extension] },
  };
  const res: any = await fetchGraphQLMutation<any>(
    GET_PRESIGNED_URL_MUTATION,
    variables
  );
  return res;
};

export const updateUserAction = async (
  form: UpdateUserType,
  selectedFilePath?: string
): Promise<any> => {
  const { updateUserId, first_name, last_name, phone, avatar_path, session_description, session_topic, specialization } = form;

  const updateUserInput: Record<string, any> = {
    first_name,
    last_name,
    phone,
    ...(avatar_path && { avatar_path }),
    profile: {
      session_description,
      session_topic,
      specialization,
    },
  };

  const variables = {
    updateUserId,
    updateUserInput,
  };

  const res: any = await fetchGraphQLMutation<any>(UPDATE_USER_MUTATION, variables);
  return res;
};


export const refreshToken = async (refreshToken: string): Promise<RefreshTokenRes> => {
  const variables = { refreshToken };
  const res = await fetchGraphQLMutation<RefreshTokenRes>(
    REFRESH_TOKEN_MUTATION,
    variables
  );
  return res;
};

export const getprofileAction = async (variables : {getProfileId : string}): Promise<GetProfileResponse> => {
  return await fetchGraphQLQuery<GetProfileResponse> (
    GET_PROFILE_QUERY , variables
  )
}

// export const getUpdatedTokenAction = async () => {
//   try {
//     const res = await fetchGraphQLQuery<TokenResponse>(
//       GET_USER_TOKEN
//     );
//     return (res as TokenResponse)?.gettoken?.tokenBalance as number;
//   } catch (error) {
//     console.log("Error" ,error);
    
//     return false;
//   }
// };

