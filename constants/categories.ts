export interface SubCategory {
  id: string;
  label: string;
  links?: string[];
}

export interface Category {
  id: string;
  label: string;
  subCategories: SubCategory[];
}

export const CATEGORIES: Category[] = [
  {
    id: "kitchen",
    label: "Kitchen",
    subCategories: [
      { id: "utensils", label: "Utensils", links: ["Spatulas", "Whisks", "Peelers", "Tongs", "Garlic Presses"] },
      { id: "stands", label: "Stands", links: ["Cake Stands", "Spice Racks", "Knife Blocks", "Utensil Holders"] },
      { id: "dishwashing", label: "Dishwashing", links: ["Sponges", "Brushes", "Drying Racks", "Gloves"] },
      { id: "storage", label: "Storage", links: ["Food Containers", "Glass Jars", "Lunch Boxes", "Bread Bins"] },
    ],
  },
  {
    id: "electricity",
    label: "Electricity",
    subCategories: [
      { id: "lighting", label: "Lighting", links: ["LED Bulbs", "Strip Lights", "Desk Lamps", "Garden Lights"] },
      { id: "gadgets", label: "Gadgets", links: ["Power Banks", "Wireless Chargers", "Bluetooth Speakers", "Fans"] },
      { id: "cables", label: "Cables", links: ["USB-C Cables", "HDMI Cables", "Extension Leads", "Ethernet Cables"] },
      { id: "smart-home", label: "Smart Home", links: ["Smart Plugs", "Security Cameras", "Thermostats", "Sensors"] },
    ],
  },
  {
    id: "home-pets",
    label: "Home & Pets",
    subCategories: [
      { id: "pet-toys", label: "Pet Toys", links: ["Cat Wands", "Chew Balls", "Plush Toys", "Laser Pointers"] },
      { id: "grooming", label: "Grooming", links: ["Nail Clippers", "Slicker Brushes", "Grooming Gloves", "Shampoos"] },
      { id: "decor", label: "Decor", links: ["Throw Pillows", "Floating Shelves", "Plant Pots", "Mirrors", "Wall Clocks"] },
      { id: "home-essentials", label: "Home Essentials", links: ["Drawer Organisers", "Hangers", "Laundry Baskets", "Lint Rollers", "Shoe Racks"] },
    ],
  },
  {
    id: "mobile-accessories",
    label: "Mobile Accessories",
    subCategories: [
      { id: "phone-cases", label: "Phone Cases", links: ["Silicone Cases", "Clear Cases", "Wallet Cases", "Rugged Cases"] },
      { id: "chargers", label: "Chargers", links: ["Wall Chargers", "Car Chargers", "MagSafe", "Charging Docks"] },
      { id: "screen-protectors", label: "Screen Protectors", links: ["Tempered Glass", "Privacy Screen", "Camera Lens", "Matte Film"] },
      { id: "holders-mounts", label: "Holders & Mounts", links: ["Car Mounts", "Desk Stands", "Bike Holders", "Tripods"] },
    ],
  },
  {
    id: "beauty-tools",
    label: "Beauty Tools",
    subCategories: [
      { id: "skincare-tools", label: "Skincare Tools", links: ["LED Masks", "Jade Rollers", "Facial Steamers", "Pore Vacuums"] },
      { id: "hair-tools", label: "Hair Tools", links: ["Straighteners", "Curling Wands", "Hair Dryers", "Detangling Brushes"] },
      { id: "makeup-accessories", label: "Makeup Accessories", links: ["Brush Sets", "Beauty Sponges", "Organisers", "Mirrors"] },
      { id: "nail-care", label: "Nail Care", links: ["Electric Drills", "UV Lamps", "Polish Sets", "Manicure Tools"] },
    ],
  },
  {
    id: "fitness-wellness",
    label: "Fitness & Wellness",
    subCategories: [
      { id: "fitness-accessories", label: "Fitness Accessories", links: ["Resistance Bands", "Dumbbells", "Pull-up Bars", "Gym Gloves"] },
      { id: "recovery-tools", label: "Recovery Tools", links: ["Massage Guns", "Foam Rollers", "Heating Pads", "Cupping Sets"] },
      { id: "yoga", label: "Yoga", links: ["Yoga Mats", "Yoga Blocks", "Yoga Straps", "Meditation Cushions"] },
      { id: "wearables", label: "Wearables", links: ["Fitness Trackers", "Smart Watches", "Heart Rate Monitors", "Smart Scales"] },
    ],
  },
  {
    id: "car-accessories",
    label: "Car Accessories",
    subCategories: [
      { id: "interior-accessories", label: "Interior Accessories", links: ["Phone Holders", "Seat Cushions", "Trash Bins", "Headrest Pillows"] },
      { id: "cleaning", label: "Cleaning", links: ["Vacuum Cleaners", "Microfiber Cloths", "Wash Mitts", "Glass Cleaners"] },
      { id: "electronics", label: "Electronics", links: ["Dash Cams", "Jump Starters", "FM Transmitters", "Diagnostic Scanners"] },
      { id: "organisers", label: "Organisers", links: ["Boot Organisers", "Glove Box", "Seat Organisers", "Trunk Nets"] },
    ],
  },
  {
    id: "jewellery-bags",
    label: "Jewellery & Bags",
    subCategories: [
      { id: "jewellery", label: "Jewellery", links: ["Necklaces", "Earrings", "Bracelets", "Rings"] },
      { id: "bags", label: "Bags", links: ["Tote Bags", "Crossbody Bags", "Backpacks", "Travel Duffels"] },
      { id: "watches", label: "Watches", links: ["Quartz Watches", "Sports Watches", "Smart Watches", "Chronographs"] },
    ],
  },
];

export function getCategoryLabel(id: string | null): string | null {
  if (!id) return null;
  return CATEGORIES.find((c) => c.id === id)?.label ?? null;
}

export function getSubCategoryLabel(id: string | null): string | null {
  if (!id) return null;
  for (const cat of CATEGORIES) {
    const sub = cat.subCategories.find((s) => s.id === id);
    if (sub) return sub.label;
  }
  return null;
}
