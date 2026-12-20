import { Link } from "react-router";
import products from "../data/Product.js";
import { useWishlist } from "../context/WishlistContext";

function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();

  // The wishlist stores only ids, so we find the full products here
  const wishlistProducts = products.filter((product) =>
    wishlist.includes(product.id)
  );

  return (
    <div className="container">
      <Link to="/" className="back-link">
        ← Back to products
      </Link>

      <h1>My Wishlist ({wishlistProducts.length})</h1>

      {wishlistProducts.length === 0 ? (
        <div className="empty-wishlist">
          <p>Your wishlist is empty. Tap the heart on a product to save it here.</p>
        </div>
      ) : (
        <ul className="wishlist-list">
          {wishlistProducts.map((product) => (
            <li className="wishlist-row" key={product.id}>
              <img
                src={product.image}
                alt={product.title}
                className="wishlist-img"
              />

              <div className="wishlist-info">
                <h3>
                  <Link to={`/product/${product.id}`}>{product.title}</Link>
                </h3>
                <p className="price">${product.price}</p>
              </div>

              <button
                type="button"
                className="remove-btn"
                onClick={() => removeFromWishlist(product.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Wishlist;