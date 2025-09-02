import Express from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { NotificationController } from './notification.controller';
import { NotificationValidation } from './notification.validation';

export const NotificationRouter = Express.Router();

NotificationRouter.post('/', validateRequest(NotificationValidation.createNotificationZodSchema), NotificationController.createNotification);

NotificationRouter.get('/:id', NotificationController.getAllNotifications);

// Send notification to all users
NotificationRouter.post('/send-to-all', NotificationController.sendNotificationToAll);

NotificationRouter.patch('/:userId', NotificationController.readNotification);

NotificationRouter.delete('/:id', NotificationController.deleteNotification);



