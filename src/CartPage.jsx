import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CartPage.css";
import { getCart, removeFromCart } from "./api/cartApi";

function CartPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const fetchCart = async () => {
      const data = await getCart(token);
      setCartItems(data.items || []);
    };
    fetchCart();
  }, [token]);

  const removeItem = async (productId) => {
    try {
      await removeFromCart(productId, token);

      // ✅ frontend sync
      setCartItems((prev) =>
        prev.filter((item) => item.productId !== productId)
      );
    } catch (err) {
      console.error(err);
    }
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.subtotal,
    0
  );

  return (
    <div className="cart-container">
      <h2>My Cart</h2>

      {cartItems.map((item) => (
        <div className="cart-card" key={item.productId}>
          <h4>{item.productName}</h4>
          <p>₹{item.price}</p>
          <p>Quantity: {item.quantity}</p>
          <p>Subtotal: ₹{item.subtotal}</p>

          <button onClick={() => removeItem(item.productId)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Grand Total: ₹{total}</h3>

      <button
        className="order-btn"
        onClick={() => navigate("/order", { state: { cartItems } })}
      >
        Place Order
      </button>
    </div>
  );
}

export default CartPage;
