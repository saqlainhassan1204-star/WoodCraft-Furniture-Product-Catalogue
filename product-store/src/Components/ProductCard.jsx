import { Link } from "react-router";

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="product-card-link">
      <div className="product-card">
        <div className="product-image">
          <img
            src={product.image}
            alt={product.title}
            className="product-img"
          />
        </div>

        <div className="product-info">
          <h3>{product.title}</h3>

          <p className="price">${product.price}</p>

          <span className="buy-btn">View Product</span>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;