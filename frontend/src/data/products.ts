import type { Product } from "../types/Product";

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1999,
    category: "Electronics",
    image: "https://placehold.co/400x300?text=Headphones",
    inStock: true,
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2999,
    category: "Electronics",
    image: "https://placehold.co/400x300?text=Smart+Watch",
    inStock: true,
  },
  {
    id: 3,
    name: "Laptop",
    price: 45000,
    category: "Electronics",
    image: "https://placehold.co/400x300?text=Laptop",
    inStock: true,
  },
  {
    id: 4,
    name: "Running Shoes",
    price: 2499,
    category: "Fashion",
    image: "https://placehold.co/400x300?text=Shoes",
    inStock: false,
  },
  {
    id: 5,
    name: "Backpack",
    price: 1499,
    category: "Fashion",
    image: "https://placehold.co/400x300?text=Backpack",
    inStock: true,
  },
];
