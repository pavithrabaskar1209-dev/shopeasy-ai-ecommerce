// components/ProductCard.jsx -- Product grid la ovvoru card ithu
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`}>
        <img src={product.image} alt={product.name} />
        <h3>{product.name}</h3>
      </Link>
      <p className="category">{product.category}</p>
      <p className="price">₹{product.price}</p>
      <p className="rating">⭐ {product.rating}</p>
    </div>
  );
}
