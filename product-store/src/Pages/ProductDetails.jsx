import { useParams, useNavigate, Link } from "react-router";
import products from "../data/Product.js";

function ProductDetails() {
  // 1. Read the :id from the address bar. It is always TEXT, like "2".
  const { id } = useParams();
  const navigate = useNavigate();

  // 2. Our product ids are NUMBERS, so convert the text with Number(id).
  const product = products.find((item) => item.id === Number(id));

  // 3. If nothing matches (for example /product/999), show a friendly message.
  if (!product) {
    return (
      <div className="container">
        <h1>Product not found</h1>
        <p>We could not find a product with id {id}.</p>
        <Link to="/" className="back-link">
          Back to all products
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <button type="button" className="back-link" onClick={() => navigate(-1)}>
        Back
      </button>

      <div className="details">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <span className="details-category">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="details-price">${product.price}</p>
          <Link to="/" className="buy-btn details-btn">
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;