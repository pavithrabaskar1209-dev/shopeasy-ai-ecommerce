// pages/Products.jsx -- Product listing + search + filter + sort + AI search
import { useState, useEffect, useContext } from "react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [useAISearch, setUseAISearch] = useState(false);
  const { addToCart } = useContext(CartContext);

  const fetchProducts = async () => {
    if (useAISearch && keyword) {
      // Python AI service (smart NLP-based search) call pannuvom
      const { data } = await api.get("/ai/search", { params: { q: keyword } });
      setProducts(data.results);
    } else {
      const { data } = await api.get("/products", {
        params: { keyword, category, sort },
      });
      setProducts(data);
    }
  };

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, sort]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  return (
    <div className="products-page">
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search products... (try 'cheap red shoes')"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <label className="ai-toggle">
          <input type="checkbox" checked={useAISearch} onChange={(e) => setUseAISearch(e.target.checked)} />
          AI Smart Search
        </label>
        <button type="submit">Search</button>
      </form>

      <div className="filters">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Footwear">Footwear</option>
          <option value="Clothing">Clothing</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort By</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      <div className="product-grid">
        {products.map((p) => (
          <div key={p._id} className="product-wrapper">
            <ProductCard product={p} />
            <button className="btn-add" onClick={() => addToCart(p._id, 1)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
