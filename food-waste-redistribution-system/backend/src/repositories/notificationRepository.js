import { randomUUID } from "crypto";
import { env } from "../config/env.js";
import { Notification } from "../models/Notification.js";
import { store } from "./inMemoryStore.js";

function toPlainNotification(notification) {
  if (!notification) {
    return null;
  }

  if (typeof notification.toObject === "function") {
    const objectNotification = notification.toObject();
    return {
      ...objectNotification,
      id: objectNotification._id?.toString(),
    };
  }

  return { ...notification };
}

export async function createNotification(payload) {
  if (env.useInMemoryDb) {
    const notification = {
      id: randomUUID(),
      isRead: false,
      ...payload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store.notifications.push(notification);
    return toPlainNotification(notification);
  }

  const notification = await Notification.create(payload);
  return toPlainNotification(notification);
}

export async function listNotificationsForUser({ userId, role }) {
  if (env.useInMemoryDb) {
    return store.notifications
      .filter(
        (notification) =>
          notification.targetUserId === userId ||
          (notification.roleAudience && notification.roleAudience === role)
      )
      .map((notification) => toPlainNotification(notification))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  const notifications = await Notification.find({
    $or: [{ targetUserId: userId }, { roleAudience: role }],
  })
    .sort({ createdAt: -1 })
    .lean();

  return notifications.map((notification) => toPlainNotification(notification));
}

export async function markNotificationRead(id) {
  if (env.useInMemoryDb) {
    const notificationIndex = store.notifications.findIndex(
      (notification) => notification.id === id
    );

    if (notificationIndex === -1) {
      return null;
    }

    store.notifications[notificationIndex] = {
      ...store.notifications[notificationIndex],
      isRead: true,
      updatedAt: new Date().toISOString(),
    };

    return toPlainNotification(store.notifications[notificationIndex]);
  }

  const notification = await Notification.findByIdAndUpdate(
    id,
    { isRead: true, updatedAt: new Date() },
    { new: true }
  ).lean();

  return toPlainNotification(notification);
}
