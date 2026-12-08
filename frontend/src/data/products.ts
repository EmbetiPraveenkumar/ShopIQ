import type { Product } from "../types/Product";

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1999,
    category: "Electronics",
    image: "/images/headphones.png",
    inStock: true,
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2999,
    category: "Electronics",
    image: "/images/smart_watch.png",
    inStock: true,
  },
  {
    id: 3,
    name: "Laptop",
    price: 45000,
    category: "Electronics",
    image: "/images/laptop.png",
    inStock: true,
  },
  {
    id: 4,
    name: "Running Shoes",
    price: 2499,
    category: "Fashion",
    image: "/images/running_shoes.png",
    inStock: false,
  },
  {
    id: 5,
    name: "Backpack",
    price: 1499,
    category: "Fashion",
    image: "/images/backpack.png",
    inStock: true,
  },
];
