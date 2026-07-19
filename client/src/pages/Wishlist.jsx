import { useState, useEffect, useContext } from "react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const loadWishlist = async () => {
      try {
        const { data } = await api.get("/wishlist");
        setWishlist(data);
      } catch (error) {
        console.error(error);
      }
    };

    loadWishlist();
  }, []);

  const remove = async (productId) => {
    try {
      const { data } = await api.post(`/wishlist/${productId}`);
      setWishlist(data.wishlist);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="wishlist-page">
      <h2>Your Wishlist</h2>

      {wishlist.length === 0 && <p>No items in wishlist</p>}

      <div className="product-grid">
        {wishlist.map((p) => (
          <div key={p._id} className="product-wrapper">
            <ProductCard product={p} />

            <button
              className="btn-add"
              onClick={() => addToCart(p._id, 1)}
            >
              Add to Cart
            </button>

            <button
              className="btn-remove"
              onClick={() => remove(p._id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}