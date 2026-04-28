import { useMemo } from "react";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

function buildMarker(color) {
  return L.divIcon({
    className: "",
    html: `<div style="width:18px;height:18px;border-radius:999px;background:${color};border:4px solid rgba(255,255,255,0.85);box-shadow:0 0 20px ${color};"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
}

function ImpactMap({ listings = [], viewerLocation }) {
  const listingIcon = useMemo(() => buildMarker("#ff8f70"), []);
  const viewerIcon = useMemo(() => buildMarker("#6fe7b1"), []);
  const center = viewerLocation
    ? [viewerLocation.lat, viewerLocation.lng]
    : listings[0]
      ? [listings[0].location.lat, listings[0].location.lng]
      : [12.9719, 77.6412];

  return (
    <div className="glass-panel h-[420px] rounded-4xl p-3 shadow-soft">
      <MapContainer center={center} zoom={12} scrollWheelZoom className="rounded-[1.4rem]">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {viewerLocation ? (
          <Marker position={[viewerLocation.lat, viewerLocation.lng]} icon={viewerIcon}>
            <Popup>Your active location</Popup>
          </Marker>
        ) : null}
        {listings.map((listing) => (
          <Marker
            key={listing.id}
            position={[listing.location.lat, listing.location.lng]}
            icon={listingIcon}
          >
            <Popup>
              <div className="space-y-1">
                <p className="font-semibold">{listing.foodName}</p>
                <p>{listing.quantity} people served</p>
                <p>{listing.location.label}</p>
                {listing.distanceKm ? <p>{listing.distanceKm} km away</p> : null}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default ImpactMap;
