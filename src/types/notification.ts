export interface NotificationsPaginationType {
  page: number;
  limit: number;
}

export interface Notification {
  receiver_id: string;
  read: boolean;
  id: string;
  active_status: boolean;
  sender_id: string | null;
  title: string;
  body: string;
}

export interface GetNotificationsResponse {
  limit: number;
  message: string;
  notifications: Notification[];
  page: number;
  success: boolean;
  total: number;
}
