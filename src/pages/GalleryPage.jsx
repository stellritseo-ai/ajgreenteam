import { Link } from 'react-router-dom';
import Header from '../components/Header';
import PageBanner from '../components/PageBanner';
import Footer from '../components/Footer';
import LightboxGallery from '../components/LightboxGallery';
import { PhoneCallIcon } from '../components/Icons';
import { GALLERY_IMAGES } from '../data/services';
import './GalleryPage.css';

export default function GalleryPage() {
  return (
    <div className="inner-page">
      <Header />
      <main>
        <PageBanner title="Gallery" />

        <section className="gallery-page__wrap">
          <div className="gallery-page__inner">
            <div className="ip-header-center">
              <span className="ip-eyebrow">Our Portfolio</span>
              <h2 className="ip-heading">
                Before &amp; After <span className="ip-heading-accent">Recent Work</span>
              </h2>
              <span className="ip-accent-bar" aria-hidden="true" />
              <p className="ip-lead">
                Browse real rug, carpet, and upholstery cleaning transformations across
                Philadelphia. Click any photo to view full size.
              </p>
              <span className="gallery-page__meta">
                <span className="gallery-page__meta-dot" aria-hidden="true" />
                <span>{GALLERY_IMAGES.length} Verified Cleaning Projects</span>
              </span>
            </div>

            <div className="gallery-page__grid-box">
              <LightboxGallery images={GALLERY_IMAGES} aspect="ratio-4-3" rounded />
            </div>

            <div className="gallery-page__cta-wrap">
              <div className="ip-cta-card">
                <div className="ip-cta-card__grid">
                  <div>
                    <span className="ip-cta-card__eyebrow">See The Difference Yourself</span>
                    <h2 className="ip-cta-card__title">
                      Want Results Like These in Your Home or Office?
                    </h2>
                    <p className="ip-cta-card__text" style={{ marginBottom: 0 }}>
                      Call our Philadelphia team anytime 24/7 for a free, no-obligation onsite
                      estimate with no service call fee.
                    </p>
                  </div>

                  <div className="ip-cta-card__actions ip-cta-card__actions--end">
                    <a href="tel:(267) 978-0263" className="ip-cta-btn ip-cta-btn--primary">
                      <PhoneCallIcon size={17} />
                      <span>Call (267) 978-0263</span>
                    </a>
                    <Link to="/contact" className="ip-cta-btn ip-cta-btn--ghost">
                      <span>Request Free Quote</span>
                      <span aria-hidden="true">→</span>
                    </Link>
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
