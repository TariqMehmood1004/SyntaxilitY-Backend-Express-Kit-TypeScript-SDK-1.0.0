export interface GetAllUnreadNotificationsParams {
  page?: string | null;
  limit?: string | null;
  search?: string | null;
}

export interface GetAllReadNotificationsParams {
  page?: string | null;
  limit?: string | null;
  search?: string | null;
}

export interface ReadNotificationParams {
  notificationId?: string | null;
}
