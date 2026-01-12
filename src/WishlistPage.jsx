import React, { useEffect } from "react";
import "./WishlistPage.css";
import { getWishlist, removeFromWishlist } from "./api/wishlistApi";

function WishlistPage({ wishlist, setWishlist }) {
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const data = await getWishlist(token);
        setWishlist(data.items || []);
      } catch (err) {
        console.error("Fetch wishlist failed:", err);
      }
    };

    fetchWishlist();
  }, [token, setWishlist]);

  const removeItem = async (productId) => {
    try {
      await removeFromWishlist(productId, token);

      // ✅ remove immediately from UI
      setWishlist((prev) =>
        prev.filter((item) => item.productId !== productId)
      );
    } catch (err) {
      console.error("Remove wishlist failed:", err);
    }
  };

  return (
    <div className="wishlist-container">
      <h2>My Wishlist</h2>

      {wishlist.length === 0 && <p>No items in wishlist</p>}

      {wishlist.map((item) => (
        <div className="wishlist-card" key={item.wishlistId}>
          <div>
            <h4>{item.productName}</h4>
            <p>₹{item.price}</p>
          </div>

          {/* ✅ PASS productId */}
          <button onClick={() => removeItem(item.productId)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default WishlistPage;
