import { Link } from 'react-router-dom';
import './ServiceCard.css';

export default function ServiceCard({
  tag,
  title,
  description,
  image,
  buttonText = 'Get a free quote',
  href = '#form',
  detailPath,
  featured = false,
}) {
  const isAnchor = href.startsWith('#');

  return (
    <article className={`service-cta-card ${featured ? 'service-cta-card--featured' : ''}`}>
      <div className="service-cta-card__bg-wrap" aria-hidden="true">
        <div
          className="service-cta-card__bg"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="service-cta-card__scrim" />
      </div>

      {tag && <span className="service-cta-card__tag">{tag}</span>}

      <div className="service-cta-card__content">
        <h3 className="service-cta-card__title">{title}</h3>
        <p className="service-cta-card__desc">{description}</p>

        <div className="service-cta-card__actions">
          {isAnchor ? (
            <a href={href} className="service-cta-card__btn">
              {buttonText}
            </a>
          ) : (
            <Link to={href} className="service-cta-card__btn">
              {buttonText}
            </Link>
          )}

          {detailPath && (
            <Link to={detailPath} className="service-cta-card__link">
              <span>Learn More</span>
              <span className="service-cta-card__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
