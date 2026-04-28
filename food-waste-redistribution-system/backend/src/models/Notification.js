import mongoose from "mongoose";

const NotificationSchema = new mongoose.Schema(
  {
    targetUserId: { type: String, default: null },
    roleAudience: { type: String, default: null },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, default: "info" },
    isRead: { type: Boolean, default: false },
    metadata: { type: Object, default: {} },
  },
  { timestamps: true }
);

export const Notification =
  mongoose.models.Notification ||
  mongoose.model("Notification", NotificationSchema);
