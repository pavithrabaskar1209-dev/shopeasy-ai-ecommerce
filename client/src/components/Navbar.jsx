// components/Navbar.jsx -- Top navigation bar
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();
  const itemCount = cart?.items?.length || 0;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">ShopEasy</Link>
      <div className="nav-links">
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({itemCount})</Link>
        <Link to="/wishlist">Wishlist</Link>
        {user ? (
          <>
            <Link to="/orders">Orders</Link>
            <button onClick={handleLogout}>Logout ({user.name})</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
