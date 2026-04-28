import { ROLES } from "../constants/roles.js";
import { getListingById, updateListing } from "../repositories/listingRepository.js";
import { createNotification } from "../repositories/notificationRepository.js";
import {
  createRequest,
  getRequestById,
  listRequests,
  listRequestsByDonor,
  listRequestsByReceiver,
  updateRequest,
} from "../repositories/requestRepository.js";
import { emitToRole, emitToUser } from "../services/socketService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createFoodRequest = asyncHandler(async (req, res) => {
  const { listingId, quantityRequested, pickupNote = "" } = req.body;

  if (!listingId || !quantityRequested) {
    return res.status(400).json({ message: "Listing and quantity are required." });
  }

  const listing = await getListingById(listingId);

  if (!listing) {
    return res.status(404).json({ message: "Listing not found." });
  }

  if (!["available", "requested"].includes(listing.status)) {
    return res.status(400).json({ message: "This food listing is no longer available." });
  }

  const request = await createRequest({
    listingId: listing.id,
    donorId: listing.donorId,
    receiverId: req.user.id,
    receiverName: req.user.name,
    receiverOrganization: req.user.organization,
    quantityRequested: Number(quantityRequested),
    status: "pending",
    pickupNote,
  });

  await updateListing(listing.id, { status: "requested" });

  const donorNotification = await createNotification({
    targetUserId: listing.donorId,
    title: "New food pickup request",
    message: `${req.user.organization || req.user.name} requested ${listing.foodName}.`,
    type: "request",
    metadata: { requestId: request.id, listingId: listing.id },
  });

  emitToUser(listing.donorId, "request:new", request);
  emitToUser(listing.donorId, "notification:new", donorNotification);

  res.status(201).json({ request });
});

export const getMyRequests = asyncHandler(async (req, res) => {
  if (req.user.role === ROLES.RECEIVER) {
    const requests = await listRequestsByReceiver(req.user.id);
    return res.json({ requests });
  }

  if (req.user.role === ROLES.DONOR) {
    const requests = await listRequestsByDonor(req.user.id);
    return res.json({ requests });
  }

  const requests = await listRequests();
  return res.json({ requests });
});

export const updateRequestStatus = asyncHandler(async (req, res) => {
  const request = await getRequestById(req.params.id);

  if (!request) {
    return res.status(404).json({ message: "Request not found." });
  }

  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ message: "A status value is required." });
  }

  if (req.user.role === ROLES.RECEIVER && !["completed"].includes(status)) {
    return res.status(403).json({ message: "Receivers can only complete approved pickups." });
  }

  if (
    req.user.role === ROLES.DONOR &&
    !["approved", "rejected", "picked-up"].includes(status)
  ) {
    return res.status(403).json({ message: "Donors can approve, reject, or mark pickup progress." });
  }

  if (req.user.role === ROLES.DONOR && request.donorId !== req.user.id) {
    return res.status(403).json({ message: "You can only manage requests for your listings." });
  }

  if (req.user.role === ROLES.RECEIVER && request.receiverId !== req.user.id) {
    return res.status(403).json({ message: "You can only manage your own requests." });
  }

  const updatedRequest = await updateRequest(req.params.id, { status });
  const listing = await getListingById(request.listingId);

  if (listing) {
    if (status === "approved") {
      await updateListing(listing.id, { status: "reserved" });
    }

    if (status === "rejected") {
      const donorRequests = await listRequestsByDonor(request.donorId);
      const hasAnotherLiveRequest = donorRequests.some(
        (item) => item.listingId === listing.id && item.id !== request.id && item.status === "approved"
      );

      await updateListing(listing.id, { status: hasAnotherLiveRequest ? "reserved" : "available" });
    }

    if (["picked-up", "completed"].includes(status)) {
      await updateListing(listing.id, { status: "picked-up" });
    }
  }

  if (req.user.role !== ROLES.RECEIVER) {
    const receiverNotification = await createNotification({
      targetUserId: request.receiverId,
      title: "Request status updated",
      message: `Your request is now ${status.replace("-", " ")}.`,
      type: "status",
      metadata: { requestId: request.id, listingId: request.listingId },
    });

    emitToUser(request.receiverId, "request:updated", updatedRequest);
    emitToUser(request.receiverId, "notification:new", receiverNotification);
  }

  if (status === "approved") {
    const donorNotification = await createNotification({
      roleAudience: ROLES.ADMIN,
      title: "Active redistribution in progress",
      message: `${request.receiverOrganization || request.receiverName} is collecting ${listing?.foodName}.`,
      type: "impact",
      metadata: { requestId: request.id, listingId: request.listingId },
    });

    emitToRole(ROLES.ADMIN, "notification:new", donorNotification);
  }

  if (req.user.role === ROLES.RECEIVER && status === "completed") {
    const donorNotification = await createNotification({
      targetUserId: request.donorId,
      title: "Pickup confirmed complete",
      message: `${request.receiverOrganization || request.receiverName} closed the pickup cycle.`,
      type: "impact",
      metadata: { requestId: request.id, listingId: request.listingId },
    });

    emitToUser(request.donorId, "notification:new", donorNotification);
  }

  res.json({ request: updatedRequest });
});
