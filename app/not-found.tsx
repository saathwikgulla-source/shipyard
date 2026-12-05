
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="section-tag">404 ERROR</p>

      <h1>Product Not Found</h1>

      <p>
        Sorry, the product you are looking for
        does not exist or may have been removed.
      </p>

      <Link href="/" className="back-button">
        Back to Home
      </Link>
    </main>
  );
}
