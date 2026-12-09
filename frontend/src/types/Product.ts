export type Review = {
  id: number;
  user: string;
  rating: number;
  comment: string;
};

export type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  inStock: boolean;
  description: string;
  rating: number;
  reviews: Review[];
};
