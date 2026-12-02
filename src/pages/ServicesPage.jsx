import Header from '../components/Header';
import PageBanner from '../components/PageBanner';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import { COMMERCIAL_SERVICE_CARD, SERVICE_CARDS } from '../data/services';
import './ServicesPage.css';

export default function ServicesPage() {
  return (
    <div className="inner-page">
      <Header />
      <main>
        <PageBanner title="Services" />

        <section className="services-page__section">
          <div className="services-page__header">
            <span className="services-page__eyebrow">Our Cleaning Solutions</span>
            <h2 className="services-page__heading">Our Services</h2>
            <span className="services-page__accent-bar" aria-hidden="true" />
          </div>

          <div className="services-page__grid-3">
            {SERVICE_CARDS.map((card) => (
              <ServiceCard
                key={card.id}
                tag={card.tag}
                title={card.title}
                description={card.description}
                image={card.image}
                buttonText={card.buttonText}
                href="/#form"
                detailPath={card.detailPath}
              />
            ))}
          </div>

          <div className="services-page__grid-1">
            <ServiceCard
              tag={COMMERCIAL_SERVICE_CARD.tag}
              title={COMMERCIAL_SERVICE_CARD.title}
              description={COMMERCIAL_SERVICE_CARD.description}
              image={COMMERCIAL_SERVICE_CARD.image}
              buttonText={COMMERCIAL_SERVICE_CARD.buttonText}
              href="/#form"
              detailPath={COMMERCIAL_SERVICE_CARD.detailPath}
              featured
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
