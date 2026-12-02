import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BookingForm from '../components/BookingForm';
import ServiceCard from '../components/ServiceCard';
import LightboxGallery from '../components/LightboxGallery';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import StickyMobileBar from '../components/StickyMobileBar';
import {
  CalendarIcon,
  CheckIcon,
  EmailIcon,
  LocationArrowIcon,
  PhoneCallIcon,
  StarIcon,
} from '../components/Icons';
import {
  COMMERCIAL_SERVICE_CARD,
  HOME_PROJECT_IMAGES,
  SERVICE_CARDS,
} from '../data/services';
import './HomePage.css';

const WHY_ITEMS = [
  {
    icon: '/uploads/2024/11/best-price-777.svg',
    titleLines: ['Transparent', 'Pricing'],
    description:
      'We provide a free price estimate at your location, so you know exactly how much the cleaning will cost before you commit. Our services are offered at competitive prices.',
  },
  {
    icon: '/uploads/2024/11/material.svg',
    titleLines: ['Eco-Friendly Materials'],
    description:
      'We pride ourselves on using eco-friendly, non-toxic cleaning agents. Our products are free of harmful chemicals, making our cleaning safe for children, pets, and the environment.',
  },
  {
    icon: '/uploads/2024/11/290113_clock_stopwatch_time_timer_watch_icon.svg',
    titleLines: ['Same-Day', 'Service'],
    description:
      'If you need urgent service, we’re here for you! We offer same-day cleaning services, so you can quickly restore your carpets and upholstery to their pristine condition.',
  },
  {
    icon: '/uploads/2024/11/robot-vacuum-cleaner.svg',
    titleLines: ['Advanced Technology for Perfect Cleaning'],
    description:
      'If you need urgent service, we’re here for you! We offer same-day cleaning services, so you can quickly restore your carpets and upholstery to their pristine condition.',
  },
];

export default function HomePage() {
  return (
    <div className="home-page">
      <Header />

      <main>
        {/* HERO SECTION */}
        <section className="home-hero">
          <div className="home-hero__inner">
            <div className="home-hero__left">
              <div className="home-hero__badge anim-fade-in">
                <span className="home-hero__stars" aria-hidden="true">
                  <StarIcon size={13} />
                  <StarIcon size={13} />
                  <StarIcon size={13} />
                  <StarIcon size={13} />
                  <StarIcon size={13} />
                </span>
                <span>5-Star Rated Services</span>
                <span className="home-hero__badge-dot" aria-hidden="true" />
                <span>10+ Years Experience</span>
              </div>

              <h1 className="home-hero__title">
                Professional Rug,
                <br />
                <span className="home-hero__title-accent">Carpet &amp; Upholstery</span> Cleaning
              </h1>

              <p className="home-hero__exp">
                Your local carpet &amp; rug cleaner with years of experience — delivering spotless,
                eco-friendly results across Philadelphia &amp; surrounding areas.
              </p>

              <ul className="home-hero__highlights" aria-label="Service highlights">
                <li className="home-hero__highlight">
                  <span className="home-hero__highlight-icon" aria-hidden="true">
                    <CheckIcon size={13} />
                  </span>
                  <span>Service Available 24/7</span>
                </li>
                <li className="home-hero__highlight">
                  <span className="home-hero__highlight-icon" aria-hidden="true">
                    <CheckIcon size={13} />
                  </span>
                  <span>Affordable Pricing</span>
                </li>
                <li className="home-hero__highlight">
                  <span className="home-hero__highlight-icon" aria-hidden="true">
                    <CheckIcon size={13} />
                  </span>
                  <span>
                    Free Estimate — <strong>No Service Call</strong>
                  </span>
                </li>
              </ul>

              <div className="home-hero__ctas">
                <a
                  href="tel:(267) 978-0263"
                  className="hero-cta hero-cta--primary anim-zoom-in"
                  style={{ animationDelay: '0.15s' }}
                >
                  <span className="hero-cta__icon-badge" aria-hidden="true">
                    <PhoneCallIcon size={20} />
                  </span>
                  <span className="hero-cta__text">
                    <span className="hero-cta__kicker">Call for fast service!</span>
                    <span className="hero-cta__strong">(267) 978-0263</span>
                  </span>
                </a>

                <a
                  href="#form"
                  className="hero-cta hero-cta--secondary anim-zoom-in"
                  style={{ animationDelay: '0.22s' }}
                >
                  <span className="hero-cta__icon-badge hero-cta__icon-badge--light" aria-hidden="true">
                    <CalendarIcon size={20} />
                  </span>
                  <span className="hero-cta__text">
                    <span className="hero-cta__kicker">Click here to book online</span>
                    <span className="hero-cta__strong">Schedule Online</span>
                  </span>
                </a>
              </div>
            </div>

            <div className="home-hero__right anim-fade-in-up">
              <div className="home-hero__form-header">
                <span className="home-hero__form-pill">Online Exclusive • Save 5%</span>
                <h2 id="hero-form-heading" className="home-hero__form-title">
                  Save 5% Book Online
                </h2>
                <p className="home-hero__form-sub">
                  Request your free onsite estimate — fast 24/7 response
                </p>
              </div>
              <BookingForm
                variant="hero"
                labelledBy="hero-form-heading"
                formSource="Home Hero Booking Form (Save 5%)"
              />
            </div>
          </div>
        </section>

        {/* WELCOME / ABOUT SECTION */}
        <div id="about" />
        <section className="home-about">
          <div className="home-about__inner">
            <div className="home-about__media anim-fade-in-left">
              <div className="home-about__photo-backdrop" aria-hidden="true" />
              <div className="home-about__photo-dots" aria-hidden="true" />
              <div className="home-about__photo-frame">
                <img
                  src="/uploads/2024/11/67.png"
                  alt="AJ Green Team Carpet and Upholstery Cleaning Specialist"
                  className="home-about__img"
                  loading="lazy"
                />
              </div>

              <div className="home-about__stat-card">
                <span className="home-about__stat-num">10+</span>
                <span className="home-about__stat-text">
                  <strong>Years of Excellence</strong>
                  <span>Residential &amp; Commercial</span>
                </span>
              </div>
            </div>

            <div className="home-about__content">
              <span className="home-about__eyebrow">About AJ Green Team</span>
              <h2 className="home-about__heading anim-fade-in-up">
                Welcome to <span className="home-about__heading-accent">AJ Green Team</span>
              </h2>
              <span className="home-about__accent-bar" aria-hidden="true" />

              <p className="home-about__text">
                Your experts in carpet and upholstery cleaning. We offer high-quality professional
                cleaning services tailored for both residential and commercial clients. With years
                of experience, we’ve developed unique methodologies, advanced technologies, and
                eco-friendly products to ensure unparalleled results.
              </p>

              <ul className="home-about__pillars" aria-label="Core strengths">
                <li className="home-about__pillar">
                  <span className="home-about__pillar-icon" aria-hidden="true">
                    <CheckIcon size={14} />
                  </span>
                  <span>Residential &amp; Commercial</span>
                </li>
                <li className="home-about__pillar">
                  <span className="home-about__pillar-icon" aria-hidden="true">
                    <CheckIcon size={14} />
                  </span>
                  <span>100% Eco-Friendly Products</span>
                </li>
                <li className="home-about__pillar">
                  <span className="home-about__pillar-icon" aria-hidden="true">
                    <CheckIcon size={14} />
                  </span>
                  <span>Advanced Cleaning Tech</span>
                </li>
              </ul>

              <div className="home-about__trust-card">
                <img
                  src="/uploads/2024/11/Depositphotos_11105668_XL-3.jpg"
                  alt="Top Rated, Fast Service, Licensed Bonded Insured"
                  className="home-about__badge"
                  loading="lazy"
                />
              </div>

              <div className="home-about__actions">
                <Link to="/about-us" className="home-about__btn">
                  <span>More About Us</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <a href="tel:(267) 978-0263" className="home-about__phone">
                  <span className="home-about__phone-icon" aria-hidden="true">
                    <PhoneCallIcon size={16} />
                  </span>
                  <span className="home-about__phone-meta">
                    <small>Call Anytime 24/7</small>
                    <strong>(267) 978-0263</strong>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* WHY US / 100% SATISFACTION GUARANTEED */}
        <div id="whyus" />
        <section className="home-why">
          <div className="home-why__inner">
            <div className="home-why__header">
              <div className="home-why__stamp-wrap">
                <img
                  src="/uploads/2024/11/depositphotos_36753597-stock-illustration-satisfaction-stamp-removebg-preview.png"
                  alt="100% Satisfaction Guaranteed Seal"
                  className="home-why__stamp"
                  loading="lazy"
                />
              </div>

              <div className="home-why__header-copy">
                <span className="home-why__eyebrow">Why Choose AJ Green Team</span>
                <h2 className="home-why__title">
                  100%{' '}
                  <span className="home-why__title-highlight">Satisfaction Guaranteed</span>
                </h2>
                <p className="home-why__subtitle">
                  Your complete satisfaction is our top priority. We promise excellent results with
                  every service, ensuring you&apos;re fully happy or we make it right.
                </p>
              </div>
            </div>

            <div className="home-why__grid">
              {WHY_ITEMS.map((item, index) => (
                <article key={item.titleLines.join(' ')} className="why-card">
                  <span className="why-card__num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="why-card__icon-wrap">
                    <img
                      src={item.icon}
                      alt=""
                      className="why-card__icon"
                      width="52"
                      height="52"
                      loading="lazy"
                    />
                  </div>

                  <h3 className="why-card__title">
                    {item.titleLines.map((line, i) => (
                      <span key={line}>
                        {line}
                        {i < item.titleLines.length - 1 && <br />}
                      </span>
                    ))}
                  </h3>
                  <p className="why-card__desc">{item.description}</p>
                </article>
              ))}
            </div>

            <div className="home-why__cta-banner anim-fade-in-up">
              <div className="home-why__cta-info">
                <div className="home-why__cta-icon-box" aria-hidden="true">
                  <img
                    src="/uploads/2024/11/mobileinhand-icon-2.png"
                    alt=""
                    className="home-why__cta-icon"
                    loading="lazy"
                  />
                </div>
                <div className="home-why__cta-copy">
                  <span className="home-why__cta-kicker">Free Estimate • Affordable Price</span>
                  <strong className="home-why__cta-headline">
                    Ready for cleaner, fresher carpets &amp; rugs today?
                  </strong>
                </div>
              </div>

              <div className="home-why__cta-actions">
                <a href="tel:(267) 978-0263" className="home-why__cta-btn home-why__cta-btn--primary">
                  <PhoneCallIcon size={17} />
                  <span>(267) 978-0263</span>
                </a>
                <a href="#form" className="home-why__cta-btn home-why__cta-btn--ghost">
                  Book Online
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PERFECT SOLUTION SERVICES */}
        <div id="Services" />
        <section className="home-services">
          <div className="home-services__inner">
            <div className="home-services__header">
              <span className="home-services__eyebrow">Our Cleaning Solutions</span>
              <h2 className="home-services__title">
                Perfect Solution <span className="home-services__title-accent">Services</span>
              </h2>
              <span className="home-services__accent-bar" aria-hidden="true" />
              <p className="home-services__subtitle">
                Tailored residential and commercial cleaning solutions engineered for spotless,
                long-lasting results across Philadelphia &amp; surrounding areas.
              </p>
            </div>

            <div className="home-services__grid-3">
              {SERVICE_CARDS.map((card) => (
                <ServiceCard
                  key={card.id}
                  tag={card.tag}
                  title={card.title}
                  description={card.description}
                  image={card.image}
                  buttonText={card.buttonText}
                  href="#form"
                  detailPath={card.detailPath}
                />
              ))}
            </div>

            <div className="home-services__grid-1">
              <ServiceCard
                tag={COMMERCIAL_SERVICE_CARD.tag}
                title={COMMERCIAL_SERVICE_CARD.title}
                description={COMMERCIAL_SERVICE_CARD.description}
                image={COMMERCIAL_SERVICE_CARD.image}
                buttonText={COMMERCIAL_SERVICE_CARD.buttonText}
                href="#form"
                detailPath={COMMERCIAL_SERVICE_CARD.detailPath}
                featured
              />
            </div>
          </div>
        </section>

        {/* OUR PROJECTS GALLERY */}
        <div id="Projects" />
        <section id="ourwork" className="home-projects">
          <div className="home-projects__inner">
            <div className="home-projects__header anim-fade-in-down">
              <div className="home-projects__header-copy">
                <span className="home-projects__eyebrow">Recent Transformations</span>
                <h2 className="home-projects__title">
                  Our Projects Tailored To{' '}
                  <span className="home-projects__title-accent">Client’s Needs</span>
                </h2>
                <span className="home-projects__accent-bar" aria-hidden="true" />
                <p className="home-projects__subtitle">
                  Real results from residential homes and commercial spaces across Philadelphia —
                  click any project to inspect up close.
                </p>
              </div>

              <Link to="/gallery" className="home-projects__gallery-btn">
                <span>View Full Gallery</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="home-projects__gallery-wrap anim-fade-in-up">
              <LightboxGallery
                images={HOME_PROJECT_IMAGES}
                aspect="square"
                rounded
                variant="showcase"
              />
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="home-cta-banner">
          <div className="home-cta-banner__inner anim-fade-in-up">
            <span className="home-cta-banner__pill anim-fade-in">
              <span className="home-cta-banner__dot" aria-hidden="true" />
              <span>Cleaning Service • 24/7 Available</span>
            </span>

            <h2 className="home-cta-banner__heading">
              Don’t wait – reach out to the experts
              <br /> at <span className="home-cta-banner__heading-accent">AJ Green Team</span>{' '}
              today!
            </h2>

            <p className="home-cta-banner__sub">Get a Free Quote — Call Now:</p>

            <div className="home-cta-banner__actions">
              <a href="tel:(267) 978-0263" className="home-cta-banner__phone">
                <span className="home-cta-banner__phone-icon" aria-hidden="true">
                  <PhoneCallIcon size={18} />
                </span>
                <span>Call us at (267) 978-0263</span>
              </a>

              <a href="#form" className="home-cta-banner__secondary">
                <span>Request Free Quote</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>

            <ul className="home-cta-banner__trust" aria-label="Service assurances">
              <li>
                <CheckIcon size={14} />
                <span>No Service Call Fee</span>
              </li>
              <li>
                <CheckIcon size={14} />
                <span>Eco-Friendly &amp; Safe</span>
              </li>
              <li>
                <CheckIcon size={14} />
                <span>100% Satisfaction Guaranteed</span>
              </li>
            </ul>
          </div>
        </section>

        {/* FREE ONSITE QUOTATION FORM */}
        <div id="Contact" />
        <section id="form" className="home-quote">
          <div className="home-quote__inner">
            <div className="home-quote__info">
              <span className="home-quote__eyebrow">Fast &amp; Hassle-Free Booking</span>
              <h2 className="home-quote__heading">
                Get the Best Service{' '}
                <span className="home-quote__heading-accent">Without the Hassle</span>
              </h2>
              <span className="home-quote__accent-bar" aria-hidden="true" />
              <p className="home-quote__subtitle">
                Fill out the form for a fast, no-obligation onsite quotation. Our Philadelphia
                cleaning specialists respond quickly 24/7 with transparent pricing and same-day
                availability.
              </p>

              <div className="home-quote__contact-cards">
                <a href="tel:(267) 978-0263" className="home-quote__contact-card">
                  <span className="home-quote__contact-icon" aria-hidden="true">
                    <PhoneCallIcon size={20} />
                  </span>
                  <span className="home-quote__contact-copy">
                    <small>Call or Text 24/7</small>
                    <strong>(267) 978-0263</strong>
                  </span>
                </a>

                <div className="home-quote__contact-card">
                  <span className="home-quote__contact-icon" aria-hidden="true">
                    <LocationArrowIcon size={18} />
                  </span>
                  <span className="home-quote__contact-copy">
                    <small>Service Area (40-Mile Radius)</small>
                    <strong>10114 Verree Rd, Philadelphia 19116</strong>
                  </span>
                </div>

                <a
                  href="mailto:Ajgreenteaminfo@gmail.com"
                  className="home-quote__contact-card"
                >
                  <span className="home-quote__contact-icon" aria-hidden="true">
                    <EmailIcon size={20} />
                  </span>
                  <span className="home-quote__contact-copy">
                    <small>Email Us Anytime</small>
                    <strong>Ajgreenteaminfo@gmail.com</strong>
                  </span>
                </a>
              </div>

              <ul className="home-quote__perks" aria-label="Quotation perks">
                <li>
                  <CheckIcon size={14} />
                  <span>No hidden fees</span>
                </li>
                <li>
                  <CheckIcon size={14} />
                  <span>Free onsite estimates</span>
                </li>
                <li>
                  <CheckIcon size={14} />
                  <span>Same-day service</span>
                </li>
              </ul>
            </div>

            <div className="home-quote__card anim-fade-in-up">
              <div className="home-quote__card-header">
                <span className="home-quote__card-pill">100% Free Estimate • No Obligation</span>
                <h2 id="bottom-form-heading" className="home-quote__card-title">
                  FREE Onsite Quotation Now!
                </h2>
                <p className="home-quote__card-sub">
                  Tell us about your rugs, carpets, or upholstery and we’ll get right back to you.
                </p>
              </div>
              <BookingForm
                variant="green"
                labelledBy="bottom-form-heading"
                formSource="Home Bottom Onsite Quotation Form"
              />
            </div>
          </div>
        </section>
      </main>

      <StickyMobileBar />
      <Footer showCopyright />
      <FloatingWhatsApp />
    </div>
  );
}
