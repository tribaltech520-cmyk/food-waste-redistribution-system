import { Clock3, MapPin, Send, Users } from "lucide-react";
import { useState } from "react";
import StatusBadge from "../common/StatusBadge.jsx";

function ListingCard({ listing, onRequest, loading }) {
  const [quantityRequested, setQuantityRequested] = useState(listing.quantity);
  const [pickupNote, setPickupNote] = useState("");

  return (
    <div className="glass-panel rounded-4xl p-5 shadow-soft">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="font-display text-xl font-semibold text-white">{listing.foodName}</p>
          <p className="mt-1 text-sm text-white/70">{listing.donorOrganization || listing.donorName}</p>
        </div>
        <StatusBadge value={listing.status} />
      </div>
      <div className="grid gap-3 text-sm text-white/75">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-apricot" />
          <span>{listing.quantity} people served</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-mint" />
          <span>
            {listing.location.label}
            {listing.distanceKm ? ` • ${listing.distanceKm} km away` : ""}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Clock3 className="h-4 w-4 text-lagoon" />
          <span>Expires {new Date(listing.expiryTime).toLocaleString()}</span>
        </div>
      </div>
      <div className="mt-4 space-y-3 rounded-3xl border border-white/10 bg-white/5 p-4">
        <label className="space-y-2">
          <span className="text-sm text-white/75">Quantity requested</span>
          <input
            min="1"
            max={listing.quantity}
            type="number"
            value={quantityRequested}
            onChange={(event) => setQuantityRequested(Number(event.target.value))}
            className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm text-white/75">Pickup note</span>
          <textarea
            rows="2"
            value={pickupNote}
            onChange={(event) => setPickupNote(event.target.value)}
            placeholder="Arrival ETA, vehicle details, packaging requests..."
            className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none"
          />
        </label>
        <button
          disabled={loading || listing.status === "picked-up"}
          onClick={() => onRequest(listing, quantityRequested, pickupNote)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-mint via-lagoon to-plum px-5 py-3 font-semibold text-ink transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {loading ? "Sending request..." : "Request Pickup"}
        </button>
      </div>
    </div>
  );
}

export default ListingCard;
