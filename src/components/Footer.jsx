import { Link } from 'react-router-dom';
import { EmailIcon, LocationArrowIcon, PhoneCallIcon } from './Icons';
import './Footer.css';

const FOOTER_KEYWORDS = [
  'Antique Rug Cleaning',
  'Antique Rug Cleaning Near Me',
  'Area Carpet Cleaning',
  'Area Carpet Cleaning Near Me',
  'Area Rug Carpet Cleaning',
  'Area Rug Carpet Cleaning Near Me',
  'area rug cleaners',
  'area rug cleaners in my area',
  'area rug cleaning near me',
  'area rug cleaning service',
];

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

const SERVICE_LINKS = [
  { label: 'Rug Cleaning & Repair', to: '/rug-cleaning-repair' },
  { label: 'Carpet Cleaning', to: '/carpet-cleaning' },
  { label: 'Upholstery Cleaning', to: '/upholstery-cleaning' },
  { label: 'Commercial Carpet Cleaning', to: '/commercial-carpet-cleaning' },
];

export default function Footer({ showCopyright = false }) {
  return (
    <>
      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__grid">
            {/* Brand & Welcome Column */}
            <div className="site-footer__brand">
              <Link to="/" className="site-footer__logo-link" aria-label="AJ Green Team Home">
                <img
                  src="/uploads/2024/11/AJ-Logo-3-1.png"
                  alt="AJ Green Team"
                  className="site-footer__logo"
                  width="869"
                  height="606"
                  loading="lazy"
                />
              </Link>

              <h2 className="site-footer__heading">Welcome To AJ Green Team</h2>
              <p className="site-footer__text">
                Your experts in carpet and upholstery cleaning. We offer high-quality professional
                cleaning services tailored for both residential and commercial clients. With years
                of experience, we’ve developed unique methodologies, advanced technologies, and
                eco-friendly products to ensure unparalleled results.
              </p>

              <div className="site-footer__coverage-pill">
                <span className="site-footer__coverage-dot" aria-hidden="true" />
                <span>
                  <strong>Areas We Cover:</strong> 40 miles cover around Philadelphia
                </span>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="site-footer__col">
              <h3 className="site-footer__col-title">Quick Links</h3>
              <ul className="site-footer__links">
                {QUICK_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="site-footer__link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services & Contact Column */}
            <div className="site-footer__col">
              <h3 className="site-footer__col-title">Our Services</h3>
              <ul className="site-footer__links">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="site-footer__link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="site-footer__contact">
                <a href="tel:(267) 978-0263" className="site-footer__contact-item">
                  <PhoneCallIcon size={15} />
                  <span>(267) 978-0263</span>
                </a>
                <a href="mailto:Ajgreenteaminfo@gmail.com" className="site-footer__contact-item">
                  <EmailIcon size={15} />
                  <span>Ajgreenteaminfo@gmail.com</span>
                </a>
                <span className="site-footer__contact-item">
                  <LocationArrowIcon size={13} />
                  <span>10114 Verree Rd, Philadelphia 19116</span>
                </span>
              </div>
            </div>

            {/* Map Card Column */}
            <div className="site-footer__map-col">
              <div className="site-footer__map-card">
                <div className="site-footer__map-bar">
                  <span className="site-footer__map-title">Philadelphia Service Area</span>
                  <span className="site-footer__map-badge">40-Mile Radius</span>
                </div>
                <div className="site-footer__map">
                  <iframe
                    title="10114 Verree Rd, Philadelphia, PA 19116, USA"
                    src="https://maps.google.com/maps?q=10114%20Verree%20Rd%2C%20Philadelphia%2C%20PA%2019116%2C%20USA&t=m&z=10&output=embed&iwloc=near"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Specialty Service Keywords Bar */}
          <div className="site-footer__keywords-wrap">
            <span className="site-footer__keywords-label">Specialties:</span>
            <ul className="site-footer__keywords">
              {FOOTER_KEYWORDS.map((kw) => (
                <li key={kw} className="site-footer__keyword">
                  {kw}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>

      <div
        className={`site-copyright ${showCopyright ? 'site-copyright--with-sticky' : ''}`}
      >
        <div className="site-copyright__inner">
          <p>
            AJ Green Team © 2024 All Rights Reserved | Design &amp; development by the{' '}
            <a href="http://stellrit.com" target="_blank" rel="noopener noreferrer">
              StellR IT
            </a>
          </p>
          <p className="site-copyright__hours">
            Hours: 8:00 AM – 5:00 PM (Sun–Fri) • Emergency Service: 24/7
          </p>
        </div>
      </div>
    </>
  );
}
