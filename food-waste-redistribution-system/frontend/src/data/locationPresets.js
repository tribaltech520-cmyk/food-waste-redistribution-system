export const locationPresets = [
  { id: "indiranagar", label: "Indiranagar, Bengaluru", lat: 12.9719, lng: 77.6412 },
  { id: "koramangala", label: "Koramangala, Bengaluru", lat: 12.9352, lng: 77.6245 },
  { id: "mgroad", label: "MG Road, Bengaluru", lat: 12.9756, lng: 77.6066 },
  { id: "ulsoor", label: "Ulsoor, Bengaluru", lat: 12.9826, lng: 77.6246 },
  { id: "whitefield", label: "Whitefield, Bengaluru", lat: 12.9698, lng: 77.7499 },
  { id: "jayanagar", label: "Jayanagar, Bengaluru", lat: 12.925, lng: 77.5938 },
];

export const locationMap = Object.fromEntries(
  locationPresets.map((location) => [location.id, location])
);
