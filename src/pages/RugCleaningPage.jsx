import { Link } from 'react-router-dom';
import Header from '../components/Header';
import PageBanner from '../components/PageBanner';
import Footer from '../components/Footer';
import {
  CheckIcon,
  EmailIcon,
  LocationArrowIcon,
  PhoneCallIcon,
} from '../components/Icons';

const WHY_RUG = [
  {
    title: 'Decade of Expertise',
    desc: '10 years perfecting the art and science of rug care.',
  },
  {
    title: '24/7 Emergency Service',
    desc: 'Spills, floods, or unexpected accidents? We’re here to help, day or night.',
  },
  {
    title: 'Free Estimates 24/7',
    desc: 'Always know what to expect with our no-obligation, transparent pricing.',
  },
  {
    title: 'Local & Reliable',
    desc: 'Based right here in Philadelphia, serving our community with pride.',
  },
  {
    title: 'Comprehensive Care',
    desc: 'From delicate hand-woven Orientals to sturdy modern synthetics, we handle all fiber types and construction methods.',
  },
];

const RUG_SERVICES = [
  {
    num: '01',
    title: 'Professional Rug Cleaning',
    intro:
      'We don’t just clean the surface. Our multi-step process revives your rug’s fibers and colors.',
    points: [
      {
        label: 'Deep Soil & Stain Removal:',
        text: 'Targeted solutions for pet accidents, wine, mud, and set-in stains.',
      },
      {
        label: 'Fringe & Edge Cleaning:',
        text: 'Special attention to delicate fringes and borders.',
      },
      {
        label: 'Deodorization & Sanitization:',
        text: 'Eliminates odors, allergens, and bacteria for a healthier home.',
      },
      {
        label: 'Hand-Washing for Delicate Rugs:',
        text: 'The gentlest, most effective method for wool, silk, and antique rugs.',
      },
    ],
  },
  {
    num: '02',
    title: 'Expert Rug Repair & Restoration',
    intro:
      'Accidents happen. Wear and tear is inevitable. Our skilled artisans can bring your damaged rug back to life.',
    points: [
      {
        label: 'Moth & Pet Damage Repair:',
        text: 'Reweaving and patching to seamlessly repair holes and tears.',
      },
      {
        label: 'Edge Binding & Overcasting:',
        text: 'Prevents unraveling and secures edges for added longevity.',
      },
      {
        label: 'Re-fringing & Corner Reconstruction:',
        text: 'Restores the finished look of your rug.',
      },
      {
        label: 'Color Correction & Bleach Spot Repair:',
        text: 'Advanced techniques to minimize discoloration and damage.',
      },
    ],
  },
];

export default function RugCleaningPage() {
  return (
    <div className="inner-page">
      <Header />
      <main>
        <PageBanner title="Rug Cleaning & Repair" />

        {/* Intro Band */}
        <section className="ip-section">
          <div className="ip-container">
            <div className="ip-intro-grid">
              <div className="ip-intro-copy">
                <span className="ip-eyebrow">Rug Care &amp; Restoration Specialists</span>
                <h2 className="ip-heading">
                  Expert <span className="ip-heading-accent">Rug Cleaning &amp; Repair</span> in
                  Philadelphia
                </h2>
                <span className="ip-accent-bar" aria-hidden="true" />

                <div className="ip-intro-callout">
                  <PhoneCallIcon size={16} />
                  <span>
                    For Immediate Assistance or a Free Estimate, Call{' '}
                    <a href="tel:(267) 978-0263">(267) 978-0263</a> — 24/7
                  </span>
                </div>

                <div className="ip-intro-body">
                  <p>
                    For over a decade, AJ Green Team has been the trusted name in Philadelphia and
                    the surrounding areas for professional, meticulous rug cleaning and
                    restoration. We understand that your rugs are more than just floor
                    coverings—they are investments, heirlooms, and centerpieces of your home’s
                    comfort. Using our 10 years of expertise, we treat each rug with the care it
                    deserves, restoring its beauty and extending its life.
                  </p>
                </div>

                <div className="ip-intro-actions">
                  <Link to="/contact" className="ip-btn-primary">
                    <span>Book An Appointment</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <a href="tel:(267) 978-0263" className="ip-phone-inline">
                    <span className="ip-phone-inline__icon" aria-hidden="true">
                      <PhoneCallIcon size={16} />
                    </span>
                    <span className="ip-phone-inline__meta">
                      <small>24/7 Free Estimates</small>
                      <strong>(267) 978-0263</strong>
                    </span>
                  </a>
                </div>
              </div>

              <div className="ip-media-wrap">
                <div className="ip-media-backdrop" aria-hidden="true" />
                <div className="ip-media-dots" aria-hidden="true" />
                <div className="ip-media-frame">
                  <img
                    src="/uploads/2025/12/img-rug-wash.jpg"
                    alt="Rug Cleaning and Repair"
                    loading="lazy"
                  />
                </div>
                <div className="ip-media-badge">
                  <span className="ip-media-badge__num">10+</span>
                  <span className="ip-media-badge__text">
                    <strong>Years Rug Expertise</strong>
                    <span>Oriental, Wool &amp; Silk Safe</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Grid */}
        <section className="ip-section ip-section--sage">
          <div className="ip-container">
            <div className="ip-header-center">
              <span className="ip-eyebrow">Why Choose Us</span>
              <h2 className="ip-heading">
                Why Choose AJ Green Team for Your{' '}
                <span className="ip-heading-accent">Rug Cleaning &amp; Repair?</span>
              </h2>
              <span className="ip-accent-bar" aria-hidden="true" />
            </div>

            <div className="ip-why-grid">
              {WHY_RUG.map((item) => (
                <article key={item.title} className="ip-why-card">
                  <span className="ip-why-card__icon" aria-hidden="true">
                    <CheckIcon size={18} />
                  </span>
                  <div className="ip-why-card__body">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Specialized Services Breakdown */}
        <section className="ip-section">
          <div className="ip-container">
            <div className="ip-header-center">
              <span className="ip-eyebrow">Detailed Care Process</span>
              <h2 className="ip-heading">
                Our Specialized{' '}
                <span className="ip-heading-accent">Rug Cleaning &amp; Repair Services</span>
              </h2>
              <span className="ip-accent-bar" aria-hidden="true" />
            </div>

            <div className="ip-breakdown-grid">
              {RUG_SERVICES.map((svc) => (
                <article key={svc.num} className="ip-breakdown-card">
                  <div className="ip-breakdown-card__head">
                    <span className="ip-breakdown-card__num">{svc.num}</span>
                    <h3 className="ip-breakdown-card__title">{svc.title}</h3>
                  </div>
                  <p className="ip-breakdown-card__intro">{svc.intro}</p>
                  <ul className="ip-check-list">
                    {svc.points.map((pt) => (
                      <li key={pt.label}>
                        <span className="ip-check-list__icon" aria-hidden="true">
                          <CheckIcon size={12} />
                        </span>
                        <span>
                          <strong>{pt.label}</strong> {pt.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="ip-section ip-section--tint" style={{ paddingTop: '20px' }}>
          <div className="ip-container">
            <div className="ip-cta-card">
              <div className="ip-cta-card__grid">
                <div>
                  <span className="ip-cta-card__eyebrow">Free Estimates 24/7</span>
                  <h2 className="ip-cta-card__title">
                    Schedule Your Free Rug Cleaning Estimate Today!
                  </h2>
                  <p className="ip-cta-card__text">
                    Don’t wait for stains to set or damage to worsen. Let the experts at AJ Green
                    Team restore your rugs to their original beauty.
                  </p>
                  <p className="ip-cta-card__quote">
                    Trusted for 10 Years. Excellence in Every Fiber.
                  </p>
                  <div className="ip-cta-card__actions">
                    <a href="tel:(267) 978-0263" className="ip-cta-btn ip-cta-btn--primary">
                      <PhoneCallIcon size={17} />
                      <span>Call (267) 978-0263</span>
                    </a>
                    <Link to="/contact" className="ip-cta-btn ip-cta-btn--ghost">
                      <span>Book An Appointment</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>

                <div className="ip-cta-details">
                  <h3 className="ip-cta-details__title">AJ Green Team</h3>
                  <div className="ip-cta-details__row">
                    <LocationArrowIcon size={15} />
                    <span>
                      <strong>Serving:</strong> 10114 Verree Rd, Philadelphia 19116 &amp;
                      Surrounding Areas
                    </span>
                  </div>
                  <div className="ip-cta-details__row">
                    <PhoneCallIcon size={16} />
                    <span>
                      <a href="tel:(267) 978-0263">(267) 978-0263</a> (Call or Text)
                    </span>
                  </div>
                  <div className="ip-cta-details__row">
                    <EmailIcon size={16} />
                    <a href="mailto:Ajgreenteaminfo@gmail.com">Ajgreenteaminfo@gmail.com</a>
                  </div>
                  <div className="ip-cta-details__row">
                    <CheckIcon size={16} />
                    <span>
                      <strong>Hours:</strong> 8:00 AM - 5:00 PM, Sun-Fri |{' '}
                      <strong>Emergency Service:</strong> 24/7
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
