/* eslint-disable @typescript-eslint/consistent-type-definitions */
import { Notification } from '@prisma/client';

export interface ICreateNotification {
  userId: string;
  message: string;
  read?: boolean;
}

export interface INotificationResponse extends Notification {
  auth?: {
    id: string;
    email: string;
    role: string;
  };
}
