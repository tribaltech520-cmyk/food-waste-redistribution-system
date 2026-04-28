import mongoose from "mongoose";

const ListingSchema = new mongoose.Schema(
  {
    donorId: { type: String, required: true },
    donorName: { type: String, required: true },
    donorOrganization: { type: String, default: "" },
    foodName: { type: String, required: true },
    quantity: { type: Number, required: true },
    category: { type: String, default: "Fresh Meals" },
    location: {
      label: { type: String, required: true },
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    expiryTime: { type: String, required: true },
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: ["available", "requested", "reserved", "picked-up", "expired"],
      default: "available",
    },
  },
  { timestamps: true }
);

export const Listing =
  mongoose.models.Listing || mongoose.model("Listing", ListingSchema);
