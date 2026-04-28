import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import { env } from "../config/env.js";
import { store } from "../repositories/inMemoryStore.js";

function hoursFromNow(hours) {
  return new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
}

export async function seedDemoData() {
  if (!env.useInMemoryDb || store.users.length > 0) {
    return;
  }

  const passwordHash = await bcrypt.hash("foodhero123", 10);

  const donorUser = {
    id: randomUUID(),
    name: "Aisha Patel",
    email: "donor@foodloop.app",
    passwordHash,
    role: "donor",
    organization: "Spice Route Kitchen",
    phone: "+91 98765 43210",
    location: { label: "Indiranagar, Bengaluru", lat: 12.9719, lng: 77.6412 },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const receiverUser = {
    id: randomUUID(),
    name: "Rahul Mehra",
    email: "receiver@foodloop.app",
    passwordHash,
    role: "receiver",
    organization: "Hope Hands NGO",
    phone: "+91 91234 56789",
    location: { label: "Koramangala, Bengaluru", lat: 12.9352, lng: 77.6245 },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const adminUser = {
    id: randomUUID(),
    name: "Nina Thomas",
    email: "admin@foodloop.app",
    passwordHash,
    role: "admin",
    organization: "City Impact Desk",
    phone: "+91 90000 11111",
    location: { label: "MG Road, Bengaluru", lat: 12.9756, lng: 77.6066 },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  store.users.push(donorUser, receiverUser, adminUser);

  const listingOne = {
    id: randomUUID(),
    donorId: donorUser.id,
    donorName: donorUser.name,
    donorOrganization: donorUser.organization,
    foodName: "Vegetable Biryani Boxes",
    quantity: 45,
    category: "Fresh Meals",
    location: { label: "Indiranagar, Bengaluru", lat: 12.9719, lng: 77.6412 },
    expiryTime: hoursFromNow(3),
    notes: "Packed in compostable containers.",
    status: "available",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const listingTwo = {
    id: randomUUID(),
    donorId: donorUser.id,
    donorName: donorUser.name,
    donorOrganization: donorUser.organization,
    foodName: "Sandwich Platters",
    quantity: 20,
    category: "Bakery & Snacks",
    location: { label: "Ulsoor, Bengaluru", lat: 12.9826, lng: 77.6246 },
    expiryTime: hoursFromNow(2),
    notes: "Great for evening shelter distribution.",
    status: "requested",
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  };

  store.listings.push(listingOne, listingTwo);

  const request = {
    id: randomUUID(),
    listingId: listingTwo.id,
    donorId: donorUser.id,
    receiverId: receiverUser.id,
    receiverName: receiverUser.name,
    receiverOrganization: receiverUser.organization,
    quantityRequested: 18,
    status: "pending",
    pickupNote: "Can reach in 25 minutes with insulated crates.",
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  };

  store.requests.push(request);

  store.notifications.push(
    {
      id: randomUUID(),
      roleAudience: "receiver",
      title: "Fresh food just added",
      message: "Vegetable Biryani Boxes are live in Indiranagar.",
      type: "listing",
      metadata: { listingId: listingOne.id },
      isRead: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: randomUUID(),
      targetUserId: donorUser.id,
      title: "New pickup request",
      message: "Hope Hands NGO requested Sandwich Platters.",
      type: "request",
      metadata: { requestId: request.id },
      isRead: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  );
}
