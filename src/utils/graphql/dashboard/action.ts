"use server";
import { fetchGraphQLQuery } from "@/utils/graphql";
import { GET_ADMIN_DASHBOARD_QUERY, GET_EDUCATOR_DASHBOARD_QUERY, GET_RECENT_TRANSACTIONS_QUERY, GET_STUDENT_DASHBOARD_QUERY } from "./query";
import { AdminDashboardResponse, EducatorDashboardResponse, RecentTransactionsResponse, StudentDashboardResponse } from "@/types/dashboard";


export const getStudentDashboardAction = async (variables:any ): Promise<any> => {
  return await fetchGraphQLQuery<StudentDashboardResponse>(
    GET_STUDENT_DASHBOARD_QUERY,
    variables
  );
};

export const getEducatorDashboardAction = async (variables:any ): Promise<any> => {
  return await fetchGraphQLQuery<EducatorDashboardResponse>(
    GET_EDUCATOR_DASHBOARD_QUERY,
    variables
  );
};

export const getAdminDashboardAction = async ( variables : any): Promise<AdminDashboardResponse> => {
  return await fetchGraphQLQuery<AdminDashboardResponse>(
    GET_ADMIN_DASHBOARD_QUERY, variables
  );
};


export const getRecentTransactionAction = async (): Promise<RecentTransactionsResponse> => {
  return await fetchGraphQLQuery<RecentTransactionsResponse>(
    GET_RECENT_TRANSACTIONS_QUERY
  );
};




