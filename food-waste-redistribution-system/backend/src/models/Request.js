import mongoose from "mongoose";

const RequestSchema = new mongoose.Schema(
  {
    listingId: { type: String, required: true },
    donorId: { type: String, required: true },
    receiverId: { type: String, required: true },
    receiverName: { type: String, required: true },
    receiverOrganization: { type: String, default: "" },
    quantityRequested: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "picked-up", "completed"],
      default: "pending",
    },
    pickupNote: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Request =
  mongoose.models.Request || mongoose.model("Request", RequestSchema);
