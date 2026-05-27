import { useParams, Link } from "react-router-dom";
import { getEventCategoryById } from "../data/events";
import { getDestinationsByCategory } from "../data/destinations";
import DestinationCard from "../components/DestinationCard";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";

export default function EventDetailPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = getEventCategoryById(categoryId || "");
  const categoryDestinations = categoryId ? getDestinationsByCategory(categoryId) : [];

  if (!category) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Category Not Found</h1>
        <Link to="/events" className="mt-4 inline-flex items-center gap-2 text-teal-600 dark:text-teal-400 font-semibold">
          <ArrowLeft className="w-4 h-4" /> Back to Events
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {/* Hero */}
      <section className="relative h-72 sm:h-80">
        <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent" />
        <div className="absolute inset-0 flex items-end p-8 sm:p-12">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-400" />
              <span className="text-sm text-teal-300 font-semibold uppercase tracking-wider">
                {category.destinations.length} Destinations
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">{category.name}</h1>
            <p className="text-gray-300 max-w-2xl">{category.description}</p>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-teal-500" />
            Suggested Destinations
          </h2>
          <Link to="/events" className="text-sm text-teal-600 dark:text-teal-400 font-semibold hover:text-teal-700 flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> All Categories
          </Link>
        </div>

        {categoryDestinations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center py-12">
            No destinations found for this category.
          </p>
        )}
      </section>
    </div>
  );
}
