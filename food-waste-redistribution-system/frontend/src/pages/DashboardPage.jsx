import { motion } from "framer-motion";
import {
  CalendarClock,
  ChartNoAxesCombined,
  CheckCircle2,
  ClipboardList,
  HandHeart,
  HeartHandshake,
  MapPinned,
  PackageCheck,
  Shield,
  TimerReset,
  Truck,
  UsersRound,
} from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import LoadingSkeleton from "../components/common/LoadingSkeleton.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import StatusBadge from "../components/common/StatusBadge.jsx";
import ImpactChart from "../components/dashboard/ImpactChart.jsx";
import NotificationPanel from "../components/dashboard/NotificationPanel.jsx";
import SummaryCard from "../components/dashboard/SummaryCard.jsx";
import ListingForm from "../components/donor/ListingForm.jsx";
import ImpactMap from "../components/map/ImpactMap.jsx";
import FilterPanel from "../components/receiver/FilterPanel.jsx";
import ListingCard from "../components/receiver/ListingCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import AppShell from "../layouts/AppShell.jsx";
import { API_URL, apiRequest } from "../lib/api.js";

const initialFilters = {
  maxDistance: "10",
  minQuantity: "1",
};

function DashboardPage() {
  const navigate = useNavigate();
  const { currentUser, token, logout } = useAuth();
  const [summary, setSummary] = useState(null);
  const [listings, setListings] = useState([]);
  const [myListings, setMyListings] = useState([]);
  const [requests, setRequests] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const deferredFilters = useDeferredValue(filters);
  const filtersRef = useRef(deferredFilters);
  const [loading, setLoading] = useState({
    dashboard: true,
    listings: true,
    myListings: true,
    requests: true,
    notifications: true,
    action: false,
  });
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  const isDonor = currentUser.role === "donor";
  const isReceiver = currentUser.role === "receiver";
  const isAdmin = currentUser.role === "admin";

  const setLoadingState = (key, value) => {
    setLoading((current) => ({ ...current, [key]: value }));
  };

  const buildListingPath = (activeFilters = filtersRef.current) => {
    const params = new URLSearchParams();

    if (currentUser.location?.lat && currentUser.location?.lng) {
      params.set("lat", currentUser.location.lat);
      params.set("lng", currentUser.location.lng);
    }

    if (isReceiver) {
      params.set("maxDistance", activeFilters.maxDistance);
      params.set("minQuantity", activeFilters.minQuantity);
    }

    return `/api/listings?${params.toString()}`;
  };

  const loadSummary = async () => {
    setLoadingState("dashboard", true);

    try {
      const data = await apiRequest("/api/dashboard/summary", { token });
      setSummary(data);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoadingState("dashboard", false);
    }
  };

  const loadListings = async (activeFilters = filtersRef.current) => {
    setLoadingState("listings", true);

    try {
      const data = await apiRequest(buildListingPath(activeFilters), { token });
      setListings(data.listings);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoadingState("listings", false);
    }
  };

  const loadMyListings = async () => {
    if (!isDonor && !isAdmin) {
      return;
    }

    setLoadingState("myListings", true);

    try {
      const data = await apiRequest("/api/listings/mine", { token });
      setMyListings(data.listings);
    } catch (loadError) {
      if (isAdmin) {
        setMyListings([]);
      } else {
        setError(loadError.message);
      }
    } finally {
      setLoadingState("myListings", false);
    }
  };

  const loadRequests = async () => {
    setLoadingState("requests", true);

    try {
      const data = await apiRequest("/api/requests/mine", { token });
      setRequests(data.requests);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoadingState("requests", false);
    }
  };

  const loadNotifications = async () => {
    setLoadingState("notifications", true);

    try {
      const data = await apiRequest("/api/notifications", { token });
      setNotifications(data.notifications);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoadingState("notifications", false);
    }
  };

  const refreshAll = async (activeFilters = filtersRef.current) => {
    await Promise.all([
      loadSummary(),
      loadListings(activeFilters),
      loadRequests(),
      loadNotifications(),
      ...(isDonor || isAdmin ? [loadMyListings()] : []),
    ]);
  };

  useEffect(() => {
    filtersRef.current = deferredFilters;
  }, [deferredFilters]);

  useEffect(() => {
    refreshAll(deferredFilters);
  }, [deferredFilters]);

  useEffect(() => {
    const socket = io(API_URL, {
      query: {
        role: currentUser.role,
        userId: currentUser.id,
      },
    });

    const syncFromSocket = () => {
      refreshAll(filtersRef.current);
    };

    socket.on("listing:new", syncFromSocket);
    socket.on("request:new", syncFromSocket);
    socket.on("request:updated", syncFromSocket);
    socket.on("notification:new", syncFromSocket);

    return () => {
      socket.disconnect();
    };
  }, [currentUser.id, currentUser.role]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleCreateListing = async (payload) => {
    setLoadingState("action", true);
    setFeedback("");
    setError("");

    try {
      await apiRequest("/api/listings", {
        method: "POST",
        body: payload,
        token,
      });
      setFeedback("Listing published successfully.");
      await refreshAll(filtersRef.current);
    } catch (submissionError) {
      setError(submissionError.message);
    } finally {
      setLoadingState("action", false);
    }
  };

  const handleListingStatusUpdate = async (listingId, status) => {
    setLoadingState("action", true);
    setFeedback("");
    setError("");

    try {
      await apiRequest(`/api/listings/${listingId}/status`, {
        method: "PATCH",
        body: { status },
        token,
      });
      setFeedback(`Listing marked as ${status.replace("-", " ")}.`);
      await refreshAll(filtersRef.current);
    } catch (updateError) {
      setError(updateError.message);
    } finally {
      setLoadingState("action", false);
    }
  };

  const handleRequestCreate = async (listing, quantityRequested, pickupNote) => {
    setLoadingState("action", true);
    setFeedback("");
    setError("");

    try {
      await apiRequest("/api/requests", {
        method: "POST",
        body: {
          listingId: listing.id,
          quantityRequested,
          pickupNote,
        },
        token,
      });
      setFeedback(`Request sent for ${listing.foodName}.`);
      await refreshAll(filtersRef.current);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoadingState("action", false);
    }
  };

  const handleRequestStatusUpdate = async (requestId, status) => {
    setLoadingState("action", true);
    setFeedback("");
    setError("");

    try {
      await apiRequest(`/api/requests/${requestId}/status`, {
        method: "PATCH",
        body: { status },
        token,
      });
      setFeedback(`Request updated to ${status.replace("-", " ")}.`);
      await refreshAll(filtersRef.current);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoadingState("action", false);
    }
  };

  const summaryCards = useMemo(() => {
    if (!summary) {
      return [];
    }

    if (isDonor) {
      return [
        {
          icon: ClipboardList,
          label: "Listings published",
          value: summary.stats.totalListings,
          detail: "All-time rescue offers from your organization.",
          accent: "linear-gradient(90deg, #ff8f70, #ffc857)",
        },
        {
          icon: PackageCheck,
          label: "Active listings",
          value: summary.stats.activeListings,
          detail: "Live opportunities currently visible to receivers.",
          accent: "linear-gradient(90deg, #6fe7b1, #49d0ff)",
        },
        {
          icon: TimerReset,
          label: "Pending requests",
          value: summary.stats.pendingRequests,
          detail: "Awaiting your approval or pickup coordination.",
          accent: "linear-gradient(90deg, #ffc857, #ff8f70)",
        },
        {
          icon: HeartHandshake,
          label: "Meals saved",
          value: summary.stats.mealsSaved,
          detail: "Potential people served through your surplus food.",
          accent: "linear-gradient(90deg, #7a5cff, #49d0ff)",
        },
      ];
    }

    if (isReceiver) {
      return [
        {
          icon: MapPinned,
          label: "Nearby listings",
          value: summary.stats.nearbyListings,
          detail: "Available rescue opportunities around your base location.",
          accent: "linear-gradient(90deg, #49d0ff, #6fe7b1)",
        },
        {
          icon: CheckCircle2,
          label: "Approved pickups",
          value: summary.stats.approvedPickups,
          detail: "Requests that are ready for collection.",
          accent: "linear-gradient(90deg, #6fe7b1, #ffc857)",
        },
        {
          icon: Truck,
          label: "Completed pickups",
          value: summary.stats.completedPickups,
          detail: "Successfully closed food collection runs.",
          accent: "linear-gradient(90deg, #7a5cff, #ff8f70)",
        },
        {
          icon: HandHeart,
          label: "Meals unlocked",
          value: summary.stats.impactMeals,
          detail: "Meals secured for the community through your requests.",
          accent: "linear-gradient(90deg, #ff8f70, #7a5cff)",
        },
      ];
    }

    return [
      {
        icon: UsersRound,
        label: "Total users",
        value: summary.stats.totalUsers,
        detail: "Combined donors, receivers, and admins in the system.",
        accent: "linear-gradient(90deg, #ff8f70, #7a5cff)",
      },
      {
        icon: Shield,
        label: "Active listings",
        value: summary.stats.activeListings,
        detail: "Listings still moving through the rescue workflow.",
        accent: "linear-gradient(90deg, #6fe7b1, #49d0ff)",
      },
      {
        icon: HeartHandshake,
        label: "Successful pickups",
        value: summary.stats.successfulPickups,
        detail: "Completed rescue cycles recorded across the network.",
        accent: "linear-gradient(90deg, #ffc857, #ff8f70)",
      },
      {
        icon: ChartNoAxesCombined,
        label: "Donor vs receiver mix",
        value: `${summary.stats.donors}:${summary.stats.receivers}`,
        detail: "A healthy marketplace keeps both sides growing together.",
        accent: "linear-gradient(90deg, #7a5cff, #49d0ff)",
      },
    ];
  }, [summary, isDonor, isReceiver]);

  return (
    <motion.main
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45 }}
    >
      <AppShell user={currentUser} onLogout={handleLogout}>
        {feedback ? (
          <div className="rounded-3xl border border-emerald-300/20 bg-emerald-300/10 px-5 py-4 text-sm text-emerald-100">
            {feedback}
          </div>
        ) : null}
        {error ? (
          <div className="rounded-3xl border border-rose-300/20 bg-rose-300/10 px-5 py-4 text-sm text-rose-100">
            {error}
          </div>
        ) : null}

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {loading.dashboard
            ? Array.from({ length: 4 }).map((_, index) => (
                <LoadingSkeleton key={index} className="h-40 rounded-4xl" />
              ))
            : summaryCards.map((card) => <SummaryCard key={card.label} {...card} />)}
        </section>

        {isDonor ? (
          <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-6">
              <ListingForm onSubmit={handleCreateListing} loading={loading.action} />
              <ImpactChart
                data={summary?.charts?.contributionTrend || []}
                dataKey="meals"
                title="Weekly contribution pulse"
                subtitle="A simple visual of how your donation flow is growing over time."
              />
            </div>
            <NotificationPanel notifications={notifications} />
          </div>
        ) : null}

        {isReceiver ? (
          <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
            <div className="space-y-6">
              <FilterPanel
                filters={filters}
                onChange={(name, value) => setFilters((current) => ({ ...current, [name]: value }))}
              />
              <NotificationPanel notifications={notifications} />
            </div>
            <ImpactChart
              data={summary?.charts?.impactTrend || []}
              dataKey="rescued"
              title="Rescue impact trend"
              subtitle="Track the meals your team is unlocking week after week."
              stroke="#6fe7b1"
              fill="#49d0ff"
            />
          </div>
        ) : null}

        {isAdmin ? (
          <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
            <NotificationPanel notifications={notifications} />
            <ImpactChart
              data={summary?.charts?.rescueTrend || []}
              dataKey="meals"
              title="Network rescue velocity"
              subtitle="Admin-facing view of how many meals the ecosystem is moving."
              stroke="#ffc857"
              fill="#ff8f70"
            />
          </div>
        ) : null}

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="glass-panel rounded-4xl p-6 shadow-soft">
              <SectionHeading
                badge={isReceiver ? "Nearby food" : "Network activity"}
                title={isReceiver ? "Listings around you" : "Live food map"}
                description={
                  isReceiver
                    ? "Browse rescue-ready food based on your travel range and serving needs."
                    : "Keep an eye on live donation activity across the network."
                }
              />
              <div className="mt-6">
                <ImpactMap listings={listings} viewerLocation={currentUser.location} />
              </div>
            </div>

            {isReceiver ? (
              <div className="space-y-4">
                <SectionHeading
                  badge="Action queue"
                  title="Request food pickups"
                  description="Each request updates the donor instantly and moves through a simple approval flow."
                />
                <div className="grid gap-4 lg:grid-cols-2">
                  {loading.listings
                    ? Array.from({ length: 4 }).map((_, index) => (
                        <LoadingSkeleton key={index} className="h-[360px] rounded-4xl" />
                      ))
                    : listings.map((listing) => (
                        <ListingCard
                          key={listing.id}
                          listing={listing}
                          onRequest={handleRequestCreate}
                          loading={loading.action}
                        />
                      ))}
                </div>
              </div>
            ) : null}

            {isDonor ? (
              <div className="glass-panel rounded-4xl p-6 shadow-soft">
                <SectionHeading
                  badge="Listing management"
                  title="Your current listings"
                  description="Update listing statuses as requests move from approval to pickup."
                />
                <div className="mt-6 space-y-4">
                  {loading.myListings ? (
                    Array.from({ length: 3 }).map((_, index) => (
                      <LoadingSkeleton key={index} className="h-36 rounded-4xl" />
                    ))
                  ) : myListings.length ? (
                    myListings.map((listing) => (
                      <div
                        key={listing.id}
                        className="rounded-4xl border border-white/10 bg-white/5 p-5"
                      >
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-3">
                              <p className="font-display text-xl font-semibold text-white">
                                {listing.foodName}
                              </p>
                              <StatusBadge value={listing.status} />
                            </div>
                            <p className="mt-2 text-sm text-white/70">
                              {listing.quantity} servings • {listing.location.label} • Expires{" "}
                              {new Date(listing.expiryTime).toLocaleString()}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-3">
                            <button
                              onClick={() => handleListingStatusUpdate(listing.id, "reserved")}
                              className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
                            >
                              Mark Reserved
                            </button>
                            <button
                              onClick={() => handleListingStatusUpdate(listing.id, "picked-up")}
                              className="rounded-full bg-gradient-to-r from-mint to-lagoon px-4 py-2 text-sm font-semibold text-ink transition hover:scale-[1.02]"
                            >
                              Mark Picked Up
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="rounded-4xl border border-dashed border-white/10 bg-white/5 p-6 text-sm text-white/60">
                      No listings yet. Publish your first surplus meal batch to activate the network.
                    </div>
                  )}
                </div>
              </div>
            ) : null}
          </div>

          <div className="space-y-6">
            <div className="glass-panel rounded-4xl p-6 shadow-soft">
              <SectionHeading
                badge={isDonor ? "Requests" : isReceiver ? "My activity" : "Recent workflow"}
                title={
                  isDonor
                    ? "Incoming requests"
                    : isReceiver
                      ? "Your request tracker"
                      : "Recent system requests"
                }
                description={
                  isDonor
                    ? "Approve, reject, and keep pickup coordination moving."
                    : isReceiver
                      ? "Track each request from pending review to pickup completion."
                      : "A quick admin snapshot of current redistribution activity."
                }
              />
              <div className="mt-6 space-y-4">
                {loading.requests ? (
                  Array.from({ length: 4 }).map((_, index) => (
                    <LoadingSkeleton key={index} className="h-32 rounded-4xl" />
                  ))
                ) : requests.length ? (
                  requests.map((request) => (
                    <div key={request.id} className="rounded-4xl border border-white/10 bg-white/5 p-5">
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <p className="font-display text-lg font-semibold text-white">
                              {request.receiverOrganization || request.receiverName}
                            </p>
                            <StatusBadge value={request.status} />
                          </div>
                          <p className="mt-2 text-sm text-white/70">
                            Requested {request.quantityRequested} servings
                          </p>
                          {request.pickupNote ? (
                            <p className="mt-2 text-sm text-white/60">"{request.pickupNote}"</p>
                          ) : null}
                        </div>
                        <div className="flex flex-wrap gap-3">
                          {isDonor ? (
                            <>
                              <button
                                onClick={() => handleRequestStatusUpdate(request.id, "approved")}
                                className="rounded-full bg-gradient-to-r from-mint to-lagoon px-4 py-2 text-sm font-semibold text-ink transition hover:scale-[1.02]"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleRequestStatusUpdate(request.id, "rejected")}
                                className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
                              >
                                Reject
                              </button>
                            </>
                          ) : null}
                          {isReceiver && request.status === "approved" ? (
                            <button
                              onClick={() => handleRequestStatusUpdate(request.id, "completed")}
                              className="rounded-full bg-gradient-to-r from-apricot to-blush px-4 py-2 text-sm font-semibold text-ink transition hover:scale-[1.02]"
                            >
                              Mark Complete
                            </button>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-4xl border border-dashed border-white/10 bg-white/5 p-6 text-sm text-white/60">
                    Requests will appear here as the rescue workflow picks up.
                  </div>
                )}
              </div>
            </div>

            {isAdmin ? (
              <div className="glass-panel rounded-4xl p-6 shadow-soft">
                <SectionHeading
                  badge="Latest listings"
                  title="High-visibility rescue opportunities"
                  description="Keep the most time-sensitive food opportunities in focus."
                />
                <div className="mt-6 space-y-4">
                  {listings.slice(0, 4).map((listing) => (
                    <div key={listing.id} className="rounded-4xl border border-white/10 bg-white/5 p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-display text-lg font-semibold text-white">{listing.foodName}</p>
                          <p className="mt-2 text-sm text-white/70">
                            {listing.quantity} servings • {listing.location.label}
                          </p>
                        </div>
                        <StatusBadge value={listing.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {!isAdmin ? (
              <div className="glass-panel rounded-4xl p-6 shadow-soft">
                <SectionHeading
                  badge="Highlights"
                  title="Fast glance metrics"
                  description="A few helpful points to keep the next action clear."
                />
                <div className="mt-6 grid gap-4">
                  {(summary?.highlights || []).slice(0, 3).map((item) => (
                    <div key={item.id} className="rounded-4xl border border-white/10 bg-white/5 p-5">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="font-medium text-white">{item.foodName}</p>
                          <p className="mt-2 text-sm text-white/70">{item.location.label}</p>
                        </div>
                        <CalendarClock className="h-5 w-5 text-apricot" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </AppShell>
    </motion.main>
  );
}

export default DashboardPage;
