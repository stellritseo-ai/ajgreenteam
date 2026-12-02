import Header from '../components/Header';
import PageBanner from '../components/PageBanner';
import Footer from '../components/Footer';
import BookingForm from '../components/BookingForm';
import { EmailIcon, LocationArrowIcon, PhoneCallIcon } from '../components/Icons';
import './ContactPage.css';

export default function ContactPage() {
  return (
    <div className="inner-page">
      <Header />
      <main>
        <PageBanner title="Contact" />

        <section className="contact-page__wrap">
          <div className="contact-page__inner">
            <div className="contact-section">
              <div className="contact-section__left">
                <span className="ip-eyebrow">Get In Touch • 24/7 Support</span>
                <h2 className="ip-heading">
                  Feel free to contact us for{' '}
                  <span className="ip-heading-accent">any kind of query.</span>
                </h2>
                <span className="ip-accent-bar" aria-hidden="true" />
                <p className="contact-section__intro">
                  Thank you for your interest in hiring AJ Green Team Company. We prioritize clear,
                  fast communication with every customer.
                </p>

                <div className="contact-info-list">
                  <div className="contact-info-box">
                    <a
                      href="tel:(267) 978-0263"
                      className="contact-info-box__icon"
                      aria-label="Call AJ Green Team"
                    >
                      <PhoneCallIcon size={24} />
                    </a>
                    <div className="contact-info-box__body">
                      <h3 className="contact-info-box__title">Phone Number</h3>
                      <p className="contact-info-box__value">
                        <a href="tel:(267) 978-0263">(267) 978-0263</a>
                      </p>
                    </div>
                  </div>

                  <div className="contact-info-box">
                    <div className="contact-info-box__icon" aria-hidden="true">
                      <LocationArrowIcon size={20} />
                    </div>
                    <div className="contact-info-box__body">
                      <h3 className="contact-info-box__title">Address</h3>
                      <p className="contact-info-box__value">10114 Verree Rd Philadelphia 19116</p>
                    </div>
                  </div>

                  <div className="contact-info-box">
                    <a
                      href="mailto:Ajgreenteaminfo@gmail.com"
                      className="contact-info-box__icon"
                      aria-label="Email AJ Green Team"
                    >
                      <EmailIcon size={24} />
                    </a>
                    <div className="contact-info-box__body">
                      <h3 className="contact-info-box__title">Email Address</h3>
                      <p className="contact-info-box__value">
                        <a href="mailto:Ajgreenteaminfo@gmail.com">Ajgreenteaminfo@gmail.com</a>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="contact-hours-card">
                  <h3 className="contact-hours-card__title">Hours &amp; 24/7 Emergency Service</h3>
                  <p className="contact-hours-card__text">
                    <strong>Business Hours:</strong> 8:00 AM – 5:00 PM (Sunday – Friday)
                    <br />
                    <strong>Emergency Service &amp; Free Estimates:</strong> Available 24/7
                  </p>
                </div>
              </div>

              <div className="contact-section__form-card">
                <div className="contact-section__form-header">
                  <span className="ip-eyebrow" style={{ marginBottom: '10px' }}>
                    Free Onsite Estimate
                  </span>
                  <h2 id="contact-form-heading" className="contact-section__form-heading">
                    Let’s Get in Touch
                  </h2>
                  <p className="contact-section__form-sub">
                    Send us your details and we will respond promptly with a free quotation.
                  </p>
                </div>
                <BookingForm
                  variant="contact"
                  labelledBy="contact-form-heading"
                  formSource="Contact Page Form"
                />
              </div>
            </div>

            <div className="contact-map-card">
              <div className="contact-map-card__bar">
                <strong>10114 Verree Rd, Philadelphia, PA 19116, USA</strong>
                <span>Serving 40-Mile Radius</span>
              </div>
              <iframe
                title="10114 Verree Rd, Philadelphia, PA 19116, USA"
                src="https://maps.google.com/maps?q=10114%20Verree%20Rd%2C%20Philadelphia%2C%20PA%2019116%2C%20USA&t=m&z=10&output=embed&iwloc=near"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
