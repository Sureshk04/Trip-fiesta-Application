import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ChevronRight, Sparkles, Mountain, Waves, PartyPopper, Heart, Sun, Snowflake } from "lucide-react";
import { destinations } from "../data/destinations";
import { eventCategories } from "../data/events";
import { getCurrentSeason } from "../data/seasonal";
import DestinationCard from "../components/DestinationCard";

const categoryIcons: Record<string, React.ReactNode> = {
  "new-year": <PartyPopper className="w-5 h-5" />,
  birthday: <Sparkles className="w-5 h-5" />,
  marriage: <Heart className="w-5 h-5" />,
  festival: <Sparkles className="w-5 h-5" />,
  adventure: <Mountain className="w-5 h-5" />,
  beach: <Waves className="w-5 h-5" />,
};

const seasonIcons: Record<string, React.ReactNode> = {
  winter: <Snowflake className="w-5 h-5" />,
  summer: <Sun className="w-5 h-5" />,
  monsoon: <Waves className="w-5 h-5" />,
  autumn: <Sparkles className="w-5 h-5" />,
};

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const currentSeason = getCurrentSeason();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/events?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const popularDestinations = destinations.filter((d) => d.rating >= 4.5).slice(0, 4);

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/10147650/pexels-photo-10147650.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/60 to-teal-900/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
          <div className="max-w-2xl space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/20 backdrop-blur-sm rounded-full border border-teal-400/30">
              <Sparkles className="w-4 h-4 text-teal-300" />
              <span className="text-sm text-teal-200 font-medium">Discover, Celebrate, Travel</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Find Your Perfect
              <span className="block bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                Celebration Destination
              </span>
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed max-w-xl">
              From New Year beach parties to royal palace weddings, discover destinations that match your celebrations. Let the fiesta begin!
            </p>

            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 max-w-lg">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search destinations, events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:bg-white/15 transition-all"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold rounded-xl shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all"
              >
                Search
              </button>
            </form>

            <div className="flex flex-wrap gap-3">
              {["New Year", "Weddings", "Adventure", "Beach Party"].map((tag) => (
                <Link
                  key={tag}
                  to={`/events?search=${encodeURIComponent(tag)}`}
                  className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white hover:bg-white/20 transition-colors border border-white/10"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal Highlight */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl overflow-hidden">
            <img
              src={currentSeason.image}
              alt={currentSeason.title}
              className="w-full h-80 sm:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-transparent" />
            <div className="absolute inset-0 flex items-center p-8 sm:p-12">
              <div className="max-w-md space-y-4">
                <div className="flex items-center gap-2">
                  {seasonIcons[currentSeason.season]}
                  <span className="text-teal-400 font-semibold uppercase text-sm tracking-wider">
                    {currentSeason.season} Picks
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white">{currentSeason.title}</h2>
                <p className="text-gray-300 leading-relaxed">{currentSeason.description}</p>
                <div className="flex flex-wrap gap-2">
                  {currentSeason.months.map((m) => (
                    <span key={m} className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-200 border border-white/20">
                      {m}
                    </span>
                  ))}
                </div>
                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-xl transition-colors shadow-lg"
                >
                  Explore Now <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Categories */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Celebrate What You <span className="text-teal-600 dark:text-teal-400">Love</span>
            </h2>
            <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Choose your celebration type and we'll suggest the perfect destinations
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {eventCategories.map((cat) => (
              <Link
                key={cat.id}
                to={`/events/${cat.id}`}
                className="group flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-teal-300 dark:hover:border-teal-600 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-teal-50 dark:bg-teal-900/30 rounded-xl flex items-center justify-center text-teal-600 dark:text-teal-400 group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300 mb-3">
                  {categoryIcons[cat.id]}
                </div>
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 text-center">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                Popular <span className="text-teal-600 dark:text-teal-400">Destinations</span>
              </h2>
              <p className="mt-3 text-gray-500 dark:text-gray-400">Top-rated places loved by travelers</p>
            </div>
            <Link to="/events" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-teal-600 to-emerald-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Ready to Plan Your Trip?</h2>
          <p className="mt-4 text-teal-100 text-lg max-w-2xl mx-auto">
            Use our smart trip planner to create personalized itineraries with cost estimates, hotel suggestions, and activity plans.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/planner"
              className="px-8 py-4 bg-white text-teal-700 font-bold rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
            >
              Plan Your Trip
            </Link>
            <Link
              to="/events"
              className="px-8 py-4 bg-transparent text-white font-bold rounded-xl border-2 border-white/30 hover:bg-white/10 transition-colors"
            >
              Browse Events
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
