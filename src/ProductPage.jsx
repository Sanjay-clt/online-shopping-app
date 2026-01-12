import React from "react";
import { useNavigate } from "react-router-dom";
import "./ProductPage.css";
import { addToWishlist } from "./api/wishlistApi";
import { addToCartApi } from "./api/cartApi"; // ✅ use backend cart API

function ProductPage({ cart, setCart, wishlist, setWishlist }) {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const products = [
    { productId: "P1001", name: "iPhone 15", price: 79999 },
    { productId: "P1002", name: "Samsung Galaxy S23", price: 69999 },
    { productId: "P1003", name: "OnePlus 12", price: 49999 },
    { productId: "P1004", name: "Google Pixel 8", price: 39999 },
    { productId: "P1005", name: "Xiaomi 14", price: 29999 },
  ];

  /* ================= ADD TO CART ================= */
  const addToCart = async (product) => {
    try {
      // ✅ backend cart API (this already creates notification)
      await addToCartApi(product.productId, token);

      // optional frontend update
      setCart((prev) => [...prev, product]);
    } catch (err) {
      console.error("Add to cart failed", err);
    }
  };

  /* ================= ADD TO WISHLIST ================= */
  const addWishlist = async (product) => {
    const exists = wishlist.find(
      (item) => item.productId === product.productId
    );
    if (exists) return;

    try {
      await addToWishlist(product.productId, token);
      setWishlist((prev) => [...prev, product]);
    } catch (err) {
      console.error("Add to wishlist failed", err);
    }
  };

  /* ================= BUY NOW ================= */
  const buyNow = (product) => {
    navigate("/order", { state: { product } });
  };

  return (
    <div className="container">
      <div className="header">
        <h2>Online Shopping Website</h2>

        <div className="top-buttons">
          <button onClick={() => navigate("/cart")}>🛒 Cart</button>
          <button onClick={() => navigate("/wishlist")}>
            ❤️ Wishlist
          </button>
        </div>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <div className="card" key={product.productId}>
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>

            <div className="icons">
              <button onClick={() => addToCart(product)}>🛒</button>
              <button onClick={() => addWishlist(product)}>❤️</button>
            </div>

            <button
              className="buy-btn"
              onClick={() => buyNow(product)}
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductPage;
