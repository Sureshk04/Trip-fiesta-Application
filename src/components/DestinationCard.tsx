import { Link } from "react-router-dom";
import { Heart, MapPin, Star } from "lucide-react";
import { Destination } from "../data/destinations";
import { useWishlist } from "../context/WishlistContext";

export default function DestinationCard({ destination }: { destination: Destination }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(destination.id);

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:-translate-y-1">
      <div className="relative h-52 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(destination.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all duration-200 ${
            wishlisted
              ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30"
              : "bg-white/80 text-gray-600 hover:bg-white hover:text-rose-500"
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} />
        </button>
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-white" />
          <span className="text-white text-sm font-medium">{destination.country}</span>
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm px-2 py-1 rounded-full">
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">{destination.rating}</span>
        </div>
      </div>
      <div className="p-4 space-y-2">
        <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
          <Link to={`/destination/${destination.id}`}>{destination.name}</Link>
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{destination.shortDescription}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs font-semibold text-teal-600 dark:text-teal-400">
            From {destination.estimatedCost.currency}{destination.estimatedCost.budget.toLocaleString()}
          </span>
          <Link
            to={`/destination/${destination.id}`}
            className="text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            Explore →
          </Link>
        </div>
      </div>
    </div>
  );
}
