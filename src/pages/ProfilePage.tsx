import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { User, Mail, LogOut, Calendar, Heart, Compass } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { getDestinationById } from "../data/destinations";
import { Link } from "react-router-dom";

export default function ProfilePage() {
  const { user, logout, isAuthenticated } = useAuth();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();

  if (!isAuthenticated || !user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 bg-teal-50 dark:bg-teal-900/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <User className="w-8 h-8 text-teal-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Please Sign In</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">You need to be logged in to view your profile.</p>
        <Link to="/login" className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-colors">
          Sign In
        </Link>
      </div>
    );
  }

  const wishlistDestinations = wishlist.map((id) => getDestinationById(id)).filter(Boolean);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-teal-600 to-emerald-700 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <div className="flex items-center gap-2 mt-1 text-teal-200">
              <Mail className="w-4 h-4" />
              <span className="text-sm">{user.email}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <Heart className="w-5 h-5 text-rose-300 mx-auto mb-1" />
            <p className="text-2xl font-bold">{wishlist.length}</p>
            <p className="text-xs text-teal-200">Wishlist</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <Calendar className="w-5 h-5 text-teal-300 mx-auto mb-1" />
            <p className="text-2xl font-bold">0</p>
            <p className="text-xs text-teal-200">Trips</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <Compass className="w-5 h-5 text-emerald-300 mx-auto mb-1" />
            <p className="text-2xl font-bold">{wishlistDestinations.length}</p>
            <p className="text-xs text-teal-200">Explored</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Account</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Name</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{user.name}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Email</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
              </div>
            </div>
          </div>
        </div>
        <button
          onClick={() => { logout(); navigate("/"); }}
          className="mt-4 flex items-center gap-2 px-4 py-2.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors font-medium text-sm w-full justify-center"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      {/* Wishlist */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
        <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Heart className="w-5 h-5 text-rose-500" /> My Wishlist
        </h3>
        {wishlistDestinations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {wishlistDestinations.map((dest) => dest && (
              <Link key={dest.id} to={`/destination/${dest.id}`} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group">
                <img src={dest.image} alt={dest.name} className="w-16 h-16 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">{dest.name}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{dest.shortDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Heart className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
            <p className="text-gray-500 dark:text-gray-400 text-sm">No destinations in your wishlist yet.</p>
            <Link to="/events" className="mt-3 inline-block text-sm text-teal-600 dark:text-teal-400 font-semibold hover:text-teal-700">
              Explore Destinations
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
