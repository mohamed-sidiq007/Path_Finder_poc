import { AnalyticsDataResponse } from "@/types/analytics";
import { fetchGraphQLQuery } from "..";
import { GET_ANALYTICS_QUERY } from "./query";


export const GetAnalyticsAction = async (): Promise<AnalyticsDataResponse> => {
return await fetchGraphQLQuery<AnalyticsDataResponse> (GET_ANALYTICS_QUERY)
}