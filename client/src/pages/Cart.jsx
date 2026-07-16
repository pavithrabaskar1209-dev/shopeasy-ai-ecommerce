// pages/Cart.jsx
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.items?.reduce((sum, item) => sum + item.product.price * item.quantity, 0) || 0;

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {(!cart.items || cart.items.length === 0) && <p>Cart is empty</p>}
      {cart.items?.map((item) => (
        <div key={item.product._id} className="cart-item">
          <img src={item.product.image} alt={item.product.name} />
          <div>
            <h4>{item.product.name}</h4>
            <p>₹{item.product.price}</p>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateQuantity(item.product._id, Number(e.target.value))}
            />
            <button onClick={() => removeFromCart(item.product._id)}>Remove</button>
          </div>
        </div>
      ))}
      {cart.items?.length > 0 && (
        <div className="cart-summary">
          <h3>Total: ₹{total}</h3>
          <button className="btn-primary" onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
        </div>
      )}
    </div>
  );
}
