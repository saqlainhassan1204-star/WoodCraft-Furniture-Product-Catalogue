import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext"; // 1. upar import
import "./ProductCard.css";
<Link to="/wishlist">❤️ Wishlist</Link>
function ProductCard({ product }) {
  // 2. return se pehle
  const { wishlist, toggleWishlist } = useWishlist();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="product-card">
      {/* 3. button: card ke andar, Link se bahar */}
      <button
        type="button"
        className="wishlist-btn"
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        onClick={() => toggleWishlist(product.id)}
      >
        {isWishlisted ? "❤️" : "🤍"}
      </button>

      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} />
        <h3>{product.title}</h3>
        <p>${product.price}</p>
      </Link>
    </div>
  );
}

export default ProductCard;