import perfume1 from "@/assets/products/perfume-1.jpg";
import perfume2 from "@/assets/products/perfume-2.jpg";
import perfume3 from "@/assets/products/perfume-3.jpg";
import perfume4 from "@/assets/products/perfume-4.jpg";

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  fragranceType: string;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  sizes: string[];
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  isSale?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Emerald Garden",
    price: 129,
    originalPrice: 159,
    category: "Unisex",
    fragranceType: "Fresh",
    description: "A refreshing blend of citrus and green notes inspired by nature's finest gardens.",
    image: perfume1,
    rating: 4.8,
    reviews: 234,
    notes: {
      top: ["Bergamot", "Green Tea", "Mint"],
      heart: ["Jasmine", "Lily of the Valley", "Rose"],
      base: ["Cedarwood", "Musk", "Amber"]
    },
    sizes: ["30ml", "50ml", "100ml"],
    inStock: true,
    isBestSeller: true,
    isSale: true
  },
  {
    id: 2,
    name: "Golden Oud",
    price: 189,
    category: "Men",
    fragranceType: "Oriental",
    description: "Luxurious oud essence with warm spices and precious woods.",
    image: perfume2,
    rating: 4.9,
    reviews: 189,
    notes: {
      top: ["Saffron", "Cardamom", "Pink Pepper"],
      heart: ["Oud", "Rose", "Patchouli"],
      base: ["Sandalwood", "Vanilla", "Leather"]
    },
    sizes: ["50ml", "100ml"],
    inStock: true,
    isBestSeller: true
  },
  {
    id: 3,
    name: "Midnight Noir",
    price: 149,
    category: "Women",
    fragranceType: "Woody",
    description: "A mysterious and sophisticated fragrance for evening elegance.",
    image: perfume3,
    rating: 4.7,
    reviews: 156,
    notes: {
      top: ["Blackcurrant", "Plum", "Mandarin"],
      heart: ["Iris", "Orchid", "Peony"],
      base: ["Vetiver", "Tonka Bean", "Praline"]
    },
    sizes: ["30ml", "50ml", "100ml"],
    inStock: true,
    isNew: true
  },
  {
    id: 4,
    name: "Velvet Rose",
    price: 139,
    category: "Women",
    fragranceType: "Floral",
    description: "Romantic rose bouquet with velvety smooth undertones.",
    image: perfume4,
    rating: 4.6,
    reviews: 201,
    notes: {
      top: ["Lemon", "Peach", "Red Berries"],
      heart: ["Turkish Rose", "Peony", "Geranium"],
      base: ["Vanilla", "White Musk", "Sandalwood"]
    },
    sizes: ["30ml", "50ml", "100ml"],
    inStock: true,
    isBestSeller: true
  },
  {
    id: 5,
    name: "Ocean Breeze",
    price: 119,
    category: "Unisex",
    fragranceType: "Fresh",
    description: "Crisp aquatic notes reminiscent of coastal mornings.",
    image: perfume1,
    rating: 4.5,
    reviews: 178,
    notes: {
      top: ["Sea Salt", "Grapefruit", "Mint"],
      heart: ["Lavender", "Sage", "Geranium"],
      base: ["Driftwood", "Amber", "Musk"]
    },
    sizes: ["50ml", "100ml"],
    inStock: true
  },
  {
    id: 6,
    name: "Amber Nights",
    price: 159,
    category: "Men",
    fragranceType: "Oriental",
    description: "Warm amber embrace with exotic spices and rich woods.",
    image: perfume2,
    rating: 4.8,
    reviews: 145,
    notes: {
      top: ["Cinnamon", "Nutmeg", "Orange"],
      heart: ["Amber", "Incense", "Myrrh"],
      base: ["Patchouli", "Oakmoss", "Benzoin"]
    },
    sizes: ["50ml", "100ml"],
    inStock: true,
    isNew: true
  },
  {
    id: 7,
    name: "Jasmine Dreams",
    price: 129,
    originalPrice: 149,
    category: "Women",
    fragranceType: "Floral",
    description: "Delicate jasmine petals in a dreamy white floral composition.",
    image: perfume3,
    rating: 4.7,
    reviews: 192,
    notes: {
      top: ["Pear", "Pink Pepper", "Mandarin"],
      heart: ["Jasmine Sambac", "Tuberose", "Orange Blossom"],
      base: ["Cashmeran", "Vanilla", "Tonka Bean"]
    },
    sizes: ["30ml", "50ml", "100ml"],
    inStock: true,
    isSale: true
  },
  {
    id: 8,
    name: "Cedar Forest",
    price: 139,
    category: "Men",
    fragranceType: "Woody",
    description: "Majestic cedar trees meet fresh mountain air.",
    image: perfume4,
    rating: 4.6,
    reviews: 167,
    notes: {
      top: ["Juniper", "Cypress", "Bergamot"],
      heart: ["Cedar", "Pine", "Clary Sage"],
      base: ["Vetiver", "Patchouli", "Moss"]
    },
    sizes: ["50ml", "100ml"],
    inStock: true
  },
  {
    id: 9,
    name: "Citrus Sunrise",
    price: 109,
    category: "Unisex",
    fragranceType: "Fresh",
    description: "Energizing citrus burst perfect for daytime wear.",
    image: perfume1,
    rating: 4.4,
    reviews: 143,
    notes: {
      top: ["Lemon", "Orange", "Grapefruit"],
      heart: ["Neroli", "Petitgrain", "Basil"],
      base: ["White Musk", "Vetiver", "Cedarwood"]
    },
    sizes: ["30ml", "50ml", "100ml"],
    inStock: true,
    isBestSeller: true
  },
  {
    id: 10,
    name: "Spice Market",
    price: 169,
    category: "Men",
    fragranceType: "Oriental",
    description: "Exotic spice bazaar captured in a sophisticated blend.",
    image: perfume2,
    rating: 4.9,
    reviews: 198,
    notes: {
      top: ["Black Pepper", "Ginger", "Cardamom"],
      heart: ["Cinnamon", "Clove", "Star Anise"],
      base: ["Tobacco", "Leather", "Vanilla"]
    },
    sizes: ["50ml", "100ml"],
    inStock: true,
    isNew: true
  },
  {
    id: 11,
    name: "Cherry Blossom",
    price: 134,
    category: "Women",
    fragranceType: "Floral",
    description: "Delicate cherry blossoms in spring bloom.",
    image: perfume3,
    rating: 4.5,
    reviews: 176,
    notes: {
      top: ["Cherry", "Almond", "Bergamot"],
      heart: ["Cherry Blossom", "Magnolia", "Rose"],
      base: ["Vanilla", "Heliotrope", "Musk"]
    },
    sizes: ["30ml", "50ml", "100ml"],
    inStock: true
  },
  {
    id: 12,
    name: "Leather & Smoke",
    price: 179,
    category: "Men",
    fragranceType: "Woody",
    description: "Bold leather with smoky undertones for the modern gentleman.",
    image: perfume4,
    rating: 4.7,
    reviews: 154,
    notes: {
      top: ["Birch", "Violet Leaf", "Pepper"],
      heart: ["Leather", "Cedar", "Patchouli"],
      base: ["Smoke", "Vanilla", "Ambergris"]
    },
    sizes: ["50ml", "100ml"],
    inStock: true
  },
  {
    id: 13,
    name: "Lavender Fields",
    price: 124,
    originalPrice: 144,
    category: "Unisex",
    fragranceType: "Fresh",
    description: "Soothing lavender fields under Provence sunshine.",
    image: perfume1,
    rating: 4.6,
    reviews: 189,
    notes: {
      top: ["Lavender", "Rosemary", "Mint"],
      heart: ["Lavender Absolute", "Geranium", "Clary Sage"],
      base: ["Tonka Bean", "Vanilla", "Musk"]
    },
    sizes: ["30ml", "50ml", "100ml"],
    inStock: true,
    isSale: true
  },
  {
    id: 14,
    name: "Vanilla Orchid",
    price: 144,
    category: "Women",
    fragranceType: "Oriental",
    description: "Creamy vanilla meets exotic orchid in perfect harmony.",
    image: perfume2,
    rating: 4.8,
    reviews: 223,
    notes: {
      top: ["Mandarin", "Pear", "Pink Pepper"],
      heart: ["Orchid", "Jasmine", "Orange Blossom"],
      base: ["Vanilla", "Sandalwood", "Benzoin"]
    },
    sizes: ["30ml", "50ml", "100ml"],
    inStock: true,
    isBestSeller: true
  },
  {
    id: 15,
    name: "Vetiver Noir",
    price: 154,
    category: "Men",
    fragranceType: "Woody",
    description: "Dark vetiver roots with mysterious depth.",
    image: perfume3,
    rating: 4.7,
    reviews: 161,
    notes: {
      top: ["Grapefruit", "Black Pepper", "Cardamom"],
      heart: ["Vetiver", "Sage", "Orris"],
      base: ["Oakmoss", "Patchouli", "Tonka Bean"]
    },
    sizes: ["50ml", "100ml"],
    inStock: true
  },
  {
    id: 16,
    name: "Peony Paradise",
    price: 134,
    category: "Women",
    fragranceType: "Floral",
    description: "Fresh peony blooms in a garden paradise.",
    image: perfume4,
    rating: 4.6,
    reviews: 194,
    notes: {
      top: ["Litchi", "Freesia", "Red Apple"],
      heart: ["Peony", "Rose", "Magnolia"],
      base: ["Patchouli", "Vanilla", "White Musk"]
    },
    sizes: ["30ml", "50ml", "100ml"],
    inStock: true,
    isNew: true
  },
  {
    id: 17,
    name: "Bergamot Bliss",
    price: 114,
    category: "Unisex",
    fragranceType: "Fresh",
    description: "Uplifting bergamot with Mediterranean charm.",
    image: perfume1,
    rating: 4.5,
    reviews: 172,
    notes: {
      top: ["Bergamot", "Lemon", "Ginger"],
      heart: ["Neroli", "White Tea", "Jasmine"],
      base: ["Musk", "Ambroxan", "Cedarwood"]
    },
    sizes: ["50ml", "100ml"],
    inStock: true
  },
  {
    id: 18,
    name: "Sandalwood Serenity",
    price: 164,
    category: "Unisex",
    fragranceType: "Woody",
    description: "Peaceful sandalwood meditation in a bottle.",
    image: perfume2,
    rating: 4.9,
    reviews: 207,
    notes: {
      top: ["Cardamom", "Bergamot", "Lavender"],
      heart: ["Sandalwood", "Iris", "Violet"],
      base: ["Vanilla", "Musk", "Amber"]
    },
    sizes: ["50ml", "100ml"],
    inStock: true,
    isBestSeller: true
  },
  {
    id: 19,
    name: "Iris Elegance",
    price: 149,
    category: "Women",
    fragranceType: "Floral",
    description: "Powdery iris sophistication for the refined woman.",
    image: perfume3,
    rating: 4.7,
    reviews: 183,
    notes: {
      top: ["Bergamot", "Neroli", "Pink Pepper"],
      heart: ["Iris", "Violet", "Rose"],
      base: ["Vetiver", "Sandalwood", "Musk"]
    },
    sizes: ["30ml", "50ml", "100ml"],
    inStock: true
  },
  {
    id: 20,
    name: "Tobacco Vanilla",
    price: 174,
    originalPrice: 199,
    category: "Men",
    fragranceType: "Oriental",
    description: "Rich tobacco leaves sweetened with Madagascar vanilla.",
    image: perfume4,
    rating: 4.9,
    reviews: 241,
    notes: {
      top: ["Tobacco Leaf", "Spicy Notes", "Ginger"],
      heart: ["Tonka Bean", "Cacao", "Tobacco Blossom"],
      base: ["Vanilla", "Dried Fruits", "Wood Sap"]
    },
    sizes: ["50ml", "100ml"],
    inStock: true,
    isBestSeller: true,
    isSale: true
  }
];
