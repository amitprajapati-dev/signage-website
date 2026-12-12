

export type PortfolioProject = {
  id: string;
  title: string;
  category: string;
  serviceSlug: string;
  description: string;
  image: string;
  challenge: string;
  solution: string;
  materials: string[];
  applications: string[];
};

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "retail-store-signage",
    title: "Retail Storefront Signage",
    category: "Sign Boards",
    serviceSlug: "sign-boards",
    description:
      "Custom storefront signage designed to create a strong and visible brand presence.",
    image: "/images/portfolio/retail-signage.jpg",

    challenge:
      "The storefront needed a clear visual identity that could help customers recognise the business from outside.",
    solution:
      "A customised storefront signage concept focused on brand visibility, clean typography and a strong exterior presence.",
    materials: ["Acrylic", "ACP", "LED Lighting"],
    applications: ["Retail Storefront", "Exterior Branding"],

  },
  {
    id: "office-branding",
    title: "Corporate Office Branding",
    category: "Indoor Signage",
    serviceSlug: "indoor-signage",
    description:
      "Professional interior branding and signage for a modern office environment.",
    image: "/images/portfolio/office-branding.jpg",

    challenge:
      "The office space needed a more consistent visual identity and a professional environment for visitors.",
    solution:
      "An interior branding approach combining wall graphics, reception signage and clear visual communication.",
    materials: ["Acrylic", "Vinyl Graphics", "PVC"],
    applications: ["Reception Area", "Office Interiors"],

  },
  {
    id: "vehicle-branding-project",
    title: "Commercial Vehicle Branding",
    category: "Vehicle Branding",
    serviceSlug: "vehicle-branding",
    description:
      "Eye-catching vehicle graphics designed for business visibility on the move.",
    image: "/images/portfolio/vehicle-branding1.jpg",

    challenge:
      "The business wanted to use its commercial vehicles as a consistent brand communication medium.",
    solution:
      "A vehicle graphics concept using brand colours, visible messaging and customised layouts.",
    materials: ["Printable Vinyl", "Lamination Film"],
    applications: ["Commercial Vehicles", "Fleet Branding"],

  },
  {
    id: "led-display-project",
    title: "Digital LED Display",
    category: "LED Signage",
    serviceSlug: "led-signage",
    description:
      "Digital LED display solution for dynamic promotional communication.",
    image: "/images/portfolio/led-display.jpg",

    challenge:
      "The display space needed a dynamic way to communicate promotional messages and visual content.",
    solution:
      "A digital LED display concept designed around screen visibility, content presentation and the available installation space.",
    materials: ["LED Modules", "LED Panels", "Control System"],
    applications: ["Retail Promotions", "Digital Advertising"],

  },
];
