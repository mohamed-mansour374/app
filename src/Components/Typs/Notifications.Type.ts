export interface NotificationUser {
  _id: string;
  name: string;
  photo: string;
}

export interface NotificationEntity {
  _id: string;
  body: string;
  user: string;
  commentsCount: number;
  topComment: unknown | null;
}

export type NotificationType = "like_post" | string;

export interface AppNotification {
  _id: string;
  type: NotificationType;
  actor: NotificationUser;
  recipient: NotificationUser;
  entityType: "post" | string;
  entityId: string;
  entity: NotificationEntity;
  isRead: boolean;
  createdAt: string;
}