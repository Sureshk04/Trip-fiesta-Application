export interface EventCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  destinations: string[];
}

export const eventCategories: EventCategory[] = [
  {
    id: "new-year",
    name: "New Year Parties",
    description: "Ring in the new year at the most electrifying destinations. From beach raves in Goa to snowy celebrations in Manali, experience unforgettable New Year moments.",
    icon: "Champagne",
    image: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800",
    destinations: ["goa", "pondicherry", "manali", "dubai"],
  },
  {
    id: "birthday",
    name: "Birthday Celebrations",
    description: "Make every birthday extraordinary. Whether it's a beachside bash in Goa, a cozy hill retreat in Ooty, or a café celebration in Pondicherry, create memories that last a lifetime.",
    icon: "Cake",
    image: "https://images.pexels.com/photos/3019491/pexels-photo-3019491.jpeg?auto=compress&cs=tinysrgb&w=800",
    destinations: ["goa", "ooty", "coorg", "pondicherry"],
  },
  {
    id: "marriage",
    name: "Marriage Destinations",
    description: "From royal palace weddings in Jaipur to serene temple ceremonies in Tirumala, find the perfect destination to begin your forever journey together.",
    icon: "Heart",
    image: "https://images.pexels.com/photos/3579354/pexels-photo-3579354.jpeg?auto=compress&cs=tinysrgb&w=800",
    destinations: ["tirumala", "kukke-subramanya", "jaipur", "kerala"],
  },
  {
    id: "festival",
    name: "Traditional Festivals",
    description: "Immerse yourself in India's vibrant cultural tapestry. Experience temple festivals in Kerala, grand celebrations in Jaipur, and sacred rituals in Tirumala.",
    icon: "Sparkles",
    image: "https://images.pexels.com/photos/16076997/pexels-photo-16076997.jpeg?auto=compress&cs=tinysrgb&w=800",
    destinations: ["kerala", "jaipur", "tirumala", "kukke-subramanya"],
  },
  {
    id: "adventure",
    name: "Adventure Trips",
    description: "Feed your adrenaline with thrilling experiences. Ski in Manali, raft in Coorg, scuba dive in Goa, or trek through Kerala's Western Ghats.",
    icon: "Mountain",
    image: "https://images.pexels.com/photos/301930/pexels-photo-301930.jpeg?auto=compress&cs=tinysrgb&w=800",
    destinations: ["manali", "coorg", "goa", "kerala"],
  },
  {
    id: "beach",
    name: "Beach Events",
    description: "Sun, sand, and celebrations. From beach parties in Goa to serene coastal weddings in Kerala, discover the magic of beachside events.",
    icon: "Waves",
    image: "https://images.pexels.com/photos/10147650/pexels-photo-10147650.jpeg?auto=compress&cs=tinysrgb&w=800",
    destinations: ["goa", "pondicherry", "dubai", "kerala"],
  },
];

export function getEventCategoryById(id: string): EventCategory | undefined {
  return eventCategories.find((e) => e.id === id);
}
