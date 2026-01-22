import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../hooks/useCart';

const ProductCard = ({ product }) => {
  const { addItem } = useCart();

  return (
    <article className="card">
      <img src={product.image} alt={product.name} className="card__image" />
      <div className="card__body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="card__meta">
          <span>${product.price}</span>
          <div className="card__actions">
            <Link className="btn btn--ghost" to={`/products/${product.id}`}>
              View
            </Link>
            <button
              className="btn btn--primary"
              type="button"
              onClick={() => addItem(product, 1)}
            >
              <ShoppingCart size={16} /> Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
