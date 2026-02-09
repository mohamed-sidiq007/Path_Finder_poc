"use server";
import { fetchGraphQLQuery, fetchGraphQLMutation } from "@/utils/graphql";
import { GET_EDUCATOR_SESSIONS_QUERY, CANCEL_SESSION_QUERY, GET_EDUCATORS_LIST_QUERY, GET_EDUCATOR_PROFILE_QUERY, GET_SLOTS_QUERY, CREATE_SESSION_MUTATION, GET_SESSION_NOTES_QUERY ,RESCHEDULE_SESSION_MUTATION, APPROVE_CANCEL_SESSION_BY_EDUCATOR   } from "@/utils/graphql/sessions/query";
import { GetMySessionsResponse, CancelSessionResponse, EducatorsListResponse, EducatorsPaginationType, GetEducatorProfileResponse, GetSlotsResponse, GetSlotInput, CreateSessionVariables, CreateSessionResponse, GetSessionNotesResponse, GetSessionNotesInput } from "@/types/sessions";

export const getSessionsAction = async (
  variables: { input: { limit: number, page: number, filter: string } }
): Promise<GetMySessionsResponse> => {
  return await fetchGraphQLQuery<GetMySessionsResponse>(
    GET_EDUCATOR_SESSIONS_QUERY,
    variables as unknown as Record<string, unknown>
  );
};

export const cancelSessionAction = async (
  variables: { input: { cancelAfter10minutes: boolean; id: string } }
): Promise<{ success: boolean; message?: string }> => {
  const res = await fetchGraphQLQuery<CancelSessionResponse>(
    CANCEL_SESSION_QUERY,
    variables
  );

  const result = res?.cancelSession;

  return {
    success: Boolean(result?.success),
    message: result?.message,
  };
};

export const getEducatorsListAction = async (
  paginate: EducatorsPaginationType
): Promise<EducatorsListResponse> => {
  const variables = {
    filter: {
      limit: paginate.limit,
      page: paginate.page,
      search: paginate.search
    },
  };
  return await fetchGraphQLQuery<EducatorsListResponse>(
    GET_EDUCATORS_LIST_QUERY,
    variables
  );
};

export const getEducatorProfileAction = async (
  userId: string
): Promise<GetEducatorProfileResponse> => {
  const variables = { userId };
  return await fetchGraphQLQuery<GetEducatorProfileResponse>(
    GET_EDUCATOR_PROFILE_QUERY,
    variables
  );
};

export const getSlotsAction = async (
  variables: GetSlotInput
): Promise<GetSlotsResponse> => {
  return await fetchGraphQLQuery<GetSlotsResponse>(GET_SLOTS_QUERY, variables as Record<string, unknown>);
};

export const createSessionAction = async (
  variables: CreateSessionVariables
): Promise<CreateSessionResponse> => {
  return await fetchGraphQLMutation<CreateSessionResponse>(
    CREATE_SESSION_MUTATION,
    variables as unknown as Record<string, unknown>
  );
};

export const rescheduleSession = async (
  variables: any
): Promise<CreateSessionResponse> => {
  return await fetchGraphQLMutation<CreateSessionResponse>(
    RESCHEDULE_SESSION_MUTATION,
    variables as unknown as Record<string, unknown>
  );
};

export const getSessionNotesAction = async (
  input: GetSessionNotesInput
): Promise<GetSessionNotesResponse> => {
  const variables = {
    sessionId: input.sessionId,
  };
  return await fetchGraphQLQuery<GetSessionNotesResponse>(
    GET_SESSION_NOTES_QUERY,
    variables
  );
};

export const approveOrCancelSessionAction = async (
  variables: { input: { id: string, status: string } }
): Promise<{ success: boolean; message?: string }> => {
  const res = await fetchGraphQLMutation<any>(
    APPROVE_CANCEL_SESSION_BY_EDUCATOR,
    variables
  );
  if(res?.approveOrCancelSession?.success){
    return { success: true, message: res?.approveOrCancelSession?.message };
  }
  return { success: false, message: typeof res === 'string' ? res : "Something went wrong " };
  
};  

