// pages/Home.jsx -- Landing page
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-hero">
      <h1>Welcome to ShopEasy 🛒</h1>
      <p>Amazon-style shopping platform built with MERN + AI</p>
      <Link to="/products" className="btn-primary">Shop Now</Link>
    </div>
  );
}
