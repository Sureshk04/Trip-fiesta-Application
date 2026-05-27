import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useWishlist } from "../context/WishlistContext";
import { Menu, X, Sun, Moon, Heart, LogOut, User, Map, Home, Calendar, Compass, Info } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const { wishlist } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const linkClass = (path: string) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      location.pathname === path
        ? "bg-teal-600 text-white shadow-md"
        : "text-gray-600 dark:text-gray-300 hover:bg-teal-50 dark:hover:bg-gray-700 hover:text-teal-700 dark:hover:text-teal-400"
    }`;

  const handleLogout = () => {
    logout();
    navigate("/");
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group" onClick={() => setMobileOpen(false)}>
            <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/20 group-hover:shadow-teal-500/40 transition-shadow">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
              Trip Fiesta
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link to="/" className={linkClass("/")}>
              <Home className="w-4 h-4" /> Home
            </Link>
            <Link to="/events" className={linkClass("/events")}>
              <Calendar className="w-4 h-4" /> Events
            </Link>
            <Link to="/planner" className={linkClass("/planner")}>
              <Map className="w-4 h-4" /> Planner
            </Link>
            <Link to="/about" className={linkClass("/about")}>
              <Info className="w-4 h-4" /> About
            </Link>
            {isAuthenticated && (
              <Link to="/wishlist" className={linkClass("/wishlist")}>
                <Heart className="w-4 h-4" /> Wishlist
                {wishlist.length > 0 && (
                  <span className="ml-1 bg-rose-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>
            )}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link to="/profile" className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                  <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden lg:inline">{user?.name}</span>
                </Link>
                <button onClick={handleLogout} className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-teal-700 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  Sign In
                </Link>
                <Link to="/register" className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 rounded-lg shadow-md shadow-teal-500/20 hover:shadow-teal-500/40 transition-all">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          <button className="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <div className="px-4 py-3 space-y-1">
            <Link to="/" className={linkClass("/")} onClick={() => setMobileOpen(false)}>
              <Home className="w-4 h-4" /> Home
            </Link>
            <Link to="/events" className={linkClass("/events")} onClick={() => setMobileOpen(false)}>
              <Calendar className="w-4 h-4" /> Events
            </Link>
            <Link to="/planner" className={linkClass("/planner")} onClick={() => setMobileOpen(false)}>
              <Map className="w-4 h-4" /> Planner
            </Link>
            <Link to="/about" className={linkClass("/about")} onClick={() => setMobileOpen(false)}>
              <Info className="w-4 h-4" /> About
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/wishlist" className={linkClass("/wishlist")} onClick={() => setMobileOpen(false)}>
                  <Heart className="w-4 h-4" /> Wishlist ({wishlist.length})
                </Link>
                <Link to="/profile" className={linkClass("/profile")} onClick={() => setMobileOpen(false)}>
                  <User className="w-4 h-4" /> Profile
                </Link>
                <button onClick={handleLogout} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 w-full transition-colors">
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </>
            ) : (
              <div className="flex gap-2 pt-2">
                <Link to="/login" onClick={() => setMobileOpen(false)} className="flex-1 text-center px-4 py-2 text-sm font-medium text-teal-700 dark:text-teal-400 border border-teal-300 dark:border-teal-600 rounded-lg">
                  Sign In
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="flex-1 text-center px-4 py-2 text-sm font-medium text-white bg-teal-600 rounded-lg">
                  Sign Up
                </Link>
              </div>
            )}
            <button onClick={toggleDarkMode} className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 dark:text-gray-300 w-full">
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
