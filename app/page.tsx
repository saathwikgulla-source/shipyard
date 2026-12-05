
import { products } from "./data/products";
import ProductCard from "./components/ProductCard";

export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <p className="hero-tag">WELCOME TO SHIPYARD</p>

        <h1>
          Find Your Next
          <br />
          Favourite Product.
        </h1>

        <p className="hero-description">
          Explore our collection of carefully selected
          products for your everyday life.
        </p>
      </section>

      <section className="catalog">
        <div className="section-heading">
          <div>
            <p className="section-tag">OUR COLLECTION</p>
            <h2>Popular Products</h2>
          </div>

          <p>{products.length} Products</p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
