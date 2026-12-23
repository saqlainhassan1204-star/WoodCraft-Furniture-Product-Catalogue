import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { wishlist, toggleWishlist } = useWishlist();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="product-card">
      <button
        type="button"
        className="wishlist-btn"
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        onClick={() => toggleWishlist(product.id)}
      >
        {isWishlisted ? "❤️" : "🤍"}
      </button>

      <Link to={`/product/${product.id}`} className="card-link">
        <img
  src={product.image}
  alt={product.title}
  loading="lazy"
  decoding="async"
  width="200"
  height="200"
/>
        <div className="card-info">
          <h3>{product.title}</h3>
          <p>${product.price}</p>
        </div>
      </Link>
    </div>
  );
}

export default ProductCard;