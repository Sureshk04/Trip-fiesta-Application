import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { destinations, getDestinationById } from "../data/destinations";
import { generateTripPlan, TripPlan } from "../data/costEstimation";
import { cities, travelModes, getDestinationNearestCity, getJourneyInfo } from "../data/journey";
import {
  Map, Calendar, Users, Wallet, Send, CheckCircle, ArrowRight, Plane, Hotel,
  UtensilsCrossed, Mountain, PartyPopper, MapPin, Clock, Route, Bus, TrainFront, Car
} from "lucide-react";

const modeIconMap: Record<string, React.ReactNode> = {
  bus: <Bus className="w-5 h-5" />,
  train: <TrainFront className="w-5 h-5" />,
  flight: <Plane className="w-5 h-5" />,
  car: <Car className="w-5 h-5" />,
};

export default function TripPlannerPage() {
  const [searchParams] = useSearchParams();
  const preselectedDestination = searchParams.get("destination") || "";

  const [destinationId, setDestinationId] = useState(preselectedDestination);
  const [startCityId, setStartCityId] = useState("");
  const [travelModeId, setTravelModeId] = useState("train");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [numPeople, setNumPeople] = useState(2);
  const [budgetCategory, setBudgetCategory] = useState<"budget" | "moderate" | "luxury">("moderate");
  const [tripPlan, setTripPlan] = useState<TripPlan | null>(null);
  const [emailSent, setEmailSent] = useState(false);
  const [error, setError] = useState("");

  const selectedDestination = destinationId ? getDestinationById(destinationId) : null;
  const destCity = destinationId ? getDestinationNearestCity(destinationId) : null;

  const previewJourney = startCityId && destCity && startCityId !== destCity.id
    ? getJourneyInfo(startCityId, destCity.id, travelModes.find((m) => m.id === travelModeId) || travelModes[1], numPeople)
    : null;

  const handleGeneratePlan = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!destinationId) { setError("Please select a destination"); return; }
    if (!startCityId) { setError("Please select your starting city"); return; }
    if (!startDate) { setError("Please select a start date"); return; }
    if (!endDate) { setError("Please select an end date"); return; }
    if (new Date(endDate) < new Date(startDate)) { setError("End date must be after start date"); return; }
    if (numPeople < 1) { setError("At least 1 person is required"); return; }

    const plan = generateTripPlan(destinationId, startCityId, travelModeId, startDate, endDate, numPeople, budgetCategory);
    setTripPlan(plan);
    setEmailSent(false);
  };

  const handleSendEmail = () => {
    setEmailSent(true);
    setTimeout(() => setEmailSent(false), 3000);
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

  const budgetOptions = [
    { value: "budget" as const, label: "Budget", desc: "Hostels, street food", color: "#10b981", bgColor: "#ecfdf5" },
    { value: "moderate" as const, label: "Moderate", desc: "Hotels, restaurants", color: "#14b8a6", bgColor: "#f0fdfa" },
    { value: "luxury" as const, label: "Luxury", desc: "Resorts, fine dining", color: "#f59e0b", bgColor: "#fffbeb" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
          Trip <span className="text-teal-600 dark:text-teal-400">Planner</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Plan your journey from start to finish with route-based cost estimates
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleGeneratePlan} className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 border border-gray-100 dark:border-gray-700 space-y-5 sticky top-24">
            {error && (
              <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-sm text-red-600 dark:text-red-400">
                {error}
              </div>
            )}

            {/* Starting City */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Starting City</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={startCityId}
                  onChange={(e) => setStartCityId(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all appearance-none"
                >
                  <option value="">Where are you starting from?</option>
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}, {c.state}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Destination */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Destination</label>
              <div className="relative">
                <Map className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={destinationId}
                  onChange={(e) => setDestinationId(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all appearance-none"
                >
                  <option value="">Select a destination</option>
                  {destinations.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}, {d.country}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Travel Mode */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Travel Mode</label>
              <div className="grid grid-cols-4 gap-2">
                {travelModes.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setTravelModeId(mode.id)}
                    className={`p-3 rounded-xl border-2 text-center transition-all flex flex-col items-center gap-1.5 ${
                      travelModeId === mode.id
                        ? "border-teal-500 bg-teal-50 dark:bg-teal-900/20"
                        : "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500"
                    }`}
                  >
                    <span className={travelModeId === mode.id ? "text-teal-600 dark:text-teal-400" : "text-gray-400 dark:text-gray-500"}>
                      {modeIconMap[mode.id]}
                    </span>
                    <span className={`text-xs font-semibold ${travelModeId === mode.id ? "text-teal-700 dark:text-teal-300" : "text-gray-500 dark:text-gray-400"}`}>
                      {mode.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Journey Preview */}
            {previewJourney && (
              <div className="p-4 bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-teal-700 dark:text-teal-300">
                  <Route className="w-4 h-4" /> Route Preview
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">{previewJourney.fromCity.name}</span>
                  <ArrowRight className="w-4 h-4 text-teal-500" />
                  <span className="font-medium">{previewJourney.toCity.name}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1"><Map className="w-3.5 h-3.5" /> {previewJourney.distanceKm} km</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> ~{previewJourney.estimatedHours}h</span>
                  <span className="flex items-center gap-1"><Wallet className="w-3.5 h-3.5" /> {formatCurrency(previewJourney.cost * 2)} round trip</span>
                </div>
              </div>
            )}

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Start Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">End Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    min={startDate || new Date().toISOString().split("T")[0]}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* People */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Number of People</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={numPeople}
                  onChange={(e) => setNumPeople(parseInt(e.target.value) || 1)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all"
                />
              </div>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Budget Category</label>
              <div className="grid grid-cols-3 gap-3">
                {budgetOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setBudgetCategory(opt.value)}
                    className="p-3 rounded-xl border-2 text-center transition-all"
                    style={{
                      borderColor: budgetCategory === opt.value ? opt.color : undefined,
                      backgroundColor: budgetCategory === opt.value ? opt.bgColor : undefined,
                    }}
                  >
                    <span className="block text-sm font-bold text-gray-900 dark:text-white">{opt.label}</span>
                    <span className="block text-xs text-gray-500 dark:text-gray-400 mt-0.5">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all flex items-center justify-center gap-2"
            >
              Generate Trip Plan <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* Results */}
        <div className="lg:col-span-3 space-y-6">
          {!tripPlan ? (
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 border border-gray-100 dark:border-gray-700 text-center">
              <div className="w-16 h-16 bg-teal-50 dark:bg-teal-900/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Route className="w-8 h-8 text-teal-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Plan Your Journey</h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                Select your starting city, destination, and travel mode to generate a personalized trip itinerary with accurate cost estimates.
              </p>
              {selectedDestination && (
                <div className="mt-6 p-4 bg-teal-50 dark:bg-teal-900/20 rounded-xl">
                  <p className="text-sm text-teal-700 dark:text-teal-300">
                    <strong>{selectedDestination.name}</strong> selected - From {selectedDestination.estimatedCost.currency}{selectedDestination.estimatedCost.budget.toLocaleString()}/day
                  </p>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Trip Summary */}
              <div className="bg-gradient-to-br from-teal-600 to-emerald-700 rounded-2xl p-6 sm:p-8 text-white">
                <h3 className="text-xl font-bold mb-4">Trip Summary</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                    <p className="text-teal-200 text-xs uppercase tracking-wider">From</p>
                    <p className="font-bold text-lg truncate">{tripPlan.journey?.fromCity || "N/A"}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                    <p className="text-teal-200 text-xs uppercase tracking-wider">To</p>
                    <p className="font-bold text-lg truncate">{selectedDestination?.name}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                    <p className="text-teal-200 text-xs uppercase tracking-wider">Duration</p>
                    <p className="font-bold text-lg">{tripPlan.itinerary.length} Days</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                    <p className="text-teal-200 text-xs uppercase tracking-wider">Budget</p>
                    <p className="font-bold text-lg capitalize">{tripPlan.budgetCategory}</p>
                  </div>
                </div>
                <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 text-center">
                  <p className="text-teal-200 text-sm">Total Estimated Cost</p>
                  <p className="text-3xl font-bold">{formatCurrency(tripPlan.totalCost.total)}</p>
                </div>
              </div>

              {/* Journey Route Card */}
              {(tripPlan.journey || tripPlan.returnJourney) && (
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Route className="w-5 h-5 text-teal-500" /> Journey Route
                  </h3>
                  <div className="space-y-4">
                    {/* Onward Journey */}
                    {tripPlan.journey && (
                      <div className="p-4 bg-teal-50 dark:bg-teal-900/20 rounded-xl border border-teal-100 dark:border-teal-800">
                        <p className="text-xs font-semibold text-teal-600 dark:text-teal-400 uppercase tracking-wider mb-2">Onward Journey</p>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 rounded-lg">
                            <MapPin className="w-4 h-4 text-teal-500" />
                            <span className="font-semibold text-gray-900 dark:text-white text-sm">{tripPlan.journey.fromCity}</span>
                          </div>
                          <div className="flex-1 flex items-center gap-1">
                            <div className="h-0.5 flex-1 bg-teal-300 dark:bg-teal-700" />
                            <div className="px-2 py-1 bg-teal-100 dark:bg-teal-800 rounded-md text-xs font-medium text-teal-700 dark:text-teal-300 whitespace-nowrap">
                              {tripPlan.journey.mode}
                            </div>
                            <div className="h-0.5 flex-1 bg-teal-300 dark:bg-teal-700" />
                          </div>
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 rounded-lg">
                            <MapPin className="w-4 h-4 text-rose-500" />
                            <span className="font-semibold text-gray-900 dark:text-white text-sm">{tripPlan.journey.toCity}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1"><Map className="w-3.5 h-3.5 text-gray-400" /> {tripPlan.journey.distanceKm} km</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-gray-400" /> ~{tripPlan.journey.estimatedHours}h</span>
                          <span className="flex items-center gap-1"><Wallet className="w-3.5 h-3.5 text-gray-400" /> {formatCurrency(tripPlan.journey.cost)}</span>
                        </div>
                      </div>
                    )}

                    {/* Return Journey */}
                    {tripPlan.returnJourney && (
                      <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-100 dark:border-amber-800">
                        <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2">Return Journey</p>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 rounded-lg">
                            <MapPin className="w-4 h-4 text-rose-500" />
                            <span className="font-semibold text-gray-900 dark:text-white text-sm">{tripPlan.returnJourney.fromCity}</span>
                          </div>
                          <div className="flex-1 flex items-center gap-1">
                            <div className="h-0.5 flex-1 bg-amber-300 dark:bg-amber-700" />
                            <div className="px-2 py-1 bg-amber-100 dark:bg-amber-800 rounded-md text-xs font-medium text-amber-700 dark:text-amber-300 whitespace-nowrap">
                              {tripPlan.returnJourney.mode}
                            </div>
                            <div className="h-0.5 flex-1 bg-amber-300 dark:bg-amber-700" />
                          </div>
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 rounded-lg">
                            <MapPin className="w-4 h-4 text-teal-500" />
                            <span className="font-semibold text-gray-900 dark:text-white text-sm">{tripPlan.returnJourney.toCity}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1"><Map className="w-3.5 h-3.5 text-gray-400" /> {tripPlan.returnJourney.distanceKm} km</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-gray-400" /> ~{tripPlan.returnJourney.estimatedHours}h</span>
                          <span className="flex items-center gap-1"><Wallet className="w-3.5 h-3.5 text-gray-400" /> {formatCurrency(tripPlan.returnJourney.cost)}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Cost Breakdown */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-teal-500" /> Cost Breakdown
                </h3>
                <div className="space-y-3">
                  {[
                    { icon: Plane, label: "Travel (Round Trip)", value: tripPlan.totalCost.travel, color: "bg-sky-500" },
                    { icon: Hotel, label: "Accommodation", value: tripPlan.totalCost.accommodation, color: "bg-teal-500" },
                    { icon: UtensilsCrossed, label: "Food", value: tripPlan.totalCost.food, color: "bg-emerald-500" },
                    { icon: Mountain, label: "Activities", value: tripPlan.totalCost.activities, color: "bg-amber-500" },
                    { icon: PartyPopper, label: "Events", value: tripPlan.totalCost.events, color: "bg-rose-500" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 ${item.color} rounded-lg flex items-center justify-center`}>
                          <item.icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.label}</span>
                      </div>
                      <span className="font-bold text-gray-900 dark:text-white">{formatCurrency(item.value)}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-900/30 dark:to-emerald-900/30 rounded-xl border border-teal-200 dark:border-teal-700">
                    <span className="font-bold text-gray-900 dark:text-white">Total</span>
                    <span className="text-xl font-bold text-teal-700 dark:text-teal-400">{formatCurrency(tripPlan.totalCost.total)}</span>
                  </div>
                </div>
              </div>

              {/* Itinerary */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-teal-500" /> Day-by-Day Itinerary
                </h3>
                <div className="space-y-4">
                  {tripPlan.itinerary.map((day) => (
                    <div key={day.day} className="relative pl-8 pb-4 border-l-2 border-teal-200 dark:border-teal-800 last:border-l-0">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {day.day}
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 space-y-2">
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{day.date}</p>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">{day.hotel}</p>
                        <div className="space-y-1">
                          {day.activities.map((activity, i) => (
                            <p key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-teal-500 rounded-full flex-shrink-0" />
                              {activity}
                            </p>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {day.meals.map((meal, i) => (
                            <span key={i} className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 rounded text-xs">
                              {meal}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Email Button */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleSendEmail}
                  className="flex-1 flex items-center justify-center gap-2 py-4 bg-white dark:bg-gray-800 border-2 border-teal-500 text-teal-600 dark:text-teal-400 font-bold rounded-xl hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-colors"
                >
                  <Send className="w-5 h-5" /> Send Plan via Email
                </button>
                <Link
                  to={destinationId ? `/destination/${destinationId}` : "/events"}
                  className="flex-1 flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-bold rounded-xl shadow-lg hover:from-teal-700 hover:to-emerald-700 transition-all"
                >
                  View Destination <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              {/* Email Success */}
              {emailSent && (
                <div className="fixed bottom-8 right-8 flex items-center gap-3 px-6 py-4 bg-emerald-600 text-white rounded-xl shadow-2xl shadow-emerald-500/30 animate-fade-in z-50">
                  <CheckCircle className="w-6 h-6" />
                  <div>
                    <p className="font-bold">Email Sent Successfully!</p>
                    <p className="text-sm text-emerald-100">Trip plan has been sent to your email.</p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
