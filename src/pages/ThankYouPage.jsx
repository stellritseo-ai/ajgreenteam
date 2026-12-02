import { Link } from 'react-router-dom';
import { CheckCircleIcon } from '../components/Icons';
import './ThankYouPage.css';

export default function ThankYouPage() {
  return (
    <main className="thankyou-page">
      <Link to="/" className="thankyou-page__logo-link" aria-label="Return to AJ Green Team Home">
        <img
          src="/uploads/2024/11/AJ-Logo-3-1.png"
          alt="AJ Green Team"
          className="thankyou-page__logo"
        />
      </Link>

      <div className="thankyou-page__icon">
        <CheckCircleIcon size={67} />
      </div>

      <h1 className="thankyou-page__title">Thanks for your message!</h1>
      <p className="thankyou-page__subtitle">
        We received your request and will get in touch with you shortly.
      </p>

      <Link to="/" className="thankyou-page__home-btn">
        Back to Home
      </Link>
    </main>
  );
}
