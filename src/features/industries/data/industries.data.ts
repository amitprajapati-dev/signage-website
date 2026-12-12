
export type Industry = {
  id: string;
  title: string;
  description: string;
  image: string;
  solutions: string[];
};

export const industries: Industry[] = [
  {
    id: "retail-shopping",
    title: "Retail & Shopping",
    description:
      "Create a memorable shopping experience with impactful storefront signage, promotional displays and in-store branding.",
    image: "/images/industries/retail.jpg",
    solutions: [
      "Shopfront Signage",
      "3D Letter Signs",
      "Promotional Displays",
      "In-store Branding",
    ],
  },
  {
    id: "corporate-offices",
    title: "Corporate & Offices",
    description:
      "Build a professional workplace identity with reception signs, office branding and directional signage.",
    image: "/images/industries/corporate.jpg",
    solutions: [
      "Reception Branding",
      "Office Signage",
      "Wayfinding Signs",
      "Wall Graphics",
    ],
  },
  {
    id: "hotels-restaurants",
    title: "Hotels & Restaurants",
    description:
      "Enhance guest experiences with attractive exterior signs, menu boards and interior branding.",
    image: "/images/industries/hospitality.jpg",
    solutions: [
      "Restaurant Signage",
      "Menu Boards",
      "LED Signs",
      "Interior Branding",
    ],
  },
  {
    id: "healthcare",
    title: "Healthcare",
    description:
      "Make healthcare spaces easier to navigate with clear directional signs and professional visual communication.",
    image: "/images/industries/healthcare.jpg",
    solutions: [
      "Hospital Signage",
      "Directional Signs",
      "Department Boards",
      "Safety Signage",
    ],
  },
  {
    id: "education",
    title: "Education",
    description:
      "Create organized and engaging learning environments through campus signage and institutional branding.",
    image: "/images/industries/education.jpg",
    solutions: [
      "Campus Signage",
      "Classroom Signs",
      "Wayfinding",
      "Wall Graphics",
    ],
  },
  {
    id: "events-exhibitions",
    title: "Events & Exhibitions",
    description:
      "Make events stand out with exhibition displays, branded backdrops and promotional signage.",
    image: "/images/industries/events.jpg",
    solutions: [
      "Exhibition Standees",
      "Event Backdrops",
      "Booth Branding",
      "Promotional Displays",
    ],
  },
];
