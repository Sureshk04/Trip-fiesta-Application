export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  description: string;
  shortDescription: string;
  category: string[];
  season: string[];
  rating: number;
  hotels: Hotel[];
  venues: Venue[];
  restaurants: Restaurant[];
  attractions: string[];
  activities: string[];
  estimatedCost: CostBreakdown;
  gallery: string[];
}

export interface Hotel {
  id: string;
  name: string;
  type: string;
  pricePerNight: number;
  rating: number;
  image: string;
}

export interface Venue {
  id: string;
  name: string;
  type: string;
  capacity: number;
  pricePerDay: number;
  image: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  priceForTwo: number;
  rating: number;
}

export interface CostBreakdown {
  budget: number;
  moderate: number;
  luxury: number;
  currency: string;
}

export const destinations: Destination[] = [
  {
    id: "goa",
    name: "Goa",
    country: "India",
    image: "https://images.pexels.com/photos/10147650/pexels-photo-10147650.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Goa, India's smallest state, is a tropical paradise known for its stunning beaches, vibrant nightlife, Portuguese heritage, and eclectic cuisine. Whether you're looking for a wild New Year party, a romantic beach wedding, or a laid-back birthday celebration, Goa delivers with unmatched energy and charm. The blend of Indian and Portuguese cultures creates a unique atmosphere found nowhere else in the country.",
    shortDescription: "Tropical beach paradise with vibrant nightlife and Portuguese charm",
    category: ["new-year", "birthday", "beach", "adventure"],
    season: ["winter", "monsoon"],
    rating: 4.6,
    hotels: [
      { id: "h1", name: "Taj Resort & Convention Centre", type: "Luxury", pricePerNight: 18000, rating: 4.8, image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h2", name: "W Goa", type: "Luxury", pricePerNight: 22000, rating: 4.7, image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h3", name: "Cabo Serai", type: "Boutique", pricePerNight: 8500, rating: 4.5, image: "https://images.pexels.com/photos/272340/pexels-photo-272340.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h4", name: "Hostel Crowd Panjim", type: "Budget", pricePerNight: 1200, rating: 4.2, image: "https://images.pexels.com/photos/3003112/pexels-photo-3003112.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    venues: [
      { id: "v1", name: "Tito's Club", type: "Nightclub", capacity: 500, pricePerDay: 150000, image: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "v2", name: "Baga Beach Open Arena", type: "Open Air", capacity: 2000, pricePerDay: 300000, image: "https://images.pexels.com/photos/10147650/pexels-photo-10147650.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "v3", name: "Grand Hyatt Ballroom", type: "Banquet Hall", capacity: 800, pricePerDay: 500000, image: "https://images.pexels.com/photos/2604843/pexels-photo-2604843.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    restaurants: [
      { id: "r1", name: "Thalassa", cuisine: "Mediterranean", priceForTwo: 3000, rating: 4.6 },
      { id: "r2", name: "Vinayak Family Restaurant", cuisine: "Goan", priceForTwo: 800, rating: 4.3 },
      { id: "r3", name: "Cavatina", cuisine: "Fine Dining", priceForTwo: 5000, rating: 4.8 },
    ],
    attractions: ["Baga Beach", "Old Goa Churches", "Dudhsagar Falls", "Anjuna Flea Market", "Fort Aguada", "Basilica of Bom Jesus"],
    activities: ["Beach Hopping", "Scuba Diving", "Casino Night", "Spice Plantation Tour", "Sunset Cruise", "Water Sports"],
    estimatedCost: { budget: 8000, moderate: 18000, luxury: 45000, currency: "INR/day" },
    gallery: [
      "https://images.pexels.com/photos/10147650/pexels-photo-10147650.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/3254558/pexels-photo-3254558.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1591445/pexels-photo-1591445.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: "manali",
    name: "Manali",
    country: "India",
    image: "https://images.pexels.com/photos/301930/pexels-photo-301930.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Nestled in the Beas River Valley, Manali is a breathtaking hill station in Himachal Pradesh. With snow-capped mountains, lush pine forests, and adventurous trekking trails, it's the perfect escape for nature lovers and thrill seekers alike. From New Year snow parties to romantic honeymoons, Manali offers a magical experience in every season.",
    shortDescription: "Snow-capped Himalayan hill station with adventure and romance",
    category: ["new-year", "adventure", "honeymoon"],
    season: ["winter", "summer"],
    rating: 4.5,
    hotels: [
      { id: "h5", name: "The Himalayan", type: "Luxury", pricePerNight: 15000, rating: 4.7, image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h6", name: "Whistling Pines Resort", type: "Moderate", pricePerNight: 5000, rating: 4.4, image: "https://images.pexels.com/photos/272340/pexels-photo-272340.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h7", name: "Zostel Manali", type: "Budget", pricePerNight: 1500, rating: 4.1, image: "https://images.pexels.com/photos/3003112/pexels-photo-3003112.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    venues: [
      { id: "v4", name: "Aleo Resorts Ground", type: "Open Air", capacity: 1500, pricePerDay: 200000, image: "https://images.pexels.com/photos/301930/pexels-photo-301930.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "v5", name: "Johnson's Lodge Conference Hall", type: "Indoor", capacity: 200, pricePerDay: 80000, image: "https://images.pexels.com/photos/2604843/pexels-photo-2604843.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    restaurants: [
      { id: "r4", name: "Cafe 1947", cuisine: "Continental", priceForTwo: 1500, rating: 4.5 },
      { id: "r5", name: "The Lazy Dog", cuisine: "Multi-Cuisine", priceForTwo: 1200, rating: 4.3 },
    ],
    attractions: ["Solang Valley", "Rohtang Pass", "Hadimba Temple", "Vashisht Hot Springs", "Old Manali", "Nehru Kund"],
    activities: ["Skiing", "Paragliding", "River Rafting", "Trekking", "Zorbing", "Mountain Biking"],
    estimatedCost: { budget: 5000, moderate: 12000, luxury: 30000, currency: "INR/day" },
    gallery: [
      "https://images.pexels.com/photos/301930/pexels-photo-301930.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/3254558/pexels-photo-3254558.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: "pondicherry",
    name: "Pondicherry",
    country: "India",
    image: "https://images.pexels.com/photos/3019491/pexels-photo-3019491.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Pondicherry, a former French colony, enchants visitors with its colonial architecture, serene beaches, vibrant cafe culture, and spiritual ashrams. The French Quarter's pastel-colored buildings and tree-lined streets transport you to another era, while the lively promenade and beachside parties keep the energy alive for celebrations.",
    shortDescription: "French colonial charm meets beachside celebration vibes",
    category: ["new-year", "birthday", "beach"],
    season: ["winter", "summer"],
    rating: 4.3,
    hotels: [
      { id: "h8", name: "Le Dupleix", type: "Heritage", pricePerNight: 7000, rating: 4.5, image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h9", name: "The Promenade", type: "Luxury", pricePerNight: 12000, rating: 4.6, image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h10", name: "MGR Guest House", type: "Budget", pricePerNight: 1500, rating: 3.9, image: "https://images.pexels.com/photos/3003112/pexels-photo-3003112.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    venues: [
      { id: "v6", name: "Beach Promenade Stage", type: "Open Air", capacity: 1000, pricePerDay: 100000, image: "https://images.pexels.com/photos/3019491/pexels-photo-3019491.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "v7", name: "Sri Aurobindo Hall", type: "Indoor", capacity: 300, pricePerDay: 60000, image: "https://images.pexels.com/photos/2604843/pexels-photo-2604843.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    restaurants: [
      { id: "r6", name: "Cafe des Deux", cuisine: "French", priceForTwo: 2000, rating: 4.7 },
      { id: "r7", name: "Le Dupleix Restaurant", cuisine: "Franco-Tamil", priceForTwo: 1500, rating: 4.4 },
    ],
    attractions: ["Promenade Beach", "Auroville", "Sri Aurobindo Ashram", "French Quarter", "Paradise Beach", "Arikamedu"],
    activities: ["Cafe Hopping", "Beach Walk", "Heritage Tour", "Cycling in French Quarter", "Scuba Diving", "Pottery Workshop"],
    estimatedCost: { budget: 4000, moderate: 10000, luxury: 25000, currency: "INR/day" },
    gallery: [
      "https://images.pexels.com/photos/3019491/pexels-photo-3019491.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1591445/pexels-photo-1591445.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "UAE",
    image: "https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Dubai is a city of superlatives — the tallest building, the largest mall, the most extravagant hotels. It's a playground for those who seek luxury, adventure, and unforgettable celebrations. From spectacular New Year fireworks at Burj Khalifa to lavish beach weddings and world-class entertainment, Dubai sets the stage for extraordinary experiences.",
    shortDescription: "Glamorous desert metropolis with world-class celebrations",
    category: ["new-year", "birthday", "marriage", "beach"],
    season: ["winter"],
    rating: 4.7,
    hotels: [
      { id: "h11", name: "Burj Al Arab", type: "Ultra Luxury", pricePerNight: 80000, rating: 4.9, image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h12", name: "Atlantis The Palm", type: "Luxury", pricePerNight: 35000, rating: 4.8, image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h13", name: "Rove Downtown", type: "Moderate", pricePerNight: 8000, rating: 4.3, image: "https://images.pexels.com/photos/272340/pexels-photo-272340.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    venues: [
      { id: "v8", name: "Madinat Jumeirah Arena", type: "Banquet Hall", capacity: 3000, pricePerDay: 1500000, image: "https://images.pexels.com/photos/2604843/pexels-photo-2604843.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "v9", name: "Burj Khalifa Park", type: "Open Air", capacity: 5000, pricePerDay: 3000000, image: "https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    restaurants: [
      { id: "r8", name: "At.mosphere", cuisine: "Fine Dining", priceForTwo: 25000, rating: 4.9 },
      { id: "r9", name: "Al Mallah", cuisine: "Middle Eastern", priceForTwo: 1500, rating: 4.2 },
    ],
    attractions: ["Burj Khalifa", "Dubai Mall", "Palm Jumeirah", "Dubai Marina", "Gold Souk", "Miracle Garden"],
    activities: ["Desert Safari", "Dhow Cruise", "Skydiving", "Ski Dubai", "Yacht Charter", "Gold Souk Shopping"],
    estimatedCost: { budget: 12000, moderate: 30000, luxury: 100000, currency: "INR/day" },
    gallery: [
      "https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/3254558/pexels-photo-3254558.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: "jaipur",
    name: "Jaipur",
    country: "India",
    image: "https://images.pexels.com/photos/3579354/pexels-photo-3579354.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "The Pink City of Jaipur is a regal destination where Rajput grandeur meets modern luxury. Famous for its stunning palaces, vibrant markets, and rich cultural heritage, Jaipur is one of the most sought-after wedding destinations in India. The city's magnificent forts and heritage hotels provide a fairy-tale backdrop for celebrations.",
    shortDescription: "Royal Pink City with palatial wedding venues and rich heritage",
    category: ["marriage", "festival", "birthday"],
    season: ["winter", "autumn"],
    rating: 4.5,
    hotels: [
      { id: "h14", name: "Rambagh Palace", type: "Heritage Luxury", pricePerNight: 35000, rating: 4.9, image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h15", name: "Samode Haveli", type: "Heritage", pricePerNight: 12000, rating: 4.7, image: "https://images.pexels.com/photos/272340/pexels-photo-272340.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h16", name: "Hotel Pearl Palace", type: "Moderate", pricePerNight: 3500, rating: 4.3, image: "https://images.pexels.com/photos/3003112/pexels-photo-3003112.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    venues: [
      { id: "v10", name: "Rambagh Palace Gardens", type: "Palace Grounds", capacity: 2000, pricePerDay: 2000000, image: "https://images.pexels.com/photos/3579354/pexels-photo-3579354.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "v11", name: "Samode Palace Durbar Hall", type: "Heritage Hall", capacity: 500, pricePerDay: 800000, image: "https://images.pexels.com/photos/2604843/pexels-photo-2604843.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    restaurants: [
      { id: "r10", name: "Suvarna Mahal", cuisine: "Rajasthani Fine Dining", priceForTwo: 5000, rating: 4.8 },
      { id: "r11", name: "Chokhi Dhani", cuisine: "Traditional Rajasthani", priceForTwo: 1500, rating: 4.4 },
    ],
    attractions: ["Amber Fort", "Hawa Mahal", "City Palace", "Jantar Mantar", "Nahargarh Fort", "Jal Mahal"],
    activities: ["Elephant Ride at Amber Fort", "Hot Air Balloon", "Rajasthani Folk Dance", "Shopping at Johari Bazaar", "Cooking Workshop", "Heritage Walk"],
    estimatedCost: { budget: 5000, moderate: 15000, luxury: 40000, currency: "INR/day" },
    gallery: [
      "https://images.pexels.com/photos/3579354/pexels-photo-3579354.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1591445/pexels-photo-1591445.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: "kerala",
    name: "Kerala",
    country: "India",
    image: "https://images.pexels.com/photos/16076997/pexels-photo-16076997.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Kerala, God's Own Country, is a lush tropical paradise of serene backwaters, misty hill stations, and pristine beaches. Its Ayurvedic resorts, houseboat cruises, and verdant landscapes make it an ideal destination for weddings, honeymoons, and spiritual retreats. The state's rich cultural traditions and festival celebrations are world-renowned.",
    shortDescription: "Lush backwater paradise with Ayurvedic resorts and temple festivals",
    category: ["marriage", "honeymoon", "festival", "adventure"],
    season: ["winter", "monsoon"],
    rating: 4.6,
    hotels: [
      { id: "h17", name: "Taj Kumarakom Resort", type: "Luxury", pricePerNight: 18000, rating: 4.8, image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h18", name: "Coconut Lagoon", type: "Heritage", pricePerNight: 12000, rating: 4.6, image: "https://images.pexels.com/photos/272340/pexels-photo-272340.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h19", name: "Kerala Houseboat", type: "Unique Stay", pricePerNight: 8000, rating: 4.5, image: "https://images.pexels.com/photos/3003112/pexels-photo-3003112.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    venues: [
      { id: "v12", name: "Kovalam Beach Resort Lawns", type: "Beachside", capacity: 1000, pricePerDay: 500000, image: "https://images.pexels.com/photos/16076997/pexels-photo-16076997.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "v13", name: "The Leela Convention Hall", type: "Banquet Hall", capacity: 600, pricePerDay: 400000, image: "https://images.pexels.com/photos/2604843/pexels-photo-2604843.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    restaurants: [
      { id: "r12", name: "Malabar Cafe", cuisine: "Kerala", priceForTwo: 1500, rating: 4.5 },
      { id: "r13", name: "Villa Maya", cuisine: "Kerala-Portuguese Fusion", priceForTwo: 2500, rating: 4.7 },
    ],
    attractions: ["Alleppey Backwaters", "Munnar Tea Gardens", "Periyar Wildlife Sanctuary", "Kovalam Beach", "Fort Kochi", "Athirappilly Falls"],
    activities: ["Houseboat Cruise", "Ayurvedic Spa", "Kathakali Performance", "Tea Garden Tour", "Wildlife Safari", "Canoeing"],
    estimatedCost: { budget: 5000, moderate: 12000, luxury: 35000, currency: "INR/day" },
    gallery: [
      "https://images.pexels.com/photos/16076997/pexels-photo-16076997.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: "ooty",
    name: "Ooty",
    country: "India",
    image: "https://images.pexels.com/photos/1591445/pexels-photo-1591445.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "The Queen of Hill Stations, Ooty captivates with its rolling tea gardens, misty mountains, and charming colonial architecture. A favorite for birthday getaways and family celebrations, Ooty's pleasant climate and scenic toy train rides make every moment feel magical. The botanical gardens and serene lakes provide perfect settings for intimate celebrations.",
    shortDescription: "Misty hill station queen with tea gardens and colonial charm",
    category: ["birthday", "honeymoon", "adventure"],
    season: ["summer", "spring"],
    rating: 4.2,
    hotels: [
      { id: "h20", name: "Taj Savoy Hotel", type: "Heritage", pricePerNight: 9000, rating: 4.6, image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h21", name: "King's Cliff", type: "Boutique", pricePerNight: 6000, rating: 4.4, image: "https://images.pexels.com/photos/272340/pexels-photo-272340.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h22", name: "Zostel Ooty", type: "Budget", pricePerNight: 1200, rating: 4.0, image: "https://images.pexels.com/photos/3003112/pexels-photo-3003112.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    venues: [
      { id: "v14", name: "Botanical Garden Lawns", type: "Garden", capacity: 500, pricePerDay: 100000, image: "https://images.pexels.com/photos/1591445/pexels-photo-1591445.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    restaurants: [
      { id: "r14", name: "Earls Court", cuisine: "Continental", priceForTwo: 1500, rating: 4.3 },
      { id: "r15", name: "Shinkows", cuisine: "Chinese", priceForTwo: 800, rating: 4.0 },
    ],
    attractions: ["Botanical Gardens", "Ooty Lake", "Doddabetta Peak", "Toy Train Ride", "Rose Garden", "Pykara Lake"],
    activities: ["Toy Train Ride", "Boating", "Tea Factory Visit", "Horse Riding", "Trekking", "Photography Tour"],
    estimatedCost: { budget: 3500, moderate: 8000, luxury: 20000, currency: "INR/day" },
    gallery: [
      "https://images.pexels.com/photos/1591445/pexels-photo-1591445.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/3254558/pexels-photo-3254558.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: "coorg",
    name: "Coorg",
    country: "India",
    image: "https://images.pexels.com/photos/3254558/pexels-photo-3254558.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "The Scotland of India, Coorg is a misty hill station famous for its coffee plantations, cascading waterfalls, and Kodava culture. Its serene homestays and resorts offer an intimate setting for birthday celebrations and family get-togethers. The aroma of fresh coffee and spice gardens creates an unforgettable sensory experience.",
    shortDescription: "Coffee-scented hill haven with misty waterfalls and homestays",
    category: ["birthday", "honeymoon", "adventure"],
    season: ["summer", "monsoon"],
    rating: 4.3,
    hotels: [
      { id: "h23", name: "Taj Madikeri Resort", type: "Luxury", pricePerNight: 15000, rating: 4.7, image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h24", name: "Orange County Resorts", type: "Resort", pricePerNight: 10000, rating: 4.5, image: "https://images.pexels.com/photos/272340/pexels-photo-272340.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h25", name: "Coffee Valley Homestay", type: "Homestay", pricePerNight: 2500, rating: 4.4, image: "https://images.pexels.com/photos/3003112/pexels-photo-3003112.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    venues: [
      { id: "v15", name: "Tamara Resort Grounds", type: "Resort Grounds", capacity: 300, pricePerDay: 200000, image: "https://images.pexels.com/photos/3254558/pexels-photo-3254558.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    restaurants: [
      { id: "r16", name: "Raintree Restaurant", cuisine: "Kodava", priceForTwo: 1200, rating: 4.4 },
      { id: "r17", name: "Coorg Cuisine", cuisine: "Local", priceForTwo: 800, rating: 4.2 },
    ],
    attractions: ["Abbey Falls", "Raja's Seat", "Madikeri Fort", "Namdroling Monastery", "Dubare Elephant Camp", "Tadiandamol Peak"],
    activities: ["Coffee Plantation Tour", "River Rafting", "Trekking", "Elephant Interaction", "Quad Biking", "Bird Watching"],
    estimatedCost: { budget: 3000, moderate: 8000, luxury: 22000, currency: "INR/day" },
    gallery: [
      "https://images.pexels.com/photos/3254558/pexels-photo-3254558.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1591445/pexels-photo-1591445.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: "tirumala",
    name: "Tirumala",
    country: "India",
    image: "https://images.pexels.com/photos/3579354/pexels-photo-3579354.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Tirumala, home to the sacred Sri Venkateswara Temple, is one of the most important pilgrimage centers in India. Thousands of couples choose Tirumala for traditional temple weddings, seeking divine blessings for their union. The spiritual energy and temple rituals create a deeply meaningful wedding experience.",
    shortDescription: "Sacred temple town for traditional spiritual weddings",
    category: ["marriage", "festival"],
    season: ["winter", "autumn", "spring"],
    rating: 4.4,
    hotels: [
      { id: "h26", name: "Tirumala Tirupati Devasthanams Guest House", type: "Pilgrim", pricePerNight: 1500, rating: 3.8, image: "https://images.pexels.com/photos/3003112/pexels-photo-3003112.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h27", name: "Fortune Select Grand Ridge", type: "Moderate", pricePerNight: 5000, rating: 4.2, image: "https://images.pexels.com/photos/272340/pexels-photo-272340.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    venues: [
      { id: "v16", name: "Sri Venkateswara Temple Kalyana Mantapam", type: "Temple Hall", capacity: 200, pricePerDay: 50000, image: "https://images.pexels.com/photos/3579354/pexels-photo-3579354.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    restaurants: [
      { id: "r18", name: "Annaprasadam Complex", cuisine: "Temple Prasadam", priceForTwo: 200, rating: 4.0 },
      { id: "r19", name: "BLW Restaurant", cuisine: "South Indian", priceForTwo: 500, rating: 4.1 },
    ],
    attractions: ["Sri Venkateswara Temple", "Silathoranam", "TTD Museum", "Akasaganga Theertham", "Papavinasam Theertham"],
    activities: ["Temple Darshan", "Trekking to Temple", "Pilgrimage Tour", "Shopping for Religious Items"],
    estimatedCost: { budget: 2000, moderate: 5000, luxury: 15000, currency: "INR/day" },
    gallery: [
      "https://images.pexels.com/photos/3579354/pexels-photo-3579354.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: "kukke-subramanya",
    name: "Kukke Subramanya",
    country: "India",
    image: "https://images.pexels.com/photos/3254558/pexels-photo-3254558.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Kukke Subramanya is a revered temple town in the Western Ghats of Karnataka, known for the Subramanya Temple dedicated to Lord Subrahmanya. The temple is particularly famous for Sankashti and Nagapratishta rituals, and many couples come here for traditional wedding ceremonies blessed by the deity.",
    shortDescription: "Sacred Western Ghats temple town for traditional rituals",
    category: ["marriage", "festival"],
    season: ["winter", "spring"],
    rating: 4.1,
    hotels: [
      { id: "h28", name: "Kukke Subramanya Temple Guest House", type: "Pilgrim", pricePerNight: 800, rating: 3.5, image: "https://images.pexels.com/photos/3003112/pexels-photo-3003112.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: "h29", name: "SR Residency", type: "Moderate", pricePerNight: 2500, rating: 4.0, image: "https://images.pexels.com/photos/272340/pexels-photo-272340.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    venues: [
      { id: "v17", name: "Subramanya Temple Kalyana Mantapam", type: "Temple Hall", capacity: 150, pricePerDay: 30000, image: "https://images.pexels.com/photos/3254558/pexels-photo-3254558.jpeg?auto=compress&cs=tinysrgb&w=400" },
    ],
    restaurants: [
      { id: "r20", name: "Temple Prasadam Counter", cuisine: "Temple Food", priceForTwo: 150, rating: 3.8 },
      { id: "r21", name: "Hotel Shree Krishna", cuisine: "South Indian", priceForTwo: 400, rating: 3.9 },
    ],
    attractions: ["Subramanya Temple", "Kumara Parvatha Trek", "Adi Subrahmanya Temple", "Bhimra Khana"],
    activities: ["Temple Darshan", "Trekking", "Nagapratishta Ritual", "Nature Walk"],
    estimatedCost: { budget: 1500, moderate: 4000, luxury: 10000, currency: "INR/day" },
    gallery: [
      "https://images.pexels.com/photos/3254558/pexels-photo-3254558.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
];

export function getDestinationById(id: string): Destination | undefined {
  return destinations.find((d) => d.id === id);
}

export function getDestinationsByCategory(category: string): Destination[] {
  return destinations.filter((d) => d.category.includes(category));
}

export function getDestinationsBySeason(season: string): Destination[] {
  return destinations.filter((d) => d.season.includes(season));
}

export function searchDestinations(query: string): Destination[] {
  const q = query.toLowerCase();
  return destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.country.toLowerCase().includes(q) ||
      d.shortDescription.toLowerCase().includes(q) ||
      d.category.some((c) => c.toLowerCase().includes(q))
  );
}
