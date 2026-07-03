import { Product, Review, ServiceType } from './types';

export const STORE_DETAILS = {
  name: "New Prakash Watch Co.",
  tagline: "Every Second Matters. Wear Time with Style.",
  heroTitle: "Timeless Style. Trusted Quality.",
  heroSubtitle: "Discover an exclusive collection of premium watches, wall clocks, and accessories from leading brands. Whether you're looking for an elegant timepiece or a stylish everyday watch, we offer quality products at competitive prices.",
  googleRating: 4.1,
  googleReviewsCount: 472,
  address: "WZ-195, Main Road, P Block, Palam, New Delhi, Delhi – 110045",
  phone: "011-2503-0178",
  businessHours: {
    days: "Monday – Sunday",
    time: "10:00 AM – 9:00 PM"
  },
  mission: "New Prakash Watch Co. is a trusted watch store located in Palam, New Delhi, serving customers with quality timepieces and reliable service for many years. We offer a carefully selected collection of watches for men, women, and kids from popular brands, along with wall clocks and essential watch accessories. Our mission is to provide stylish, durable, and affordable watches backed by excellent customer service."
};

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Amit Sharma",
    rating: 5,
    text: "Good collection of watches among all price ranges. Bought a beautiful Casio watch here and the service was very professional.",
    date: "2 months ago",
    verified: true,
    avatarText: "AS"
  },
  {
    id: "rev-2",
    author: "Priya Patel",
    rating: 4,
    text: "Good staff and service. I went for battery and strap replacement. They did it in 5 minutes at a very reasonable price.",
    date: "1 month ago",
    verified: true,
    avatarText: "PP"
  },
  {
    id: "rev-3",
    author: "Rohan Verma",
    rating: 5,
    text: "Reasonable prices with quality products. Highly recommend for buying elegant wall clocks too, great variety of modern designs.",
    date: "3 weeks ago",
    verified: true,
    avatarText: "RV"
  },
  {
    id: "rev-4",
    author: "Kavita Singh",
    rating: 4,
    text: "Excellent shopping experience, helpful staff that guided me to pick the perfect wedding gift watch within my budget.",
    date: "1 week ago",
    verified: true,
    avatarText: "KS"
  }
];

export const PRODUCTS: Product[] = [
  // Men's Watches
  {
    id: "m-1",
    name: "Classic Chronograph Edition",
    category: "men",
    subcategory: "Analog Watches",
    price: 3499,
    originalPrice: 4999,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80",
    rating: 4.5,
    reviewsCount: 38,
    description: "An elegant chronograph watch designed for formal occasions and business wear. Features a durable steel bezel, tachymeter scale, and genuine black leather strap.",
    brand: "Titan",
    features: ["Date Indicator", "Water Resistant to 50m", "Stainless Steel Case", "Genuine Leather Strap"]
  },
  {
    id: "m-2",
    name: "Rugged Stealth Digital",
    category: "men",
    subcategory: "Digital Watches",
    price: 1899,
    originalPrice: 2499,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80",
    rating: 4.3,
    reviewsCount: 54,
    description: "Built for active lifestyles, this robust digital watch offers world time, stopwatch capabilities, alarms, and a high-contrast backlight inside an impact-resistant body.",
    brand: "Casio",
    features: ["Impact Resistant", "Alarm & Stopwatch", "Water Resistant 100m", "LED Backlight"]
  },
  {
    id: "m-3",
    name: "Prestige Executive Gold",
    category: "men",
    subcategory: "Formal Watches",
    price: 5999,
    originalPrice: 7999,
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=600&q=80",
    rating: 4.7,
    reviewsCount: 22,
    description: "Make a striking impression with this high-polish gold-plated analog watch. Complete with a luxurious gold link band, deep emerald dial face, and classic Roman hour markers.",
    brand: "Sonata",
    features: ["22K Gold Plated", "Japanese Quartz Movement", "Scratch-Resistant Crystal", "Luxurious Link Clasp"]
  },
  {
    id: "m-4",
    name: "Modern Minimalist Slate",
    category: "men",
    subcategory: "Casual Watches",
    price: 2499,
    originalPrice: 3499,
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80",
    rating: 4.2,
    reviewsCount: 19,
    description: "Sleek, slimline analog watch featuring an ultra-thin black steel dial, sandblasted charcoal finish, and simple silver baton markers for effortless everyday styling.",
    brand: "Fastrack",
    features: ["Ultra-Thin Design", "Surgical Grade Steel Case", "Sweat-Resistant Mesh Band", "Minimalist Dial Layout"]
  },
  {
    id: "m-5",
    name: "Diver Pro Sport",
    category: "men",
    subcategory: "Sports Watches",
    price: 4200,
    originalPrice: 5500,
    image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=600&q=80",
    rating: 4.6,
    reviewsCount: 29,
    description: "Designed for water enthusiasts, this professional diver-style watch offers a unidirectional rotating bezel, bright luminescent hands, and a heavy-duty stainless steel bracelet.",
    brand: "Casio Edifice",
    features: ["Screw-Down Crown", "Super-Luminova Hands", "Rotating Bezel", "Water Resistant 200m"]
  },

  // Women's Watches
  {
    id: "w-1",
    name: "Rose Gold Grace",
    category: "women",
    subcategory: "Elegant Watches",
    price: 3999,
    originalPrice: 5499,
    image: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    reviewsCount: 41,
    description: "A gorgeous, feminine watch featuring a polished rose-gold case encrusted with subtle crystal details, paired with a matching mesh strap for perfect desk-to-dinner elegance.",
    brand: "Titan Raga",
    features: ["Swarovski Crystals", "Rose Gold Plated", "Jewelry Clasp", "Slim Profile"]
  },
  {
    id: "w-2",
    name: "Chic Minimalist Silver",
    category: "women",
    subcategory: "Daily Wear Watches",
    price: 1999,
    originalPrice: 2799,
    image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=600&q=80",
    rating: 4.4,
    reviewsCount: 32,
    description: "Clean, classic, and extremely comfortable. This light silver-toned watch matches perfectly with casual and professional outfits alike.",
    brand: "Sonata",
    features: ["All-Weather Durability", "Sunray Dial", "Hypoallergenic Strap", "Lightweight Construction"]
  },
  {
    id: "w-3",
    name: "Scarlet Modern Fashion",
    category: "women",
    subcategory: "Fashion Watches",
    price: 2899,
    originalPrice: 3999,
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=600&q=80",
    rating: 4.5,
    reviewsCount: 15,
    description: "A bold fashion statement featuring an elegant circular cream dial nested in a golden frame, finished with a beautiful, rich crimson textured leather strap.",
    brand: "Fastrack",
    features: ["Genuine Leather Strap", "Golden Accent Hardware", "Textured Dial Face", "2-Year Warranty"]
  },

  // Kids' Watches
  {
    id: "k-1",
    name: "Speedy Action Band",
    category: "kids",
    subcategory: "Digital Watches",
    price: 799,
    originalPrice: 1199,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80",
    rating: 4.3,
    reviewsCount: 28,
    description: "A super fun, lightweight digital watch for kids. Features a bright blue and yellow silicone strap, step counter display, and light-up buttons.",
    brand: "Zoop by Titan",
    features: ["Soft Silicone Strap", "Water Resistant to 30m", "Alarm & Hourly Chime", "Multi-Color Backlight"]
  },
  {
    id: "k-2",
    name: "Cartoon Pals Analog",
    category: "kids",
    subcategory: "Cartoon-Themed Watches",
    price: 699,
    originalPrice: 999,
    image: "https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&w=600&q=80",
    rating: 4.2,
    reviewsCount: 17,
    description: "Helps youngsters learn to read time with numbered minute tracks, color-coded hands, and cheerful illustrations on the watch dial.",
    brand: "Zoop",
    features: ["Easy-to-Read Numbers", "Shatter-Resistant Acrylic", "Washable Fabric Strap", "Fun Character Art"]
  },

  // Wall Clocks
  {
    id: "c-1",
    name: "Aero Minimalist Wood Clock",
    category: "clocks",
    subcategory: "Modern Wall Clocks",
    price: 1499,
    originalPrice: 1999,
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=600&q=80",
    rating: 4.6,
    reviewsCount: 45,
    description: "A gorgeous modern wall clock with quiet-sweep continuous motion (no ticking noise). Made of rich birch wood with white aluminum dial hands.",
    brand: "Ajanta",
    features: ["Silent Sweep Movement", "Solid Natural Wood Frame", "Large Readable Numbers", "AA Battery Included"]
  },
  {
    id: "c-2",
    name: "Mid-Century Designer Sunburst",
    category: "clocks",
    subcategory: "Designer Clocks",
    price: 2199,
    originalPrice: 2999,
    image: "https://images.unsplash.com/photo-1560243563-062bfc001d68?auto=format&fit=crop&w=600&q=80",
    rating: 4.7,
    reviewsCount: 31,
    description: "Transform your living room wall with this striking starburst clock. Blending golden metal spokes and black accent hours for a true vintage luxury vibe.",
    brand: "Rhythm",
    features: ["Stunning Focal Piece", "Metallic Finish Spikes", "Accurate Quartz Movement", "Non-Ticking Mechanism"]
  },

  // Watch Accessories
  {
    id: "a-1",
    name: "Premium Italian Suede Strap",
    category: "accessories",
    subcategory: "Watch Straps",
    price: 499,
    originalPrice: 799,
    image: "https://images.unsplash.com/photo-1558137623-ce933996c730?auto=format&fit=crop&w=600&q=80",
    rating: 4.5,
    reviewsCount: 62,
    description: "Give your favorite watch a fresh face with this top-grain suede strap. Hand-stitched with reinforced quick-release spring bars for effortless swapping.",
    brand: "Universal Fit",
    features: ["Italian Suede", "Quick Release Pins", "Stainless Steel Buckle", "Available in 18, 20, 22mm"]
  },
  {
    id: "a-2",
    name: "Premium Watch Care & Cleaning Kit",
    category: "accessories",
    subcategory: "Watch Care Products",
    price: 349,
    originalPrice: 499,
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
    rating: 4.3,
    reviewsCount: 23,
    description: "A complete non-abrasive solution to keep your luxury watches glowing. Includes organic spray solution, a double-sided microfiber polishing cloth, and detailing brush.",
    brand: "WatchCare Pro",
    features: ["Non-Alcoholic Formula", "Fine Bristle Dust Brush", "Double Sided Plush Cloth", "Safe for Gold & Plated Steel"]
  }
];

export const SERVICES: ServiceType[] = [
  {
    id: "srv-battery",
    name: "Watch Battery Replacement",
    basePrice: 99,
    description: "Fast, reliable power restoration using top-quality long-lasting Swiss and Japanese batteries. Includes checking water seal rings.",
    estimatedTime: "5 - 10 Minutes"
  },
  {
    id: "srv-strap",
    name: "Watch Strap Replacement & Sizing",
    basePrice: 199,
    description: "Choose from our wide collection of premium leather, sporty silicone, or elegant metallic bands. Custom resizing to fit your wrist perfectly.",
    estimatedTime: "5 - 15 Minutes"
  },
  {
    id: "srv-glass",
    name: "Glass & Crystal Scratch Repair",
    basePrice: 499,
    description: "Replace shattered, cracked, or heavily scratched mineral glass or sapphire crystal with authentic original factory parts.",
    estimatedTime: "1 - 2 Days"
  },
  {
    id: "srv-movement",
    name: "Complete Movement Servicing",
    basePrice: 799,
    description: "Detailed internal diagnostic, ultrasonic cleaning of gear trains, precision lubrication, and digital timing calibration for quartz and automatic watches.",
    estimatedTime: "3 - 5 Days"
  },
  {
    id: "srv-consultation",
    name: "Product & Gift Consultation",
    basePrice: 0,
    description: "Get personalized recommendations from our in-store watch experts to select the perfect gift or brand timepiece matching your style and budget.",
    estimatedTime: "15 Minutes (Free)"
  }
];
