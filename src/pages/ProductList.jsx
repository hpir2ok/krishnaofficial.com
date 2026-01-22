import { Sparkles } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const ProductList = () => {
  return (
    <section className="page">
      <header className="page__header">
        <div>
          <p className="eyebrow">Krishnaofficial Shop</p>
          <h1>Devotional Essentials</h1>
          <p className="page__subtitle">
            Thoughtfully curated items to elevate your daily rituals and temple spaces.
          </p>
        </div>
        <span className="badge">
          <Sparkles size={16} /> New arrivals
        </span>
      </header>

      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
