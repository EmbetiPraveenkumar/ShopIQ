import type { Product } from "../types/Product";

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
};

function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <p>{product.category}</p>

      <h3>₹{product.price.toLocaleString("en-IN")}</h3>

      <p>{product.inStock ? "In Stock" : "Out of Stock"}</p>

      <button disabled={!product.inStock} onClick={() => onAddToCart(product)}>
        {product.inStock ? "Add to Cart" : "Unavailable"}
      </button>
    </div>
  );
}

export default ProductCard;
