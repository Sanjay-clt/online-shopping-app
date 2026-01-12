import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./OrderPage.css";

function OrderPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const product = location.state?.product;
  const cartItems = location.state?.cartItems || [];

  const orderItems = product
    ? [{ ...product, quantity: 1 }]
    : cartItems.map((item) => ({ ...item, quantity: 1 }));

  const total = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    try {
      // 🔔 Notification created by backend
      await fetch(
        "https://2gnks4gfbl.execute-api.us-east-2.amazonaws.com/send-order-email",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            items: orderItems,
            total,
          }),
        }
      );

      alert("Order placed successfully 🎉");
      navigate("/notifications");
    } catch (err) {
      console.error("Order failed", err);
    }
  };

  return (
    <div className="order-container">
      <h2>Order Summary</h2>

      {orderItems.map((item, index) => (
        <div key={index}>
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>
        </div>
      ))}

      <h3>Grand Total: ₹{total}</h3>

      <button onClick={placeOrder}>Confirm Order</button>
    </div>
  );
}

export default OrderPage;
