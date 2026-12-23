import { useParams, Link } from "react-router";
import products from "../data/Product.js";

function ProductDetail() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="container">
        <Link to="/" className="back-link">
          ← Back to products
        </Link>
        <h1>Product not found</h1>
        <p>We could not find a product with id {id}.</p>
      </div>
    );
  }

  return (
    <div className="container">
      <Link to="/" className="back-link">
        ← Back to products
      </Link>

      <div className="details">
        <div className="details-image">
          <img src={product.image} alt={product.title}
          loading="lazy" />
        </div>

        <div className="details-info">
          <span className="details-category">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="details-price">${product.price}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;