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

const DIFFERENCE_ITEMS = [
  {
    num: '01',
    title: 'Family-Owned Values',
    desc: 'As a family-run business, we bring a personal touch to every interaction. You’ll speak directly with the owners and technicians who care deeply about your satisfaction. Our word is our bond, and we stand firmly behind our work.',
  },
  {
    num: '02',
    title: '10+ Years of Local Expertise',
    desc: "Our longevity is a testament to our skill and reliability. We don't just clean; we solve problems and preserve your valuable investments, drawing from a vast reservoir of practical, on-the-job knowledge.",
  },
  {
    num: '03',
    title: 'Commitment to Reliability',
    desc: "When we schedule an appointment, we keep it. When we give an estimate, we honor it. We understand that your time and trust are precious, and we strive to be the most dependable service provider you'll ever hire.",
  },
  {
    num: '04',
    title: 'Community Focused',
    desc: "We are proud to live and work in Philadelphia. Serving our neighbors isn't just good business—it's our responsibility. We are invested in the well-being and beauty of our shared community.",
  },
];

const ACCESSIBLE_POINTS = [
  { label: 'Free Estimates 24/7:', text: 'No pressure, just clear information.' },
  { label: 'Emergency Service 24/7:', text: 'For those unexpected crises, day or night.' },
  { label: 'Transparent Communication:', text: 'From pricing to process, we keep you informed.' },
];

const PROMISE_POINTS = [
  'Treat your home and property with the highest level of care.',
  'Provide honest recommendations and transparent pricing.',
  'Utilize proven techniques and professional-grade equipment.',
  'Be there for you, especially in an emergency.',
  'Guarantee your complete satisfaction with our work.',
];

export default function AboutPage() {
  return (
    <div className="inner-page">
      <Header />
      <main>
        <PageBanner title="About Us" smallTitle />

        {/* Architectural Intro Band */}
        <section className="ip-section">
          <div className="ip-container">
            <div className="ip-intro-grid">
              <div className="ip-intro-copy">
                <span className="ip-eyebrow">Family Owned • Community Trusted</span>
                <h2 className="ip-heading">
                  About <span className="ip-heading-accent">AJ Green Team</span>
                </h2>
                <span className="ip-accent-bar" aria-hidden="true" />

                <div className="ip-intro-body">
                  <p>
                    Welcome to AJ Green Team, your trusted local partner for premier cleaning and
                    restoration services in Philadelphia and the surrounding communities. For over{' '}
                    <strong>10 years</strong>, we have built our reputation not just on exceptional
                    results, but on the principles of integrity, reliability, and a genuine
                    commitment to our neighbors.
                  </p>
                  <p>
                    We are a <strong>family-owned business</strong>, rooted in the heart of the
                    Ozarks. This isn&apos;t just a job for us—it&apos;s our family&apos;s passion
                    and livelihood. That personal investment means every rug we clean, every carpet
                    we restore, and every piece of upholstery we refresh is treated with the utmost
                    care and respect, as if it were in our own home.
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
                    src="/uploads/2025/12/About-Hero-Image.png"
                    alt="About AJ Green Team"
                    loading="lazy"
                  />
                </div>
                <div className="ip-media-badge">
                  <span className="ip-media-badge__num">10+</span>
                  <span className="ip-media-badge__text">
                    <strong>Years of Experience</strong>
                    <span>Family-Owned &amp; Operated</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story Band */}
        <section className="ip-section ip-section--sage">
          <div className="ip-container">
            <div className="ip-header-center">
              <span className="ip-eyebrow">Our Story</span>
              <h2 className="ip-heading">
                Built on Service,{' '}
                <span className="ip-heading-accent">Strengthened by Experience</span>
              </h2>
              <span className="ip-accent-bar" aria-hidden="true" />
              <p className="ip-lead">
                AJ Green Team began with a simple mission: to provide our community with cleaning
                services that were both <strong>uncompromisingly professional</strong> and{' '}
                <strong>deeply reliable</strong>. What started as a dedicated one-man operation has
                grown, fueled by word-of-mouth referrals from satisfied customers who became our
                greatest advocates. With <strong>over 10 years of hands-on experience</strong>, we
                have tackled every cleaning challenge imaginable—from delicate heirloom rugs and
                post-flood emergencies to the daily wear-and-tear on commercial carpets. This
                decade of experience is the foundation of our expertise. We understand fibers,
                stains, and the unique needs of our local homes and businesses, allowing us to
                deliver solutions that are both effective and tailored.
              </p>
            </div>

            <div className="ip-header-center" style={{ marginBottom: '36px' }}>
              <h2 className="ip-heading">
                The AJ Green Team Difference:{' '}
                <span className="ip-heading-accent">Why Choose Us?</span>
              </h2>
            </div>

            <div className="ip-breakdown-grid">
              {DIFFERENCE_ITEMS.map((item) => (
                <article key={item.num} className="ip-breakdown-card">
                  <div className="ip-breakdown-card__head">
                    <span className="ip-breakdown-card__num">{item.num}</span>
                    <h3 className="ip-breakdown-card__title">{item.title}</h3>
                  </div>
                  <p className="ip-breakdown-card__intro" style={{ marginBottom: 0 }}>
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>

            <div className="ip-breakdown-card" style={{ marginTop: '24px' }}>
              <div className="ip-breakdown-card__head">
                <span className="ip-breakdown-card__num">05</span>
                <h3 className="ip-breakdown-card__title">Always Accessible</h3>
              </div>
              <p className="ip-breakdown-card__intro">
                We believe in being there when you need us. That’s why we offer:
              </p>
              <ul className="ip-check-list">
                {ACCESSIBLE_POINTS.map((pt) => (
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
            </div>
          </div>
        </section>

        {/* Our Promise + Closing CTA */}
        <section className="ip-section">
          <div className="ip-container">
            <div className="ip-cta-card">
              <div className="ip-cta-card__grid">
                <div>
                  <span className="ip-cta-card__eyebrow">Our Promise to You</span>
                  <h2 className="ip-cta-card__title">
                    Ready to experience the difference a family-owned, decade-strong business can
                    make?
                  </h2>
                  <p className="ip-cta-card__text">
                    When you choose AJ Green Team, you are choosing more than a service provider.
                    You are choosing a local partner honored by the trust our community has placed
                    in us over the past decade.
                  </p>

                  <ul
                    className="ip-check-list"
                    style={{ marginBottom: '22px' }}
                    aria-label="Our promises"
                  >
                    {PROMISE_POINTS.map((point) => (
                      <li key={point} style={{ color: 'rgba(255,255,255,0.92)' }}>
                        <span
                          className="ip-check-list__icon"
                          style={{
                            background: 'rgba(182, 215, 62, 0.2)',
                            color: '#d8f274',
                          }}
                          aria-hidden="true"
                        >
                          <CheckIcon size={12} />
                        </span>
                        <span>
                          <strong>{point}</strong>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="ip-cta-card__quote">
                    Family Owned. Community Trusted. Professionally Proven.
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
                      <a href="tel:(267) 978-0263">(267) 978-0263</a> (Call or Text Anytime)
                    </span>
                  </div>
                  <div className="ip-cta-details__row">
                    <EmailIcon size={16} />
                    <a href="mailto:Ajgreenteaminfo@gmail.com">Ajgreenteaminfo@gmail.com</a>
                  </div>
                  <div className="ip-cta-details__row">
                    <CheckIcon size={16} />
                    <span>
                      <strong>Hours:</strong> 8:00 AM - 5:00 PM, Sunday - Friday |{' '}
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
