const BASE_URL =
  "https://gfs1lyg99k.execute-api.us-east-2.amazonaws.com/wishlist";

/* ================= GET WISHLIST ================= */
export const getWishlist = async (token) => {
  const res = await fetch(BASE_URL, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch wishlist");
  }

  return res.json();
};

/* ================= ADD TO WISHLIST ================= */
export const addToWishlist = async (productId, token) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ productId }),
  });

  if (!res.ok) {
    throw new Error("Failed to add to wishlist");
  }

  return res.json();
};

/* ================= REMOVE FROM WISHLIST ================= */
export const removeFromWishlist = async (productId, token) => {
  const res = await fetch(BASE_URL, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ productId }), // ✅ BACKEND EXPECTS THIS
  });

  if (!res.ok) {
    throw new Error("Failed to remove from wishlist");
  }

  return res.json();
};
