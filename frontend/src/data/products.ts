import type { Product } from "../types/Product";

export const products: Product[] = [
  {
    id: 1,
    name: "Headphones",
    price: 1999,
    category: "Electronics",
    image: "/images/headphones.png",
    inStock: true,
    description:
      "Experience high-quality sound with deep bass, clear audio and comfortable ear cushions. Perfect for music, gaming and online meetings.",
    rating: 4.5,
    reviews: [
      {
        id: 1,
        user: "Rahul",
        rating: 5,
        comment: "Excellent sound quality and comfortable to wear.",
      },
      {
        id: 2,
        user: "Priya",
        rating: 4,
        comment: "Good product for the price.",
      },
    ],
  },

  {
    id: 2,
    name: "Smart Watch",
    price: 2999,
    category: "Electronics",
    image: "/images/smart_watch.png",
    inStock: true,
    description:
      "A stylish smartwatch with fitness tracking, heart rate monitoring, activity tracking and smart notifications.",
    rating: 4.3,
    reviews: [
      {
        id: 1,
        user: "Anjali",
        rating: 5,
        comment: "Beautiful design and useful features.",
      },
      {
        id: 2,
        user: "Kiran",
        rating: 4,
        comment: "Battery life and display are good.",
      },
    ],
  },

  {
    id: 3,
    name: "Laptop",
    price: 45000,
    category: "Electronics",
    image: "/images/laptop.png",
    inStock: true,
    description:
      "A versatile laptop suitable for students, office work, programming, browsing and entertainment.",
    rating: 4.7,
    reviews: [
      {
        id: 1,
        user: "Arjun",
        rating: 5,
        comment: "Great performance for everyday tasks.",
      },
      {
        id: 2,
        user: "Sneha",
        rating: 4,
        comment: "Good laptop for students and professionals.",
      },
    ],
  },

  {
    id: 4,
    name: "Running Shoes",
    price: 2499,
    category: "Fashion",
    image: "/images/running_shoes.png",
    inStock: false,
    description:
      "Lightweight running shoes designed for comfort, flexibility and everyday fitness activities.",
    rating: 4.2,
    reviews: [
      {
        id: 1,
        user: "Vijay",
        rating: 4,
        comment: "Comfortable shoes for walking and running.",
      },
      {
        id: 2,
        user: "Meena",
        rating: 5,
        comment: "Nice design and good comfort.",
      },
    ],
  },

  {
    id: 5,
    name: "Bagpack",
    price: 1499,
    category: "Fashion",
    image: "/images/backpack.png",
    inStock: true,
    description:
      "A spacious and durable bagpack with multiple compartments. Ideal for college, travel and everyday use.",
    rating: 4.4,
    reviews: [
      {
        id: 1,
        user: "Suresh",
        rating: 5,
        comment: "Spacious and useful for college.",
      },
      {
        id: 2,
        user: "Divya",
        rating: 4,
        comment: "Good quality and attractive design.",
      },
    ],
  },
];
