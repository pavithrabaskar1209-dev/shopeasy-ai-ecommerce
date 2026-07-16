// pages/ProductDetail.jsx -- Single product page + AI recommendations
import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);

      // Python AI service call panni "similar products" fetch pannuvom
      try {
        const rec = await api.get(`/ai/recommend/${id}`);
        setRecommendations(rec.data.recommendations || []);
      } catch (e) {
        setRecommendations([]);
      }
    };
    load();
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="product-detail">
      <img src={product.image} alt={product.name} />
      <div className="detail-info">
        <h2>{product.name}</h2>
        <p className="category">{product.category}</p>
        <p>{product.description}</p>
        <p className="price">₹{product.price}</p>
        <p>⭐ {product.rating} | Stock: {product.stock}</p>
        <button className="btn-primary" onClick={() => addToCart(product._id, 1)}>Add to Cart</button>
      </div>

      {recommendations.length > 0 && (
        <div className="recommendations">
          <h3>You may also like (AI Recommended)</h3>
          <div className="product-grid">
            {recommendations.map((r) => (
              <ProductCard key={r._id} product={r} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
