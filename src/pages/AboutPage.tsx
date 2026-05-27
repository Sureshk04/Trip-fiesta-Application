import { Compass, Map, Calendar, Heart, Shield, Globe, Users, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function AboutPage() {
  const features = [
    { icon: Calendar, title: "Event-Based Discovery", desc: "Find destinations that match your celebrations - from New Year parties to royal weddings." },
    { icon: Map, title: "Smart Trip Planner", desc: "Generate personalized itineraries with cost estimates, hotels, and activity plans." },
    { icon: Heart, title: "Wishlist & Favorites", desc: "Save your dream destinations and plan visits at your own pace." },
    { icon: Globe, title: "Seasonal Picks", desc: "Get destination recommendations based on the season and weather conditions." },
    { icon: Shield, title: "Budget Planning", desc: "Estimate costs for budget, moderate, and luxury travel categories." },
    { icon: Users, title: "Group Friendly", desc: "Plan trips for solo travel, couples, families, or large groups." },
  ];

  return (
    <div className="space-y-0">
      {/* Hero */}
      <section className="relative py-20 sm:py-28 bg-gradient-to-br from-teal-600 to-emerald-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Compass className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">About Trip Fiesta</h1>
          <p className="text-lg text-teal-100 max-w-2xl mx-auto leading-relaxed">
            We believe every celebration deserves the perfect destination. Trip Fiesta connects your special moments with unforgettable places, making every trip a fiesta.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                Travel is more than just visiting places - it's about creating memories around the moments that matter most. Whether it's ringing in the New Year on a beach in Goa, saying "I do" in a Jaipur palace, or celebrating a birthday in the misty hills of Ooty, we help you find the destination that makes your celebration extraordinary.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Trip Fiesta was built with a simple idea: every event deserves a great destination. We combine event-based discovery with smart planning tools to take the guesswork out of travel, so you can focus on what matters - celebrating.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-teal-50 dark:bg-teal-900/20 rounded-2xl p-6 text-center">
                <p className="text-3xl font-bold text-teal-600 dark:text-teal-400">10+</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Destinations</p>
              </div>
              <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl p-6 text-center">
                <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">6</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Event Categories</p>
              </div>
              <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-6 text-center">
                <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">4</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Seasons Covered</p>
              </div>
              <div className="bg-sky-50 dark:bg-sky-900/20 rounded-2xl p-6 text-center">
                <p className="text-3xl font-bold text-sky-600 dark:text-sky-400">100%</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Free to Use</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              What Makes Us <span className="text-teal-600 dark:text-teal-400">Special</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-teal-50 dark:bg-teal-900/20 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-teal-600 to-emerald-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Sparkles className="w-10 h-10 text-teal-200 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Fiesta?</h2>
          <p className="text-teal-100 mb-8">Discover destinations, plan your trip, and celebrate in style.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/events" className="px-8 py-4 bg-white text-teal-700 font-bold rounded-xl hover:bg-gray-100 transition-colors shadow-lg">
              Explore Events
            </Link>
            <Link to="/planner" className="px-8 py-4 bg-transparent text-white font-bold rounded-xl border-2 border-white/30 hover:bg-white/10 transition-colors">
              Plan a Trip
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
