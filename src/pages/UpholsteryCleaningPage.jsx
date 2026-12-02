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

const WHY_UPHOLSTERY = [
  {
    title: 'Fabric Specialists',
    desc: 'We understand the nuances of delicate silks, sturdy microfibers, performance fabrics, and everything in between.',
  },
  {
    title: '10 Years of Trusted Service',
    desc: 'A decade of perfecting techniques for the homes and businesses of Philadelphia.',
  },
  {
    title: 'Emergency Spot & Spill Response',
    desc: 'Available 24/7 for urgent cleaning needs to prevent permanent staining.',
  },
  {
    title: 'Free Estimates Around the Clock',
    desc: 'Know the cost upfront. We provide free quotes 24 hours a day, 7 days a week.',
  },
  {
    title: 'Health-Conscious Cleaning',
    desc: 'Our methods significantly reduce allergens, dust mites, and bacteria embedded in upholstery fibers.',
  },
  {
    title: 'Satisfaction Focused',
    desc: 'We treat your furniture with the same care we would our own.',
  },
];

const UPHOLSTERY_SERVICES = [
  {
    num: '01',
    title: 'Sofa & Chair Cleaning',
    intro: 'The centerpiece of your living space deserves expert care.',
    points: [
      {
        label: 'Full-Section Deep Cleaning:',
        text: 'Armrests, cushions, backs, and skirts.',
      },
      {
        label: 'Spot & Stain Removal:',
        text: 'Targeted treatment for food, drink, ink, and pet accidents.',
      },
      {
        label: 'Deodorization:',
        text: 'Neutralizes odors from pets, smoke, and spills.',
      },
    ],
  },
  {
    num: '02',
    title: 'Specialty Fabric Cleaning',
    intro: 'Precision methods tailored to delicate and luxury materials.',
    points: [
      {
        label: 'Delicate Fabrics:',
        text: 'Gentle, low-moisture cleaning for silks, velvets, and antique upholstery.',
      },
      {
        label: 'Performance & Synthetic Fabrics:',
        text: 'Deep cleaning for microfibers, polyester, and olefin.',
      },
      {
        label: 'Leather & Vinyl Cleaning:',
        text: 'Specialized conditioning and cleaning to prevent drying and cracking.',
      },
    ],
  },
  {
    num: '03',
    title: 'Other Upholstered Items',
    intro: 'Complete fabric restoration across every room in your home.',
    points: [
      { label: 'Dining Room Chairs', text: '' },
      { label: 'Ottomans & Recliners', text: '' },
      { label: 'Fabric Headboards', text: '' },
      { label: 'Throw Pillows & Cushions', text: '' },
    ],
  },
];

export default function UpholsteryCleaningPage() {
  return (
    <div className="inner-page">
      <Header />
      <main>
        <PageBanner title="Upholstery Cleaning" />

        {/* Intro Band */}
        <section className="ip-section">
          <div className="ip-container">
            <div className="ip-intro-grid">
              <div className="ip-intro-copy">
                <span className="ip-eyebrow">Delicate &amp; Performance Fabric Care</span>
                <h2 className="ip-heading">
                  Restore Beauty &amp; Comfort to Your{' '}
                  <span className="ip-heading-accent">Favorite Furniture</span>
                </h2>
                <span className="ip-accent-bar" aria-hidden="true" />

                <div className="ip-intro-callout">
                  <PhoneCallIcon size={16} />
                  <span>
                    Call <a href="tel:(240) 794-8265">(240) 794-8265</a> Anytime for a Free Quote
                    — 24/7 Emergency Cleaning
                  </span>
                </div>

                <div className="ip-intro-body">
                  <p>
                    Your sofas, chairs, and cushions endure daily life—from family movie nights to
                    pet naps and accidental spills. Over time, they harbor deep-seated dirt,
                    allergens, and unseen germs. With <strong>over 10 years of expertise</strong>,
                    AJ Green Team specializes in professional upholstery cleaning that revitalizes
                    your fabric, protects your investment, and ensures a healthier, fresher home.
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
                      <small>Call or Text 24/7</small>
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
                    src="/uploads/2025/12/Servicemaster.030.jpg"
                    alt="Upholstery Cleaning"
                    loading="lazy"
                  />
                </div>
                <div className="ip-media-badge">
                  <span className="ip-media-badge__num">100%</span>
                  <span className="ip-media-badge__text">
                    <strong>Fabric Safe</strong>
                    <span>Silk, Velvet, Leather &amp; Microfiber</span>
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
                Why Choose AJ Green Team for{' '}
                <span className="ip-heading-accent">Your Upholstery?</span>
              </h2>
              <span className="ip-accent-bar" aria-hidden="true" />
            </div>

            <div className="ip-why-grid">
              {WHY_UPHOLSTERY.map((item) => (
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

        {/* Detailed Services Grid */}
        <section className="ip-section">
          <div className="ip-container">
            <div className="ip-header-center">
              <span className="ip-eyebrow">Furniture Restoration</span>
              <h2 className="ip-heading">
                Our Detailed{' '}
                <span className="ip-heading-accent">Upholstery Cleaning Services</span>
              </h2>
              <span className="ip-accent-bar" aria-hidden="true" />
            </div>

            <div className="ip-breakdown-grid ip-breakdown-grid--3">
              {UPHOLSTERY_SERVICES.map((svc) => (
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
                  <span className="ip-cta-card__eyebrow">Free 24/7 Estimates</span>
                  <h2 className="ip-cta-card__title">
                    Breathe New Life Into Your Furniture Today
                  </h2>
                  <p className="ip-cta-card__text">
                    Don&apos;t replace it—restore it! Experience the difference professional
                    cleaning makes for the look, feel, and freshness of your upholstery.
                  </p>
                  <p className="ip-cta-card__quote">
                    “Expert care for the furniture you love.”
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
                      <a href="tel:(267) 978-0263">(267) 978-0263</a> (24/7 Quotes &amp;
                      Emergencies)
                    </span>
                  </div>
                  <div className="ip-cta-details__row">
                    <EmailIcon size={16} />
                    <a href="mailto:Ajgreenteaminfo@gmail.com">Ajgreenteaminfo@gmail.com</a>
                  </div>
                  <div className="ip-cta-details__row">
                    <CheckIcon size={16} />
                    <span>
                      <strong>Business Hours:</strong> 8:00 AM – 5:00 PM, Sun – Fri | Emergency
                      Service Available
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
