
export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  rating: number;
  stock: number;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    price: 2499,
    category: "Footwear",
    description:
      "Comfortable everyday sneakers designed for walking and casual outings.",
    image: "👟",
    rating: 4.8,
    stock: 12,
  },
  {
    id: "urban-backpack",
    name: "Urban Backpack",
    price: 1799,
    category: "Accessories",
    description:
      "A spacious everyday backpack suitable for college, travel and work.",
    image: "🎒",
    rating: 4.6,
    stock: 20,
  },
  {
    id: "classic-watch",
    name: "Classic Watch",
    price: 3299,
    category: "Accessories",
    description:
      "A minimal watch with a timeless design for everyday use.",
    image: "⌚",
    rating: 4.7,
    stock: 8,
  },
  {
    id: "wireless-headphones",
    name: "Wireless Headphones",
    price: 2199,
    category: "Electronics",
    description:
      "Wireless headphones designed for music, entertainment and calls.",
    image: "🎧",
    rating: 4.5,
    stock: 15,
  },
  {
    id: "smart-bottle",
    name: "Smart Bottle",
    price: 899,
    category: "Lifestyle",
    description:
      "A reusable water bottle for your daily activities and travel.",
    image: "🧴",
    rating: 4.4,
    stock: 25,
  },
  {
    id: "street-cap",
    name: "Street Cap",
    price: 699,
    category: "Fashion",
    description:
      "A casual cap designed to complement your everyday streetwear.",
    image: "🧢",
    rating: 4.3,
    stock: 18,
  },
  {
    id: "travel-mug",
    name: "Travel Mug",
    price: 599,
    category: "Lifestyle",
    description:
      "A convenient travel mug for carrying your favourite drinks.",
    image: "☕",
    rating: 4.5,
    stock: 30,
  },
  {
    id: "gaming-mouse",
    name: "Gaming Mouse",
    price: 1499,
    category: "Electronics",
    description:
      "A responsive computer mouse for everyday work and gaming.",
    image: "🖱️",
    rating: 4.7,
    stock: 10,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
