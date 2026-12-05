
import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="product-card"
    >
      <div className="product-image">
        <span>{product.image}</span>
      </div>

      <div className="product-info">
        <p className="product-category">
          {product.category}
        </p>

        <h2>{product.name}</h2>

        <div className="product-bottom">
          <p className="product-price">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          <span>★ {product.rating}</span>
        </div>

        <p className="view-details">
          View Details →
        </p>
      </div>
    </Link>
  );
}
