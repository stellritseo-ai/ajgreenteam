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

const WHY_COMMERCIAL = [
  {
    title: 'Minimal Business Disruption',
    desc: 'We work around your schedule—evenings, weekends, or phased cleaning to keep you operational.',
  },
  {
    title: '10 Years of Commercial Expertise',
    desc: 'We understand the unique cleaning challenges of offices, retail spaces, medical facilities, and more.',
  },
  {
    title: 'Emergency Response 24/7',
    desc: "Water damage, major spills, or unexpected messes won't halt your business. We respond quickly to minimize downtime.",
  },
  {
    title: 'Advanced Industrial Equipment',
    desc: 'Our truck-mounted hot water extraction systems deliver a deep, hygienic clean unmatched by portable units.',
  },
  {
    title: 'Health & Safety Focused',
    desc: 'Our cleaning reduces allergens, bacteria, and contaminants, contributing to better indoor air quality.',
  },
  {
    title: 'Free, Detailed Estimates',
    desc: 'Transparent, project-based, or square-footage pricing provided with no obligation.',
  },
];

const COMMERCIAL_SOLUTIONS = [
  {
    num: '01',
    title: 'Routine Maintenance Cleaning',
    intro: 'Scheduled upkeep to preserve appearance and extend carpet lifespan.',
    points: [
      {
        label: 'High-Traffic Area Focus:',
        text: 'Entrances, aisles, hallways, and common areas.',
      },
      {
        label: 'Hot Water Extraction (Steam Cleaning):',
        text: 'Deep cleans and rinses carpets, removing ground-in soil and residues.',
      },
      {
        label: 'Interim Cleanings:',
        text: 'Between major cleanings to maintain appearance and hygiene.',
      },
    ],
  },
  {
    num: '02',
    title: 'Restorative & Deep Cleaning',
    intro: 'Intensive restoration for heavily soiled commercial flooring.',
    points: [
      {
        label: 'Heavy Soil Removal:',
        text: 'For neglected carpets or post-construction cleanup.',
      },
      {
        label: 'Stain Extraction:',
        text: 'Treatment for common commercial stains like coffee, grease, ink, and food.',
      },
      {
        label: 'Deodorization & Sanitization:',
        text: 'Eliminates odors and reduces microbial contamination.',
      },
    ],
  },
  {
    num: '03',
    title: 'Specialized Commercial Services',
    intro: 'Precision facility solutions customized around your floorplan.',
    points: [
      {
        label: 'Cubicle & Under-Desk Cleaning:',
        text: 'Detailed cleaning in hard-to-reach office areas.',
      },
      {
        label: 'Carpet Protector Application:',
        text: 'Applies a protective barrier to repel future stains and slow soiling.',
      },
      {
        label: 'Post-Construction Clean-Up:',
        text: 'Removal of drywall dust, adhesives, and debris from new installations.',
      },
    ],
  },
];

const INDUSTRIES = [
  'Office Buildings & Corporate Suites',
  'Retail Stores & Shopping Centers',
  'Medical Offices & Clinics',
  'Restaurants & Hospitality',
  'Churches & Schools',
  'Property Management & Multi-Unit Facilities',
];

export default function CommercialCarpetCleaningPage() {
  return (
    <div className="inner-page">
      <Header />
      <main>
        <PageBanner title="Commercial Carpet Cleaning" />

        {/* Intro Band */}
        <section className="ip-section">
          <div className="ip-container">
            <div className="ip-intro-grid">
              <div className="ip-intro-copy">
                <span className="ip-eyebrow">Commercial Division • Flexible Scheduling</span>
                <h2 className="ip-heading">
                  Clean Floors, Professional Image,{' '}
                  <span className="ip-heading-accent">Healthier Workplace</span>
                </h2>
                <span className="ip-accent-bar" aria-hidden="true" />

                <div className="ip-intro-callout">
                  <PhoneCallIcon size={16} />
                  <span>
                    Free Commercial Site Survey &amp; Estimate:{' '}
                    <a href="tel:(240) 794-8265">(240) 794-8265</a> — 24/7 Emergency Response
                  </span>
                </div>

                <div className="ip-intro-body">
                  <p>
                    First impressions matter. Your commercial carpets speak volumes about your
                    business&apos;s standards before a single word is exchanged. With{' '}
                    <strong>10 years of specialized experience</strong>, AJ Green Team provides
                    comprehensive commercial carpet cleaning services that maintain appearances,
                    extend carpet life, and promote a healthier environment for your employees and
                    customers in Philadelphia and the surrounding areas.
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
                      <small>Commercial Line 24/7</small>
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
                    src="/uploads/2025/12/Commercial-Carpet-Cleaning1.jpg"
                    alt="Commercial Carpet Cleaning"
                    loading="lazy"
                  />
                </div>
                <div className="ip-media-badge">
                  <span className="ip-media-badge__num">24/7</span>
                  <span className="ip-media-badge__text">
                    <strong>Zero Downtime</strong>
                    <span>Evening &amp; Weekend Scheduling</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Businesses Choose Us */}
        <section className="ip-section ip-section--sage">
          <div className="ip-container">
            <div className="ip-header-center">
              <span className="ip-eyebrow">Commercial Excellence</span>
              <h2 className="ip-heading">
                Why Philadelphia Businesses{' '}
                <span className="ip-heading-accent">Choose AJ Green Team</span>
              </h2>
              <span className="ip-accent-bar" aria-hidden="true" />
            </div>

            <div className="ip-why-grid">
              {WHY_COMMERCIAL.map((item) => (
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

        {/* Commercial Solutions Grid */}
        <section className="ip-section">
          <div className="ip-container">
            <div className="ip-header-center">
              <span className="ip-eyebrow">Tailored Facility Care</span>
              <h2 className="ip-heading">
                Our Commercial{' '}
                <span className="ip-heading-accent">Carpet Cleaning Solutions</span>
              </h2>
              <span className="ip-accent-bar" aria-hidden="true" />
              <p className="ip-lead">
                We tailor our services to meet the specific demands of your industry and traffic
                patterns.
              </p>
            </div>

            <div className="ip-breakdown-grid ip-breakdown-grid--3">
              {COMMERCIAL_SOLUTIONS.map((svc) => (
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

            <div className="ip-industry-box">
              <h3>Industry-Specific Experience</h3>
              <ul className="ip-industry-pills">
                {INDUSTRIES.map((ind) => (
                  <li key={ind}>
                    <CheckIcon size={14} />
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="ip-section ip-section--tint" style={{ paddingTop: '20px' }}>
          <div className="ip-container">
            <div className="ip-cta-card">
              <div className="ip-cta-card__grid">
                <div>
                  <span className="ip-cta-card__eyebrow">Free Commercial Site Survey</span>
                  <h2 className="ip-cta-card__title">
                    Invest in Your Space. Protect Your Image.
                  </h2>
                  <p className="ip-cta-card__text">
                    Dirty, stained carpets reflect poorly on your business. Clean, well-maintained
                    floors create confidence. Let AJ Green Team be your partner in facility care.
                  </p>
                  <p className="ip-cta-card__quote">
                    “Professional cleaning for your professional space.”
                  </p>
                  <div className="ip-cta-card__actions">
                    <a href="tel:(267) 978-0263" className="ip-cta-btn ip-cta-btn--primary">
                      <PhoneCallIcon size={17} />
                      <span>Call (267) 978-0263</span>
                    </a>
                    <Link to="/contact" className="ip-cta-btn ip-cta-btn--ghost">
                      <span>Schedule Site Survey</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>

                <div className="ip-cta-details">
                  <h3 className="ip-cta-details__title">AJ Green Team – Commercial Division</h3>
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
                      <strong>Commercial Line:</strong>{' '}
                      <a href="tel:(267) 978-0263">(267) 978-0263</a>
                    </span>
                  </div>
                  <div className="ip-cta-details__row">
                    <EmailIcon size={16} />
                    <a href="mailto:Ajgreenteaminfo@gmail.com">Ajgreenteaminfo@gmail.com</a>
                  </div>
                  <div className="ip-cta-details__row">
                    <CheckIcon size={16} />
                    <span>
                      <strong>Service Hours:</strong> Flexible Scheduling | 8 AM – 5 PM Admin Hours
                      (Sun–Fri) | Insured &amp; Professional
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
