// pages/Checkout.jsx
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const { fetchCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    try {
      await api.post("/orders", { shippingAddress: address });
      await fetchCart();
      navigate("/orders");
    } catch (err) {
      setError(err.response?.data?.message || "Order failed");
    }
  };

  return (
    <div className="form-container">
      <h2>Checkout</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handlePlaceOrder}>
        <textarea
          placeholder="Enter your full shipping address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />
        <button type="submit">Place Order</button>
      </form>
      <p className="note">Note: Payment gateway (Razorpay/Stripe) integration is optional and can be added later.</p>
    </div>
  );
}
