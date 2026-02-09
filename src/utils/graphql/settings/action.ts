import { GetSettingsResponse, SettingsDtoInput, UpdateSettingsResponse } from "@/types/settings";
import { fetchGraphQLMutation, fetchGraphQLQuery } from "..";
import { ADMIN_SETTINGS_MUTATION, GET_SETTINGS_QUERY } from "./query";



// export const getSettingsAction = async (): Promise<GetSettingsResponse> => {
//     return await fetchGraphQLQuery<GetSettingsResponse> (
//         GET_SETTINGS_QUERY
//     )

// }

// export const updateAdminSettings = async (variable :{input:Settings}) : Promise<GetSettingsResponse> => {
//     return await fetchGraphQLMutation<GetSettingsResponse> (
//         ADMIN_SETTINGS_MUTATION,variable
//     )
// }


export const getSettingsAction = async (): Promise<GetSettingsResponse> => {
  return await fetchGraphQLQuery<GetSettingsResponse>(GET_SETTINGS_QUERY);
};

export const updateAdminSettings = async (
  variables: { input: SettingsDtoInput }
): Promise<UpdateSettingsResponse> => {
  return await fetchGraphQLMutation<UpdateSettingsResponse>(
    ADMIN_SETTINGS_MUTATION,
    variables
  );
};