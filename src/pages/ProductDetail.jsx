import { Link, useParams } from 'react-router-dom';
import { Heart, ShoppingCart, Sparkles } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../hooks/useCart';

const getRecommendations = (currentId) => {
  const candidates = products.filter((product) => product.id !== currentId);
  const shuffled = [...candidates].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 12);
};

const ProductDetail = () => {
  const { productId } = useParams();
  const { addItem } = useCart();
  const product = products.find((item) => item.id === productId) || products[0];
  const recommendations = getRecommendations(product.id);

  return (
    <section className="page">
      <div className="breadcrumb">
        <Link to="/">Shop</Link> / <span>{product.name}</span>
      </div>

      <div className="detail">
        <img className="detail__image" src={product.image} alt={product.name} />
        <div className="detail__content">
          <span className="badge badge--soft">
            <Heart size={16} /> Curated pick
          </span>
          <h1>{product.name}</h1>
          <p className="detail__price">${product.price}</p>
          <p>{product.description}</p>
          <div className="detail__actions">
            <button
              className="btn btn--primary"
              type="button"
              onClick={() => addItem(product, 1)}
            >
              <ShoppingCart size={18} /> Add to cart
            </button>
            <Link className="btn btn--ghost" to="/cart">
              View cart
            </Link>
          </div>
        </div>
      </div>

      <section className="recommendations">
        <div className="recommendations__header">
          <h2>You Might Also Like</h2>
          <span className="badge">
            <Sparkles size={16} /> 12 curated picks
          </span>
        </div>
        <div className="grid grid--compact">
          {recommendations.map((item) => (
            <Link key={item.id} className="mini-card" to={`/products/${item.id}`}>
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>${item.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </section>
  );
};

export default ProductDetail;
