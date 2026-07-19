import { Link } from "react-router-dom";
import { useState } from "react";

export default function ProductCard({ product }) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleWishlist = async () => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

    if (!userInfo || !userInfo.token) {
      alert("Please login first");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/wishlist/${product._id}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Wishlist failed");
        return;
      }

      setIsWishlisted(!isWishlisted);
      alert(data.message);
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div className="product-card">
      <button
        onClick={handleWishlist}
        style={{
          border: "none",
          background: "transparent",
          fontSize: "24px",
          cursor: "pointer",
          float: "right",
        }}
      >
        {isWishlisted ? "❤️" : "🤍"}
      </button>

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