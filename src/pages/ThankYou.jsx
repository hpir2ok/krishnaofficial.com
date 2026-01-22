import { Link } from 'react-router-dom';
import { PackageCheck, Sparkles } from 'lucide-react';

const ThankYou = () => {
  return (
    <section className="page">
      <div className="empty">
        <PackageCheck size={48} />
        <h1>Thank you for your order!</h1>
        <p>
          Your devotional essentials are being prepared with care. A confirmation email will
          arrive shortly with tracking information.
        </p>
        <div className="thank-you__actions">
          <Link className="btn btn--primary" to="/">
            Continue shopping
          </Link>
          <span className="badge">
            <Sparkles size={16} /> Hari Bol!
          </span>
        </div>
      </div>
    </section>
  );
};

export default ThankYou;
