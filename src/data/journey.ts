export interface City {
  id: string;
  name: string;
  state: string;
}

export interface TravelMode {
  id: string;
  name: string;
  icon: string;
  costPerKm: number;
  speedKmPerHr: number;
}

export interface JourneyRoute {
  from: string;
  to: string;
  distanceKm: number;
  estimatedHours: Record<string, number>;
}

export const cities: City[] = [
  { id: "delhi", name: "Delhi", state: "Delhi" },
  { id: "mumbai", name: "Mumbai", state: "Maharashtra" },
  { id: "bangalore", name: "Bangalore", state: "Karnataka" },
  { id: "chennai", name: "Chennai", state: "Tamil Nadu" },
  { id: "hyderabad", name: "Hyderabad", state: "Telangana" },
  { id: "kolkata", name: "Kolkata", state: "West Bengal" },
  { id: "pune", name: "Pune", state: "Maharashtra" },
  { id: "ahmedabad", name: "Ahmedabad", state: "Gujarat" },
  { id: "jaipur-city", name: "Jaipur", state: "Rajasthan" },
  { id: "lucknow", name: "Lucknow", state: "Uttar Pradesh" },
  { id: "chandigarh", name: "Chandigarh", state: "Chandigarh" },
  { id: "cochin", name: "Kochi", state: "Kerala" },
  { id: "goa-city", name: "Panjim (Goa)", state: "Goa" },
  { id: "mangalore", name: "Mangalore", state: "Karnataka" },
];

export const travelModes: TravelMode[] = [
  { id: "bus", name: "Bus", icon: "Bus", costPerKm: 1.5, speedKmPerHr: 50 },
  { id: "train", name: "Train", icon: "Train", costPerKm: 2.0, speedKmPerHr: 80 },
  { id: "flight", name: "Flight", icon: "Plane", costPerKm: 6.0, speedKmPerHr: 600 },
  { id: "car", name: "Self-Drive", icon: "Car", costPerKm: 3.5, speedKmPerHr: 60 },
];

// Destination ID to nearest city mapping
export const destinationCityMap: Record<string, string> = {
  goa: "goa-city",
  manali: "chandigarh",
  pondicherry: "chennai",
  dubai: "mumbai",
  jaipur: "jaipur-city",
  kerala: "cochin",
  ooty: "bangalore",
  coorg: "bangalore",
  tirumala: "chennai",
  "kukke-subramanya": "bangalore",
};

// Distance matrix (approximate road distance in km)
const routes: JourneyRoute[] = [
  // Delhi connections
  { from: "delhi", to: "mumbai", distanceKm: 1420, estimatedHours: { bus: 28, train: 16, flight: 2, car: 24 } },
  { from: "delhi", to: "bangalore", distanceKm: 2150, estimatedHours: { bus: 40, train: 28, flight: 3, car: 36 } },
  { from: "delhi", to: "chennai", distanceKm: 2200, estimatedHours: { bus: 42, train: 30, flight: 3, car: 38 } },
  { from: "delhi", to: "hyderabad", distanceKm: 1550, estimatedHours: { bus: 30, train: 22, flight: 2.5, car: 26 } },
  { from: "delhi", to: "kolkata", distanceKm: 1460, estimatedHours: { bus: 28, train: 17, flight: 2, car: 24 } },
  { from: "delhi", to: "pune", distanceKm: 1530, estimatedHours: { bus: 30, train: 20, flight: 2.5, car: 26 } },
  { from: "delhi", to: "ahmedabad", distanceKm: 940, estimatedHours: { bus: 18, train: 12, flight: 1.5, car: 16 } },
  { from: "delhi", to: "jaipur-city", distanceKm: 280, estimatedHours: { bus: 6, train: 4, flight: 1, car: 5 } },
  { from: "delhi", to: "lucknow", distanceKm: 530, estimatedHours: { bus: 10, train: 6, flight: 1.5, car: 8 } },
  { from: "delhi", to: "chandigarh", distanceKm: 250, estimatedHours: { bus: 5, train: 3.5, flight: 1, car: 4 } },

  // Mumbai connections
  { from: "mumbai", to: "bangalore", distanceKm: 980, estimatedHours: { bus: 18, train: 22, flight: 1.5, car: 16 } },
  { from: "mumbai", to: "chennai", distanceKm: 1330, estimatedHours: { bus: 24, train: 22, flight: 2, car: 22 } },
  { from: "mumbai", to: "hyderabad", distanceKm: 710, estimatedHours: { bus: 14, train: 12, flight: 1.5, car: 12 } },
  { from: "mumbai", to: "pune", distanceKm: 150, estimatedHours: { bus: 3, train: 3, flight: 0.8, car: 3 } },
  { from: "mumbai", to: "ahmedabad", distanceKm: 530, estimatedHours: { bus: 10, train: 6, flight: 1.5, car: 9 } },
  { from: "mumbai", to: "goa-city", distanceKm: 560, estimatedHours: { bus: 12, train: 10, flight: 1.5, car: 10 } },
  { from: "mumbai", to: "cochin", distanceKm: 1360, estimatedHours: { bus: 26, train: 20, flight: 2, car: 24 } },

  // Bangalore connections
  { from: "bangalore", to: "chennai", distanceKm: 350, estimatedHours: { bus: 7, train: 5, flight: 1, car: 6 } },
  { from: "bangalore", to: "hyderabad", distanceKm: 570, estimatedHours: { bus: 11, train: 10, flight: 1.5, car: 10 } },
  { from: "bangalore", to: "cochin", distanceKm: 550, estimatedHours: { bus: 11, train: 9, flight: 1.5, car: 10 } },
  { from: "bangalore", to: "goa-city", distanceKm: 560, estimatedHours: { bus: 12, train: 12, flight: 1.5, car: 10 } },
  { from: "bangalore", to: "mangalore", distanceKm: 350, estimatedHours: { bus: 7, train: 8, flight: 1, car: 6 } },
  { from: "bangalore", to: "pune", distanceKm: 840, estimatedHours: { bus: 16, train: 18, flight: 1.5, car: 14 } },

  // Chennai connections
  { from: "chennai", to: "hyderabad", distanceKm: 630, estimatedHours: { bus: 12, train: 10, flight: 1.5, car: 10 } },
  { from: "chennai", to: "cochin", distanceKm: 680, estimatedHours: { bus: 13, train: 10, flight: 1.5, car: 12 } },
  { from: "chennai", to: "mangalore", distanceKm: 700, estimatedHours: { bus: 14, train: 12, flight: 1.5, car: 12 } },

  // Hyderabad connections
  { from: "hyderabad", to: "pune", distanceKm: 560, estimatedHours: { bus: 11, train: 10, flight: 1.5, car: 10 } },
  { from: "hyderabad", to: "cochin", distanceKm: 1150, estimatedHours: { bus: 22, train: 18, flight: 2, car: 20 } },

  // Pune connections
  { from: "pune", to: "goa-city", distanceKm: 430, estimatedHours: { bus: 9, train: 8, flight: 1.5, car: 8 } },
  { from: "pune", to: "ahmedabad", distanceKm: 660, estimatedHours: { bus: 13, train: 9, flight: 1.5, car: 12 } },

  // Goa connections
  { from: "goa-city", to: "cochin", distanceKm: 820, estimatedHours: { bus: 16, train: 12, flight: 1.5, car: 14 } },
  { from: "goa-city", to: "mangalore", distanceKm: 370, estimatedHours: { bus: 8, train: 6, flight: 1, car: 7 } },

  // Shorter connections
  { from: "ahmedabad", to: "jaipur-city", distanceKm: 670, estimatedHours: { bus: 13, train: 10, flight: 1.5, car: 11 } },
  { from: "chandigarh", to: "jaipur-city", distanceKm: 500, estimatedHours: { bus: 10, train: 7, flight: 1.5, car: 8 } },
  { from: "lucknow", to: "chandigarh", distanceKm: 720, estimatedHours: { bus: 14, train: 9, flight: 1.5, car: 12 } },
  { from: "cochin", to: "mangalore", distanceKm: 380, estimatedHours: { bus: 8, train: 7, flight: 1, car: 7 } },
];

function getRouteKey(from: string, to: string): string {
  return [from, to].sort().join("-");
}

const routeMap = new Map<string, JourneyRoute>();
routes.forEach((r) => {
  routeMap.set(getRouteKey(r.from, r.to), r);
});

export interface JourneyInfo {
  fromCity: City;
  toCity: City;
  distanceKm: number;
  mode: TravelMode;
  estimatedHours: number;
  cost: number;
}

export function getJourneyInfo(fromCityId: string, toCityId: string, mode: TravelMode, numPeople: number): JourneyInfo | null {
  const fromCity = cities.find((c) => c.id === fromCityId);
  const toCity = cities.find((c) => c.id === toCityId);
  if (!fromCity || !toCity) return null;

  if (fromCityId === toCityId) {
    return {
      fromCity,
      toCity,
      distanceKm: 0,
      mode,
      estimatedHours: 0,
      cost: 0,
    };
  }

  const route = routeMap.get(getRouteKey(fromCityId, toCityId));
  if (!route) return null;

  const cost = Math.round(route.distanceKm * mode.costPerKm * numPeople);
  const estimatedHours = route.estimatedHours[mode.id] || Math.round(route.distanceKm / mode.speedKmPerHr * 10) / 10;

  return {
    fromCity,
    toCity,
    distanceKm: route.distanceKm,
    mode,
    estimatedHours,
    cost,
  };
}

export function getReturnJourneyInfo(fromCityId: string, toCityId: string, mode: TravelMode, numPeople: number): JourneyInfo | null {
  return getJourneyInfo(toCityId, fromCityId, mode, numPeople);
}

export function getDestinationNearestCity(destinationId: string): City | undefined {
  const cityId = destinationCityMap[destinationId];
  if (!cityId) return undefined;
  return cities.find((c) => c.id === cityId);
}
