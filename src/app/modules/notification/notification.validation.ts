import { z } from 'zod';

const createNotificationZodSchema = z.object({
  body: z.object({
    userId: z.string({
      required_error: 'User ID is required',
    }),
    message: z.string({
      required_error: 'Message is required',
    }).min(1, 'Message cannot be empty'),
    read: z.boolean().optional().default(false),
  }),
});

export const NotificationValidation = {
  createNotificationZodSchema,
};
