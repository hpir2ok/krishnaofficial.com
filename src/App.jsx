import { NavLink, Route, Routes } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from './hooks/useCart';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import ProductDetail from './pages/ProductDetail';
import ProductList from './pages/ProductList';
import ThankYou from './pages/ThankYou';

const App = () => {
  const { items } = useCart();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="app">
      <header className="nav">
        <NavLink className="nav__logo" to="/">
          krishnaofficial.com
        </NavLink>
        <nav className="nav__links">
          <NavLink to="/">Shop</NavLink>
          <NavLink to="/cart" className="nav__cart">
            <ShoppingCart size={18} /> Cart ({itemCount})
          </NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/products/:productId" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/thank-you" element={<ThankYou />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
