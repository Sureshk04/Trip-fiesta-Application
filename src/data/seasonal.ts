export interface SeasonalRecommendation {
  season: string;
  months: string[];
  title: string;
  description: string;
  image: string;
  destinationIds: string[];
}

export const seasonalRecommendations: SeasonalRecommendation[] = [
  {
    season: "winter",
    months: ["December", "January", "February"],
    title: "Winter Wonderland",
    description: "Embrace the cold with snow destinations and cozy retreats. Perfect for New Year celebrations and romantic getaways.",
    image: "https://images.pexels.com/photos/301930/pexels-photo-301930.jpeg?auto=compress&cs=tinysrgb&w=800",
    destinationIds: ["manali", "goa", "dubai", "jaipur", "kerala"],
  },
  {
    season: "summer",
    months: ["March", "April", "May"],
    title: "Summer Escapes",
    description: "Beat the heat at refreshing hill stations and coastal havens. Ideal for family vacations and birthday retreats.",
    image: "https://images.pexels.com/photos/1591445/pexels-photo-1591445.jpeg?auto=compress&cs=tinysrgb&w=800",
    destinationIds: ["ooty", "coorg", "manali", "pondicherry"],
  },
  {
    season: "monsoon",
    months: ["June", "July", "August", "September"],
    title: "Monsoon Magic",
    description: "Experience nature at its lushest. Waterfalls, misty hills, and the pitter-patter of rain create an enchanting atmosphere.",
    image: "https://images.pexels.com/photos/3254558/pexels-photo-3254558.jpeg?auto=compress&cs=tinysrgb&w=800",
    destinationIds: ["kerala", "coorg", "goa"],
  },
  {
    season: "autumn",
    months: ["October", "November"],
    title: "Autumn Festivals",
    description: "Festival season at its peak! From Diwali celebrations to wedding season, autumn brings cultural richness and pleasant weather.",
    image: "https://images.pexels.com/photos/3579354/pexels-photo-3579354.jpeg?auto=compress&cs=tinysrgb&w=800",
    destinationIds: ["jaipur", "tirumala", "kukke-subramanya", "kerala"],
  },
];

export function getCurrentSeason(): SeasonalRecommendation {
  const month = new Date().getMonth();
  if (month >= 11 || month <= 1) return seasonalRecommendations[0]; // winter
  if (month >= 2 && month <= 4) return seasonalRecommendations[1]; // summer
  if (month >= 5 && month <= 8) return seasonalRecommendations[2]; // monsoon
  return seasonalRecommendations[3]; // autumn
}

export function getSeasonByMonth(month: number): SeasonalRecommendation {
  if (month >= 11 || month <= 1) return seasonalRecommendations[0];
  if (month >= 2 && month <= 4) return seasonalRecommendations[1];
  if (month >= 5 && month <= 8) return seasonalRecommendations[2];
  return seasonalRecommendations[3];
}
