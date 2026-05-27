import { useWishlist } from "../context/WishlistContext";
import { getDestinationById } from "../data/destinations";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import DestinationCard from "../components/DestinationCard";

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const wishlistDestinations = wishlist.map((id) => getDestinationById(id)).filter(Boolean);

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <Heart className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Sign In Required</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Please sign in to view your wishlist.</p>
        <Link to="/login" className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-colors">
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
          My <span className="text-teal-600 dark:text-teal-400">Wishlist</span>
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          {wishlistDestinations.length} saved destination{wishlistDestinations.length !== 1 ? "s" : ""}
        </p>
      </div>

      {wishlistDestinations.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistDestinations.map((dest) => dest && (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Heart className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Your Wishlist is Empty</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Start exploring and save your favorite destinations.</p>
          <Link to="/events" className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-colors">
            Explore Destinations
          </Link>
        </div>
      )}
    </div>
  );
}
