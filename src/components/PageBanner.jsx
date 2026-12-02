import { Link } from 'react-router-dom';

export default function PageBanner({ title, smallTitle = false }) {
  return (
    <section className="inner-banner">
      <div className="inner-banner__content">
        <nav className="inner-banner__breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>

        <p className="inner-banner__eyebrow">
          <Link to="/">AJ Green Team</Link>
        </p>

        <h1
          className={`inner-banner__page-title ${
            smallTitle ? 'inner-banner__page-title--sm' : ''
          }`}
        >
          {title}
        </h1>

        <span className="inner-banner__accent-bar" aria-hidden="true" />
      </div>
    </section>
  );
}
