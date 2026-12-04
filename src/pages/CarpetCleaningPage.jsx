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

const WHY_CARPET = [
  {
    title: '10 Years of Local Expertise',
    desc: 'We know the soils and stains common to our Philadelphia climate and homes.',
  },
  {
    title: 'Emergency Service 24/7',
    desc: 'Flooding, major spills, or post-accident cleanup? We’re here when you need us most.',
  },
  {
    title: 'Advanced Cleaning Technology',
    desc: 'We use powerful, truck-mounted hot water extraction systems for a deeper clean than any store-bought machine can achieve.',
  },
  {
    title: 'Health-Focused Cleaning',
    desc: 'Our process removes up to 98% of common household allergens, dust mites, and bacteria from deep within carpet fibers.',
  },
  {
    title: 'Free Estimates, Always',
    desc: 'Transparent pricing with free quotes provided 24 hours a day, 7 days a week.',
  },
  {
    title: 'Satisfaction Guaranteed',
    desc: 'We stand behind our work with a commitment to quality you can trust.',
  },
];

const CARPET_SERVICES = [
  {
    num: '01',
    title: 'Residential Carpet Cleaning',
    intro: 'Tailored solutions for every room in your home.',
    points: [
      {
        label: 'Deep Hot Water Extraction:',
        text: 'The "gold standard" for removing deep-down dirt, stains, and allergens.',
      },
      {
        label: 'Pet Stain & Odor Elimination:',
        text: 'Specialized enzymatic treatments to remove stains and neutralize odors at the source.',
      },
      {
        label: 'High-Traffic Area Treatment:',
        text: 'Focused cleaning for hallways, stairs, and living areas.',
      },
      {
        label: 'Pre-Sale & Move-Out Cleaning:',
        text: "Maximize your home's appeal and value.",
      },
    ],
  },
  {
    num: '02',
    title: 'Commercial Carpet Cleaning',
    intro: 'Minimal disruption, maximum results for your business.',
    points: [
      {
        label: 'After-Hours & Weekend Scheduling:',
        text: 'We work around your operations to avoid downtime.',
      },
      {
        label: 'Maintenance Cleaning Programs:',
        text: 'Regular scheduling to extend carpet life and maintain a professional appearance.',
      },
      {
        label: 'Heavy Soil Removal:',
        text: 'For entrances, lobbies, and high-use common areas.',
      },
      {
        label: 'Fast-Drying Methods:',
        text: 'Get your business back to normal quickly.',
      },
    ],
  },
  {
    num: '03',
    title: 'Specialty Services',
    intro: 'Targeted protection and restorative care for stubborn issues.',
    points: [
      {
        label: 'Spot & Stain Removal:',
        text: 'From coffee and wine to ink and grease.',
      },
      {
        label: 'Carpet Protectant Application:',
        text: 'Apply a protective shield to repel future stains and slow soiling.',
      },
      {
        label: 'Carpet Sanitization & Deodorization:',
        text: 'Ideal for homes with allergies, pets, or smokers.',
      },
    ],
  },
];

export default function CarpetCleaningPage() {
  return (
    <div className="inner-page">
      <Header />
      <main>
        <PageBanner title="Carpet Cleaning" />

        {/* Intro Band */}
        <section className="ip-section">
          <div className="ip-container">
            <div className="ip-intro-grid">
              <div className="ip-intro-copy">
                <span className="ip-eyebrow">Truck-Mounted Hot Water Extraction</span>
                <h2 className="ip-heading">
                  Revitalize Your Floors.{' '}
                  <span className="ip-heading-accent">Breathe Easier in Your Home.</span>
                </h2>
                <span className="ip-accent-bar" aria-hidden="true" />

                <div className="ip-intro-callout">
                  <PhoneCallIcon size={16} />
                  <span>
                    Free, No-Obligation Estimate Anytime:{' '}
                    <a href="tel:(240) 794-8265">(240) 794-8265</a> — Available 24/7
                  </span>
                </div>

                <div className="ip-intro-body">
                  <p>
                    For over <strong>10 years</strong>, AJ Green Team has been the premier choice
                    for professional carpet cleaning in Philadelphia, and the surrounding
                    communities. We don’t just clean carpets—we restore them, remove hidden
                    allergens, and protect your investment, giving your home or business a fresher,
                    healthier, and more vibrant feel.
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
                      <small>24/7 Estimates &amp; Emergencies</small>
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
                    src="/uploads/2025/12/Carpet-Cleaning-1.jpg"
                    alt="Carpet Cleaning"
                    loading="lazy"
                  />
                </div>
                <div className="ip-media-badge">
                  <span className="ip-media-badge__num">98%</span>
                  <span className="ip-media-badge__text">
                    <strong>Allergens Removed</strong>
                    <span>Deep Steam Extraction</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Trust Us Grid */}
        <section className="ip-section ip-section--sage">
          <div className="ip-container">
            <div className="ip-header-center">
              <span className="ip-eyebrow">Why Choose Us</span>
              <h2 className="ip-heading">
                Why Homeowners &amp; Businesses{' '}
                <span className="ip-heading-accent">Trust AJ Green Team</span>
              </h2>
              <span className="ip-accent-bar" aria-hidden="true" />
            </div>

            <div className="ip-why-grid">
              {WHY_CARPET.map((item) => (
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

        {/* Comprehensive Services Grid */}
        <section className="ip-section">
          <div className="ip-container">
            <div className="ip-header-center">
              <span className="ip-eyebrow">Complete Carpet Care</span>
              <h2 className="ip-heading">
                Our Comprehensive{' '}
                <span className="ip-heading-accent">Carpet Cleaning Services</span>
              </h2>
              <span className="ip-accent-bar" aria-hidden="true" />
            </div>

            <div className="ip-breakdown-grid ip-breakdown-grid--3">
              {CARPET_SERVICES.map((svc) => (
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
                  <span className="ip-cta-card__eyebrow">Free Estimates • 24/7 Service</span>
                  <h2 className="ip-cta-card__title">Ready for Cleaner, Fresher Carpets?</h2>
                  <p className="ip-cta-card__text">
                    Don’t let dirt, stains, and allergens live rent-free in your carpets. Experience
                    the AJ Green Team difference. Contact us today for your free estimate!
                  </p>
                  <p className="ip-cta-card__quote">
                    “We don’t just clean your carpets. We care for your home.”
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
                      <a href="tel:(267) 978-0263">(267) 978-0263</a> (Call or Text – 24/7)
                    </span>
                  </div>
                  <div className="ip-cta-details__row">
                    <EmailIcon size={16} />
                    <a href="mailto:Ajgreenteaminfo@gmail.com">Ajgreenteaminfo@gmail.com</a>
                  </div>
                  <div className="ip-cta-details__row">
                    <CheckIcon size={16} />
                    <span>
                      <strong>Business Hours:</strong> 8:00 AM – 5:00 PM, Sunday – Friday | Always
                      Free Estimates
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
