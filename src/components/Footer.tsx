import { Link } from "react-router-dom";
import { Compass, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Trip Fiesta</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Discover travel destinations based on events, celebrations, and seasonal activities. Plan your perfect trip with us.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm text-gray-400 hover:text-teal-400 transition-colors">Home</Link></li>
              <li><Link to="/events" className="text-sm text-gray-400 hover:text-teal-400 transition-colors">Events</Link></li>
              <li><Link to="/planner" className="text-sm text-gray-400 hover:text-teal-400 transition-colors">Trip Planner</Link></li>
              <li><Link to="/about" className="text-sm text-gray-400 hover:text-teal-400 transition-colors">About</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><Link to="/events/new-year" className="text-sm text-gray-400 hover:text-teal-400 transition-colors">New Year Parties</Link></li>
              <li><Link to="/events/marriage" className="text-sm text-gray-400 hover:text-teal-400 transition-colors">Wedding Destinations</Link></li>
              <li><Link to="/events/birthday" className="text-sm text-gray-400 hover:text-teal-400 transition-colors">Birthday Celebrations</Link></li>
              <li><Link to="/events/adventure" className="text-sm text-gray-400 hover:text-teal-400 transition-colors">Adventure Trips</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-teal-500" /> hello@tripfiesta.com
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-teal-500" /> +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-teal-500" /> Bangalore, India
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 text-center">
          <p className="text-sm text-gray-500">2026 Trip Fiesta. Crafted with passion for travel.</p>
        </div>
      </div>
    </footer>
  );
}
