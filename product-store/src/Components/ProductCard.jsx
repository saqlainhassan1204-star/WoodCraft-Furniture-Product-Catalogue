import { Link } from "react-router";
function ProductCard({ product }) {
  return (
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

        <p className="price">
          ${product.price}
        </p>

        
         <Link to={`/product/${product.id}`} className="buy-btn">
  View Product
</Link>
        
      </div>
    </div>
  );
}


export default ProductCard;
