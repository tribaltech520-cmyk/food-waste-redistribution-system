import { ROLES } from "../constants/roles.js";
import { createNotification } from "../repositories/notificationRepository.js";
import {
  createListing,
  getListingById,
  listListings,
  listListingsByDonor,
  updateListing,
} from "../repositories/listingRepository.js";
import { listRequestsByDonor, updateRequest } from "../repositories/requestRepository.js";
import { calculateDistanceKm } from "../services/geoService.js";
import { emitToRole, emitToUser } from "../services/socketService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

function withListingDistance(listing, origin) {
  return {
    ...listing,
    distanceKm: origin ? calculateDistanceKm(origin, listing.location) : null,
  };
}

export const getListings = asyncHandler(async (req, res) => {
  const listings = await listListings();
  const { minQuantity, maxDistance, status } = req.query;
  const origin =
    req.query.lat && req.query.lng
      ? { lat: Number(req.query.lat), lng: Number(req.query.lng) }
      : req.user?.location;

  const roleAwareStatuses =
    req.user.role === ROLES.RECEIVER ? ["available", "requested"] : undefined;

  const filteredListings = listings
    .filter((listing) =>
      status
        ? listing.status === status
        : roleAwareStatuses
          ? roleAwareStatuses.includes(listing.status)
          : listing.status !== "expired"
    )
    .filter((listing) => (minQuantity ? listing.quantity >= Number(minQuantity) : true))
    .map((listing) => withListingDistance(listing, origin))
    .filter((listing) =>
      maxDistance ? listing.distanceKm != null && listing.distanceKm <= Number(maxDistance) : true
    );

  res.json({ listings: filteredListings });
});

export const getMyListings = asyncHandler(async (req, res) => {
  const listings =
    req.user.role === ROLES.ADMIN ? await listListings() : await listListingsByDonor(req.user.id);
  res.json({ listings });
});

export const addListing = asyncHandler(async (req, res) => {
  const { foodName, quantity, category, location, expiryTime, notes = "" } = req.body;

  if (!foodName || !quantity || !location?.label || !expiryTime) {
    return res.status(400).json({ message: "Please fill in the required listing details." });
  }

  const listing = await createListing({
    donorId: req.user.id,
    donorName: req.user.name,
    donorOrganization: req.user.organization,
    foodName,
    quantity: Number(quantity),
    category,
    location,
    expiryTime,
    notes,
    status: "available",
  });

  const notification = await createNotification({
    roleAudience: ROLES.RECEIVER,
    title: "New food donation nearby",
    message: `${listing.foodName} is available from ${req.user.organization || req.user.name}.`,
    type: "listing",
    metadata: { listingId: listing.id },
  });

  emitToRole(ROLES.RECEIVER, "listing:new", listing);
  emitToRole(ROLES.RECEIVER, "notification:new", notification);

  res.status(201).json({ listing });
});

export const editListing = asyncHandler(async (req, res) => {
  const listing = await getListingById(req.params.id);

  if (!listing) {
    return res.status(404).json({ message: "Listing not found." });
  }

  if (req.user.role !== ROLES.ADMIN && listing.donorId !== req.user.id) {
    return res.status(403).json({ message: "You can only edit your own listings." });
  }

  const updatedListing = await updateListing(req.params.id, {
    foodName: req.body.foodName ?? listing.foodName,
    quantity: req.body.quantity ? Number(req.body.quantity) : listing.quantity,
    category: req.body.category ?? listing.category,
    location: req.body.location ?? listing.location,
    expiryTime: req.body.expiryTime ?? listing.expiryTime,
    notes: req.body.notes ?? listing.notes,
  });

  res.json({ listing: updatedListing });
});

export const updateListingStatus = asyncHandler(async (req, res) => {
  const listing = await getListingById(req.params.id);

  if (!listing) {
    return res.status(404).json({ message: "Listing not found." });
  }

  if (req.user.role !== ROLES.ADMIN && listing.donorId !== req.user.id) {
    return res.status(403).json({ message: "You can only update your own listings." });
  }

  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ message: "A status value is required." });
  }

  const updatedListing = await updateListing(req.params.id, { status });

  if (status === "picked-up") {
    const donorRequests = await listRequestsByDonor(req.user.id);
    const approvedRequest = donorRequests.find(
      (request) =>
        request.listingId === listing.id &&
        ["approved", "picked-up"].includes(request.status)
    );

    if (approvedRequest) {
      const updatedRequest = await updateRequest(approvedRequest.id, {
        status: "picked-up",
      });

      const receiverNotification = await createNotification({
        targetUserId: updatedRequest.receiverId,
        title: "Pickup completed",
        message: `${listing.foodName} has been marked as picked up.`,
        type: "status",
        metadata: { listingId: listing.id, requestId: updatedRequest.id },
      });

      emitToUser(updatedRequest.receiverId, "request:updated", updatedRequest);
      emitToUser(updatedRequest.receiverId, "notification:new", receiverNotification);
    }
  }

  res.json({ listing: updatedListing });
});
