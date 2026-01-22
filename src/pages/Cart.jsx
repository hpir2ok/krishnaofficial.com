import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { useCart } from '../hooks/useCart';

const Cart = () => {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <section className="page">
        <div className="empty">
          <ShoppingCart size={40} />
          <h1>Your cart is empty</h1>
          <p>Save your favorites and come back when you're ready to check out.</p>
          <Link className="btn btn--primary" to="/">
            Browse products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <header className="page__header">
        <div>
          <h1>Your Cart</h1>
          <p className="page__subtitle">Review your devotional essentials before checkout.</p>
        </div>
        <span className="badge">{items.length} items</span>
      </header>

      <div className="cart">
        <div className="cart__items">
          {items.map((item) => (
            <div key={item.id} className="cart__item">
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>${item.price}</p>
                <div className="quantity">
                  <button
                    className="icon-btn"
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Minus size={16} />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    className="icon-btn"
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              <div className="cart__actions">
                <p>${item.price * item.quantity}</p>
                <button
                  className="icon-btn icon-btn--danger"
                  type="button"
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="summary">
          <h2>Order Summary</h2>
          <div className="summary__row">
            <span>Subtotal</span>
            <span>${subtotal}</span>
          </div>
          <div className="summary__row">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="summary__total">
            <span>Total</span>
            <span>${subtotal}</span>
          </div>
          <Link className="btn btn--primary" to="/checkout">
            Proceed to checkout
          </Link>
        </aside>
      </div>
    </section>
  );
};

export default Cart;
