// pages/Orders.jsx -- Order history + tracking
import { useState, useEffect } from "react";
import api from "../api/axios";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/orders/my");
      setOrders(data);
    };
    load();
  }, []);

  return (
    <div className="orders-page">
      <h2>My Orders</h2>
      {orders.length === 0 && <p>No orders yet</p>}
      {orders.map((order) => (
        <div key={order._id} className="order-card">
          <p><strong>Order ID:</strong> {order._id}</p>
          <p><strong>Status:</strong> <span className={`status ${order.status.replace(/\s/g, "")}`}>{order.status}</span></p>
          <p><strong>Total:</strong> ₹{order.totalAmount}</p>
          <p><strong>Shipping to:</strong> {order.shippingAddress}</p>
          <ul>
            {order.items.map((item, idx) => (
              <li key={idx}>{item.product?.name} x {item.quantity} - ₹{item.price}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
