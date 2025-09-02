/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Notification } from '@prisma/client';
import { StatusCodes } from 'http-status-codes';
import { prisma } from '../../../app';
import ApiError from '../../../errors/ApiError';
import { ICreateNotification } from './notification.interface';

const createNotification = async (payload: ICreateNotification): Promise<Notification> => {
    // Check if user exists
    const user = await prisma.auth.findUnique({
        where: { id: payload.userId },
    });

    if (!user) {
        throw new ApiError(StatusCodes.NOT_FOUND, 'User not found');
    }

    const notification = await prisma.notification.create({
        data: {
            userId: payload.userId,
            message: payload.message,
            read: payload.read || false,
        },
        include: {
            auth: {
                select: {
                    id: true,
                    email: true,
                    role: true,
                },
            },
        },
    });

    return notification;
};

const getAllNotifications = async (id: string) => {
    const notifications = await prisma.notification.findMany({
        where: {
            userId: id
        }
    });

    return notifications;
};



const deleteNotification = async (id: string) => {
    const deletedNotification = await prisma.notification.delete({
        where: { id },
    });
};

export const sendNotificationToAll = async ({ title, message }: { title: string; message: string }) => {
    // Fetch all users
    const users = await prisma.user.findMany({ select: { id: true } });


    const notificationData = users.map(user => ({
        userId: user.id,
        title: "Announcement",
        message
    }));

    console.log({notificationData});
    
    const notifications=prisma.notification.createMany({
        data: notificationData
    })
        
    
    return notifications;
};



const readNotification = async (payload: Partial<Notification>, userId: string) => {
    const updatedNotification = await prisma.notification.updateMany({
        where: {
            auth: {
                id: userId
            }
        },
        data: payload,

    });

    if (!updatedNotification) {
        throw new ApiError(StatusCodes.BAD_REQUEST, 'Notification not found');
    }

    return updatedNotification;
};

export const NotificationService = {
    createNotification,
    getAllNotifications,
    deleteNotification,
    readNotification,
    sendNotificationToAll,
};
