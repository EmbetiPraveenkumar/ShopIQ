import type { Product } from "../types/Product";

type ProductDetailsProps = {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
};

function ProductDetails({
  product,
  onClose,
  onAddToCart,
}: ProductDetailsProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Product Details</h2>

          <button
            onClick={onClose}
            className="rounded-lg px-3 py-1 text-2xl text-gray-500 hover:bg-gray-100 hover:text-red-600"
          >
            ×
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <img
              src={product.image}
              alt={product.name}
              className="h-64 w-full rounded-xl bg-gray-100 object-contain"
            />
          </div>

          <div>
            <p className="mb-2 text-sm text-gray-500">{product.category}</p>

            <h3 className="mb-3 text-2xl font-bold text-gray-900">
              {product.name}
            </h3>

            <p className="mb-3 text-xl font-bold text-blue-600">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <p className="mb-4 font-semibold text-yellow-600">
              ⭐ {product.rating} / 5
            </p>

            <p
              className={`mb-4 font-semibold ${product.inStock ? "text-green-600" : "text-red-600"}`}
            >
              {product.inStock ? "In Stock" : "Out of Stock"}
            </p>

            <h4 className="mb-2 font-bold text-gray-900">
              Product Description
            </h4>

            <p className="mb-5 leading-7 text-gray-600">
              {product.description}
            </p>

            <button
              disabled={!product.inStock}
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {product.inStock ? "Add to Cart" : "Unavailable"}
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-5">
          <h3 className="mb-4 text-xl font-bold text-gray-900">
            Customer Reviews
          </h3>

          {product.reviews.length > 0 ? (
            <div className="space-y-4">
              {product.reviews.map((review) => (
                <div key={review.id} className="rounded-lg bg-gray-50 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h4 className="font-bold text-gray-800">{review.user}</h4>

                    <span className="text-yellow-600">
                      {"⭐".repeat(review.rating)}
                    </span>
                  </div>

                  <p className="text-gray-600">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No reviews available yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;