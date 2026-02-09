export type TimeConfig = {
  hours: number;
  minutes: number;
};

export type Settings = {
  id: string;
  cancellation_time: TimeConfig;
  reschedule_time: TimeConfig;
  session_amount: string; 
  default_admin_token: number;
  created_at: string;
  updated_at: string; 
};

export type GetSettingsResponse = {
  getSettings: {
    message: string;
    success: boolean;
    settings: Settings;
  }
};
// mutation

export type SettingsDtoInput = {
  default_admin_token?: number;
  session_amount?: string;
  cancellation_time?: TimeConfig;
  reschedule_time?: TimeConfig;
};

export type UpdateSettingsResponse = {
  adminUpdateSettings: {
    success: boolean;
    message: string;
    settings: Settings;
  };
};