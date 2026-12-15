import { createContext, useContext, useEffect, useState } from "react";
import products from "../data/Product";
const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  // page load par localStorage se purani list uthao
  const [wishlist, setWishlist] = useState(
    () => JSON.parse(localStorage.getItem("wishlist")) || []
  );

  // list change ho to save karo
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id) // hai to remove
        : [...prev, id]                      // nahi hai to add
    );
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);