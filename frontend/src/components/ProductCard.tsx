import type { Product } from "../types/Product";

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
};

function ProductCard({
  product,
  onAddToCart,
  onViewDetails,
}: ProductCardProps) {
  return (
    <div className="group overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="mb-4 overflow-hidden rounded-lg bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <h3 className="mb-2 text-lg font-bold text-gray-900">{product.name}</h3>

      <p className="mb-2 text-sm text-gray-500">{product.category}</p>

      <p className="mb-3 text-sm font-semibold text-yellow-600">
        ⭐ {product.rating} / 5
      </p>

      <h3 className="mb-3 text-xl font-bold text-blue-600">
        ₹{product.price.toLocaleString("en-IN")}
      </h3>

      <p
        className={`mb-4 text-sm font-semibold ${product.inStock ? "text-green-600" : "text-red-600"}`}
      >
        {product.inStock ? "In Stock" : "Out of Stock"}
      </p>

      <div className="flex flex-col gap-2">
        <button
          onClick={() => onViewDetails(product)}
          className="w-full rounded-lg border border-blue-600 px-4 py-2 font-semibold text-blue-600 transition hover:bg-blue-50"
        >
          View Details
        </button>

        <button
          disabled={!product.inStock}
          onClick={() => onAddToCart(product)}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {product.inStock ? "Add to Cart" : "Unavailable"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
