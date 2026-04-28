import {
  listNotificationsForUser,
  markNotificationRead,
} from "../repositories/notificationRepository.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await listNotificationsForUser({
    userId: req.user.id,
    role: req.user.role,
  });

  res.json({ notifications });
});

export const readNotification = asyncHandler(async (req, res) => {
  const notification = await markNotificationRead(req.params.id);

  if (!notification) {
    return res.status(404).json({ message: "Notification not found." });
  }

  res.json({ notification });
});
