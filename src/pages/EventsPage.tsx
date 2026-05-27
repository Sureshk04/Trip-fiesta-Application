import { useSearchParams } from "react-router-dom";
import { eventCategories } from "../data/events";
import { destinations, searchDestinations, getDestinationsByCategory } from "../data/destinations";
import { useMemo } from "react";
import DestinationCard from "../components/DestinationCard";
import { Search, Calendar, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [localSearch, setLocalSearch] = useState(searchParams.get("search") || "");
  const activeCategory = searchParams.get("category");

  const displayedDestinations = useMemo(() => {
    const searchQuery = searchParams.get("search");
    if (searchQuery) return searchDestinations(searchQuery);
    if (activeCategory) return getDestinationsByCategory(activeCategory);
    return destinations;
  }, [searchParams, activeCategory]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch.trim()) {
      setSearchParams({ search: localSearch.trim() });
    } else {
      setSearchParams({});
    }
  };

  const handleCategoryClick = (catId: string) => {
    setSearchParams({ category: catId });
  };

  const clearFilters = () => {
    setLocalSearch("");
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
          Event <span className="text-teal-600 dark:text-teal-400">Categories</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Choose your celebration type and discover destinations that match your vibe
        </p>

        {/* Search */}
        <form onSubmit={handleSearch} className="max-w-lg mx-auto flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search destinations or events..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all"
            />
          </div>
          <button type="submit" className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-colors">
            Search
          </button>
        </form>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {eventCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat.id)}
            className={`group relative rounded-2xl overflow-hidden text-left transition-all duration-300 hover:-translate-y-1 ${
              activeCategory === cat.id
                ? "ring-2 ring-teal-500 shadow-lg shadow-teal-500/20"
                : "hover:shadow-lg"
            }`}
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-teal-400" />
                <span className="text-xs text-teal-300 font-semibold uppercase tracking-wider">{cat.destinations.length} Destinations</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{cat.name}</h3>
              <p className="text-sm text-gray-300 line-clamp-2">{cat.description}</p>
              <div className="mt-3 flex items-center gap-1 text-teal-400 text-sm font-semibold group-hover:gap-2 transition-all">
                Explore <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Results */}
      {(activeCategory || searchParams.get("search")) && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {searchParams.get("search")
                ? `Results for "${searchParams.get("search")}"`
                : `${eventCategories.find((c) => c.id === activeCategory)?.name || "Destinations"}`}
              <span className="ml-2 text-sm font-normal text-gray-500 dark:text-gray-400">
                ({displayedDestinations.length} found)
              </span>
            </h2>
            <button onClick={clearFilters} className="text-sm text-teal-600 dark:text-teal-400 hover:text-teal-700 font-semibold">
              Clear Filters
            </button>
          </div>

          {displayedDestinations.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedDestinations.map((dest) => (
                <DestinationCard key={dest.id} destination={dest} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">No destinations found. Try a different search or category.</p>
            </div>
          )}
        </div>
      )}

      {/* All Destinations (when no filter active) */}
      {!activeCategory && !searchParams.get("search") && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">All Destinations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
