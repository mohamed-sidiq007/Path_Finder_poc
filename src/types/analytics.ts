
export interface AnalyticsDataResponse {
  getAnalytics: AnalyticsData;
}

export interface AnalyticsData {
  userOverview: {
    educators: number;
    students: number;
    total: number;
  };
  sessionStatus: {
    cancelled: number;
    completed: number;
    expired: number;
    upcoming: number;
  };
}