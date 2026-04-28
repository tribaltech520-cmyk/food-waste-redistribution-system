import { ROLES } from "../constants/roles.js";
import { listListings, listListingsByDonor } from "../repositories/listingRepository.js";
import {
  listRequests,
  listRequestsByDonor,
  listRequestsByReceiver,
} from "../repositories/requestRepository.js";
import { listUsers } from "../repositories/userRepository.js";
import { calculateDistanceKm } from "../services/geoService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

function buildWeeklySeries(items, labelKey) {
  return items
    .slice(0, 7)
    .reverse()
    .map((item, index) => ({
      day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index],
      [labelKey]: item,
    }));
}

export const getDashboardSummary = asyncHandler(async (req, res) => {
  const listings = await listListings();
  const requests = await listRequests();
  const users = await listUsers();

  if (req.user.role === ROLES.DONOR) {
    const myListings = await listListingsByDonor(req.user.id);
    const myRequests = await listRequestsByDonor(req.user.id);

    return res.json({
      stats: {
        totalListings: myListings.length,
        activeListings: myListings.filter((listing) => listing.status !== "picked-up").length,
        pendingRequests: myRequests.filter((request) => request.status === "pending").length,
        mealsSaved: myListings.reduce((sum, listing) => sum + Number(listing.quantity || 0), 0),
      },
      charts: {
        contributionTrend: buildWeeklySeries([12, 18, 10, 24, 20, 32, 28], "meals"),
      },
      highlights: myListings.slice(0, 3),
      requests: myRequests,
    });
  }

  if (req.user.role === ROLES.RECEIVER) {
    const myRequests = await listRequestsByReceiver(req.user.id);
    const nearbyListings = listings
      .map((listing) => ({
        ...listing,
        distanceKm: calculateDistanceKm(req.user.location, listing.location),
      }))
      .filter((listing) => listing.status !== "picked-up")
      .sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));

    return res.json({
      stats: {
        nearbyListings: nearbyListings.length,
        approvedPickups: myRequests.filter((request) => request.status === "approved").length,
        completedPickups: myRequests.filter((request) =>
          ["picked-up", "completed"].includes(request.status)
        ).length,
        impactMeals: myRequests.reduce(
          (sum, request) =>
            ["approved", "picked-up", "completed"].includes(request.status)
              ? sum + Number(request.quantityRequested || 0)
              : sum,
          0
        ),
      },
      charts: {
        impactTrend: buildWeeklySeries([4, 8, 6, 11, 13, 16, 19], "rescued"),
      },
      highlights: nearbyListings.slice(0, 4),
      requests: myRequests,
    });
  }

  const donors = users.filter((user) => user.role === ROLES.DONOR).length;
  const receivers = users.filter((user) => user.role === ROLES.RECEIVER).length;
  const activeListings = listings.filter((listing) => listing.status !== "picked-up").length;
  const successfulPickups = requests.filter((request) =>
    ["picked-up", "completed"].includes(request.status)
  ).length;

  res.json({
    stats: {
      totalUsers: users.length,
      donors,
      receivers,
      activeListings,
      successfulPickups,
    },
    charts: {
      networkTrend: buildWeeklySeries([5, 9, 12, 18, 20, 24, 27], "partners"),
      rescueTrend: buildWeeklySeries([18, 28, 34, 46, 51, 67, 74], "meals"),
    },
    highlights: listings.slice(0, 5),
    requests: requests.slice(0, 8),
  });
});
