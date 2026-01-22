import { useLocation, useNavigate } from 'react-router-dom';
import { BadgeCheck, CreditCard } from 'lucide-react';
import { useCart } from '../hooks/useCart';

const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const customer = location.state?.customer;

  const handlePlaceOrder = () => {
    clearCart();
    navigate('/thank-you');
  };

  return (
    <section className="page">
      <header className="page__header">
        <div>
          <h1>Order Confirmation</h1>
          <p className="page__subtitle">Please review your details before placing the order.</p>
        </div>
        <span className="badge">
          <BadgeCheck size={16} /> Almost there
        </span>
      </header>

      <div className="confirmation">
        <div className="confirmation__details">
          <h2>Shipping Details</h2>
          {customer ? (
            <div className="summary__row">
              <span>{customer.name}</span>
              <span>{customer.email}</span>
            </div>
          ) : (
            <p>Please return to checkout to enter your information.</p>
          )}
          {customer && (
            <div>
              <p>{customer.address}</p>
              <p>{customer.phone}</p>
            </div>
          )}
        </div>

        <aside className="summary">
          <h2>Order Total</h2>
          {items.map((item) => (
            <div key={item.id} className="summary__row">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>${item.price * item.quantity}</span>
            </div>
          ))}
          <div className="summary__total">
            <span>Total</span>
            <span>${subtotal}</span>
          </div>
          <button className="btn btn--primary" type="button" onClick={handlePlaceOrder}>
            <CreditCard size={16} /> Place order
          </button>
        </aside>
      </div>
    </section>
  );
};

export default OrderConfirmation;
