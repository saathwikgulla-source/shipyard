
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  products,
  getProduct,
} from "../../data/products";

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { id } = await params;

  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="container detail-container">
      <Link href="/" className="back-link">
        ← Back to Products
      </Link>

      <section className="detail-card">
        <div className="detail-image">
          <span>{product.image}</span>
        </div>

        <div className="detail-info">
          <p className="section-tag">
            {product.category}
          </p>

          <h1>{product.name}</h1>

          <p className="detail-rating">
            ★ {product.rating} / 5
          </p>

          <h2 className="detail-price">
            ₹{product.price.toLocaleString("en-IN")}
          </h2>

          <p className="detail-description">
            {product.description}
          </p>

          <p className="stock">
            {product.stock > 0
              ? `${product.stock} items available`
              : "Out of stock"}
          </p>

          <Link href="/" className="back-button">
            Explore More Products
          </Link>
        </div>
      </section>
    </main>
  );
}
