import { getJourneyInfo, getReturnJourneyInfo, getDestinationNearestCity, travelModes } from "./journey";

export interface TripPlan {
  destinationId: string;
  startCityId: string;
  travelModeId: string;
  startDate: string;
  endDate: string;
  numPeople: number;
  budgetCategory: "budget" | "moderate" | "luxury";
  itinerary: DayPlan[];
  journey: JourneyDetail | null;
  returnJourney: JourneyDetail | null;
  totalCost: CostDetail;
}

export interface DayPlan {
  day: number;
  date: string;
  activities: string[];
  hotel: string;
  meals: string[];
}

export interface CostDetail {
  travel: number;
  accommodation: number;
  food: number;
  activities: number;
  events: number;
  total: number;
  currency: string;
}

export interface JourneyDetail {
  fromCity: string;
  toCity: string;
  distanceKm: number;
  mode: string;
  estimatedHours: number;
  cost: number;
}

export function generateTripPlan(
  destinationId: string,
  startCityId: string,
  travelModeId: string,
  startDate: string,
  endDate: string,
  numPeople: number,
  budgetCategory: "budget" | "moderate" | "luxury"
): TripPlan {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const days = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1);

  const costMultiplier = budgetCategory === "budget" ? 1 : budgetCategory === "moderate" ? 2.2 : 5.5;
  const baseDailyCost = 5000;

  const dailyAccommodation = Math.round(baseDailyCost * 0.35 * costMultiplier);
  const dailyFood = Math.round(baseDailyCost * 0.2 * costMultiplier);
  const dailyActivities = Math.round(baseDailyCost * 0.1 * costMultiplier);
  const dailyEvents = Math.round(baseDailyCost * 0.05 * costMultiplier);

  // Journey calculation
  const destCity = getDestinationNearestCity(destinationId);
  const selectedMode = travelModes.find((m) => m.id === travelModeId) || travelModes[1];

  let journeyDetail: JourneyDetail | null = null;
  let returnJourneyDetail: JourneyDetail | null = null;
  let journeyCost = 0;

  if (startCityId && destCity && startCityId !== destCity.id) {
    const journey = getJourneyInfo(startCityId, destCity.id, selectedMode, numPeople);
    const returnJourney = getReturnJourneyInfo(startCityId, destCity.id, selectedMode, numPeople);

    if (journey) {
      journeyDetail = {
        fromCity: journey.fromCity.name,
        toCity: journey.toCity.name,
        distanceKm: journey.distanceKm,
        mode: journey.mode.name,
        estimatedHours: journey.estimatedHours,
        cost: journey.cost,
      };
      journeyCost += journey.cost;
    }

    if (returnJourney) {
      returnJourneyDetail = {
        fromCity: returnJourney.fromCity.name,
        toCity: returnJourney.toCity.name,
        distanceKm: returnJourney.distanceKm,
        mode: returnJourney.mode.name,
        estimatedHours: returnJourney.estimatedHours,
        cost: returnJourney.cost,
      };
      journeyCost += returnJourney.cost;
    }
  }

  // Fallback if no route found
  if (journeyCost === 0 && startCityId) {
    const fallbackMultiplier = budgetCategory === "budget" ? 1 : budgetCategory === "moderate" ? 2 : 4;
    journeyCost = Math.round(numPeople * 3000 * fallbackMultiplier);
  }

  const itinerary: DayPlan[] = [];
  for (let i = 0; i < days; i++) {
    const date = new Date(start);
    date.setDate(date.getDate() + i);
    const dayActivities = getActivitiesForDay(i, destinationId);
    itinerary.push({
      day: i + 1,
      date: date.toISOString().split("T")[0],
      activities: dayActivities,
      hotel: getHotelForBudget(budgetCategory),
      meals: getMealsForBudget(budgetCategory),
    });
  }

  const totalAccommodation = dailyAccommodation * days;
  const totalFood = dailyFood * days * numPeople;
  const totalActivities = dailyActivities * days * numPeople;
  const totalEvents = dailyEvents * days * numPeople;

  return {
    destinationId,
    startCityId,
    travelModeId,
    startDate,
    endDate,
    numPeople,
    budgetCategory,
    itinerary,
    journey: journeyDetail,
    returnJourney: returnJourneyDetail,
    totalCost: {
      travel: journeyCost,
      accommodation: totalAccommodation,
      food: totalFood,
      activities: totalActivities,
      events: totalEvents,
      total: journeyCost + totalAccommodation + totalFood + totalActivities + totalEvents,
      currency: "INR",
    },
  };
}

function getActivitiesForDay(dayIndex: number, _destinationId: string): string[] {
  const activitySets = [
    ["Arrival & Check-in", "Local Exploration", "Welcome Dinner"],
    ["Sightseeing Tour", "Cultural Experience", "Local Cuisine Tasting"],
    ["Adventure Activity", "Shopping", "Evening Entertainment"],
    ["Nature Walk", "Photography Session", "Relaxation & Spa"],
    ["Heritage Visit", "Local Market Tour", "Farewell Dinner"],
  ];
  return activitySets[dayIndex % activitySets.length];
}

function getHotelForBudget(budget: string): string {
  const hotels = {
    budget: "Standard Guest House / Hostel",
    moderate: "Comfort Hotel / Boutique Stay",
    luxury: "Premium Resort / Heritage Palace",
  };
  return hotels[budget as keyof typeof hotels];
}

function getMealsForBudget(budget: string): string[] {
  const meals = {
    budget: ["Local Dhaba Breakfast", "Street Food Lunch", "Budget Restaurant Dinner"],
    moderate: ["Hotel Breakfast", "Mid-range Restaurant Lunch", "Fine Dining Dinner"],
    luxury: ["Buffet Breakfast", "Gourmet Lunch", "Multi-course Dinner with Wine"],
  };
  return meals[budget as keyof typeof meals];
}
