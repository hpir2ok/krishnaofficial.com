import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Mail, Phone, User } from 'lucide-react';
import { useCart } from '../hooks/useCart';

const Checkout = () => {
  const navigate = useNavigate();
  const { items, subtotal } = useCart();
  const [formValues, setFormValues] = useState({
    name: '',
    address: '',
    phone: '',
    email: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate('/order-confirmation', { state: { customer: formValues } });
  };

  return (
    <section className="page">
      <header className="page__header">
        <div>
          <h1>Checkout</h1>
          <p className="page__subtitle">Tell us where to send your devotional order.</p>
        </div>
        <span className="badge">{items.length} items</span>
      </header>

      <div className="checkout">
        <form className="form" onSubmit={handleSubmit}>
          <label>
            <span>
              <User size={16} /> Name
            </span>
            <input
              name="name"
              type="text"
              value={formValues.name}
              onChange={handleChange}
              placeholder="Full name"
              required
            />
          </label>
          <label>
            <span>
              <MapPin size={16} /> Address
            </span>
            <input
              name="address"
              type="text"
              value={formValues.address}
              onChange={handleChange}
              placeholder="Street, city, state"
              required
            />
          </label>
          <label>
            <span>
              <Phone size={16} /> Phone
            </span>
            <input
              name="phone"
              type="tel"
              value={formValues.phone}
              onChange={handleChange}
              placeholder="(555) 555-5555"
              required
            />
          </label>
          <label>
            <span>
              <Mail size={16} /> Email
            </span>
            <input
              name="email"
              type="email"
              value={formValues.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>
          <button className="btn btn--primary" type="submit">
            Review order
          </button>
        </form>

        <aside className="summary">
          <h2>Order Summary</h2>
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
        </aside>
      </div>
    </section>
  );
};

export default Checkout;
