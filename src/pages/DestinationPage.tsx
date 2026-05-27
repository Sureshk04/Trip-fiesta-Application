import { useParams, Link } from "react-router-dom";
import { getDestinationById } from "../data/destinations";
import { useWishlist } from "../context/WishlistContext";
import {
  ArrowLeft, Heart, Star, MapPin, Hotel, Utensils, Landmark, Map as MapIcon,
  Wallet, Calendar, ChevronRight, ChevronLeft, Building, Users
} from "lucide-react";
import { useState } from "react";

export default function DestinationPage() {
  const { id } = useParams<{ id: string }>();
  const destination = getDestinationById(id || "");
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [galleryIndex, setGalleryIndex] = useState(0);

  if (!destination) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Destination Not Found</h1>
        <Link to="/" className="mt-4 inline-flex items-center gap-2 text-teal-600 font-semibold">
          <ArrowLeft className="w-4 h-4" /> Back Home
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(destination.id);

  return (
    <div className="space-y-0">
      {/* Hero Gallery */}
      <section className="relative h-80 sm:h-[450px] group">
        <img
          src={destination.gallery[galleryIndex] || destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent" />

        {destination.gallery.length > 1 && (
          <>
            <button
              onClick={() => setGalleryIndex((prev) => (prev - 1 + destination.gallery.length) % destination.gallery.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/30"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => setGalleryIndex((prev) => (prev + 1) % destination.gallery.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/30"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
              {destination.gallery.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setGalleryIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === galleryIndex ? "bg-white w-6" : "bg-white/50"}`}
                />
              ))}
            </div>
          </>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="max-w-7xl mx-auto flex items-end justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-teal-400" />
                <span className="text-teal-300 font-medium">{destination.country}</span>
                <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-white text-sm font-semibold">{destination.rating}</span>
                </div>
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold text-white">{destination.name}</h1>
            </div>
            <button
              onClick={() => toggleWishlist(destination.id)}
              className={`p-3 rounded-full backdrop-blur-sm transition-all ${
                wishlisted
                  ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <Heart className={`w-6 h-6 ${wishlisted ? "fill-current" : ""}`} />
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">About {destination.name}</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{destination.description}</p>
            </div>

            {/* Activities */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <MapIcon className="w-5 h-5 text-teal-500" /> Activities & Experiences
              </h3>
              <div className="flex flex-wrap gap-2">
                {destination.activities.map((activity) => (
                  <span key={activity} className="px-4 py-2 bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300 rounded-full text-sm font-medium border border-teal-100 dark:border-teal-800">
                    {activity}
                  </span>
                ))}
              </div>
            </div>

            {/* Attractions */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <Landmark className="w-5 h-5 text-teal-500" /> Tourist Attractions
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {destination.attractions.map((attraction) => (
                  <div key={attraction} className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
                    <MapPin className="w-4 h-4 text-teal-500 flex-shrink-0" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{attraction}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Cost Estimation */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Wallet className="w-5 h-5 text-teal-500" /> Estimated Costs
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Budget</span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">{destination.estimatedCost.currency}{destination.estimatedCost.budget.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-teal-50 dark:bg-teal-900/20 rounded-xl">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Moderate</span>
                  <span className="font-bold text-teal-700 dark:text-teal-400">{destination.estimatedCost.currency}{destination.estimatedCost.moderate.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Luxury</span>
                  <span className="font-bold text-amber-700 dark:text-amber-400">{destination.estimatedCost.currency}{destination.estimatedCost.luxury.toLocaleString()}</span>
                </div>
              </div>
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400 text-center">Per person, per day estimate</p>
            </div>

            {/* CTA */}
            <Link
              to={`/planner?destination=${destination.id}`}
              className="flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all"
            >
              <Calendar className="w-5 h-5" /> Plan a Trip to {destination.name}
            </Link>
          </div>
        </div>

        {/* Hotels */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Hotel className="w-6 h-6 text-teal-500" /> Hotels & Stays
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {destination.hotels.map((hotel) => (
              <div key={hotel.id} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                <img src={hotel.image} alt={hotel.name} className="w-full h-36 object-cover" />
                <div className="p-4 space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">{hotel.name}</h4>
                  <span className="inline-block px-2 py-0.5 bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400 rounded text-xs font-medium">{hotel.type}</span>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{hotel.rating}</span>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white text-sm">{hotel.pricePerNight.toLocaleString()}/night</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Venues */}
        {destination.venues.length > 0 && (
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Building className="w-6 h-6 text-teal-500" /> Event Venues
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {destination.venues.map((venue) => (
                <div key={venue.id} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                  <img src={venue.image} alt={venue.name} className="w-full h-40 object-cover" />
                  <div className="p-4 space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{venue.name}</h4>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {venue.capacity} guests</span>
                      <span>{venue.type}</span>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white text-sm">{venue.pricePerDay.toLocaleString()}/day</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Restaurants */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Utensils className="w-6 h-6 text-teal-500" /> Restaurants
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {destination.restaurants.map((restaurant) => (
              <div key={restaurant.id} className="p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{restaurant.name}</h4>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{restaurant.cuisine}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{restaurant.rating}</span>
                  </div>
                </div>
                <p className="mt-2 text-sm font-semibold text-teal-600 dark:text-teal-400">
                  {restaurant.priceForTwo.toLocaleString()} for two
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
