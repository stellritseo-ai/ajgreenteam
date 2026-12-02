import { PhoneCallIcon } from './Icons';
import './StickyMobileBar.css';

export default function StickyMobileBar() {
  return (
    <div className="sticky-mobile-bar" role="region" aria-label="Quick call bar">
      <div className="sticky-mobile-bar__col sticky-mobile-bar__col--left">
        <a href="tel:(267) 978-0263" className="sticky-mobile-bar__link sticky-mobile-bar__badge">
          <span className="sticky-mobile-bar__status-row">
            <span className="sticky-mobile-bar__dot" aria-hidden="true" />
            <span>Open 24/7</span>
          </span>
          <span className="sticky-mobile-bar__sub">Same Day Service</span>
        </a>
      </div>
      <div className="sticky-mobile-bar__col sticky-mobile-bar__col--right">
        <a href="tel:(267) 978-0263" className="sticky-mobile-bar__link sticky-mobile-bar__call">
          <PhoneCallIcon size={16} className="sticky-mobile-bar__icon" />
          <span>Call (267) 978-0263</span>
        </a>
      </div>
    </div>
  );
}
