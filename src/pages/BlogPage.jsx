import { Link } from 'react-router-dom';
import Header from '../components/Header';
import PageBanner from '../components/PageBanner';
import Footer from '../components/Footer';
import { PhoneCallIcon } from '../components/Icons';
import './BlogPage.css';

const GUIDES = [
  {
    tag: 'Rug Care',
    readTime: '4 min read • AJ Green Team Experts',
    title: 'How to Care for Delicate Oriental, Wool & Antique Area Rugs',
    excerpt:
      'From routine rotation and fringe protection to why hand-washing beats harsh surface shampoos—learn how to protect heirloom fibers and vibrant natural dyes for decades.',
    image: '/uploads/2025/12/img-rug-wash.jpg',
    to: '/rug-cleaning-repair',
    cta: 'Explore Rug Cleaning & Repair',
  },
  {
    tag: 'Carpet Health',
    readTime: '3 min read • AJ Green Team Experts',
    title: 'Why Hot Water Extraction Removes Up to 98% of Hidden Allergens',
    excerpt:
      'Store-bought machines leave sticky soap residue that attracts dirt faster. Discover how truck-mounted steam extraction deep-cleans carpet fibers while staying 100% eco-friendly.',
    image: '/uploads/2025/12/Carpet-Cleaning-1.jpg',
    to: '/carpet-cleaning',
    cta: 'Explore Carpet Cleaning',
  },
  {
    tag: 'Upholstery & Commercial',
    readTime: '4 min read • AJ Green Team Experts',
    title: 'Protecting Sofas, Cushions & High-Traffic Office Carpets Year-Round',
    excerpt:
      'Accidental spills, pet odors, and daily foot traffic wear down fabric fast. See how tailored low-moisture fabric care and scheduled maintenance extend furniture and carpet life.',
    image: '/uploads/2025/12/Servicemaster.030.jpg',
    to: '/upholstery-cleaning',
    cta: 'Explore Upholstery Cleaning',
  },
];

export default function BlogPage() {
  return (
    <div className="inner-page">
      <Header />
      <main>
        <PageBanner title="Blog" />

        <section className="blog-page__wrap">
          <div className="blog-page__inner">
            <div className="ip-header-center">
              <span className="ip-eyebrow">Expert Tips &amp; Cleaning Guides</span>
              <h2 className="ip-heading">
                Care Insights from <span className="ip-heading-accent">AJ Green Team</span>
              </h2>
              <span className="ip-accent-bar" aria-hidden="true" />
              <p className="ip-lead">
                Practical advice backed by 10+ years of hands-on rug, carpet, upholstery, and
                commercial cleaning experience in Philadelphia.
              </p>
            </div>

            <div className="blog-grid">
              {GUIDES.map((post) => (
                <article key={post.title} className="blog-card">
                  <div className="blog-card__media">
                    <img src={post.image} alt={post.title} loading="lazy" />
                    <span className="blog-card__tag">{post.tag}</span>
                  </div>
                  <div className="blog-card__body">
                    <span className="blog-card__meta">{post.readTime}</span>
                    <h3 className="blog-card__title">{post.title}</h3>
                    <p className="blog-card__excerpt">{post.excerpt}</p>
                    <Link to={post.to} className="blog-card__link">
                      <span>{post.cta}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="blog-page__cta">
              <div className="ip-cta-card">
                <div className="ip-cta-card__grid">
                  <div>
                    <span className="ip-cta-card__eyebrow">Have a Tough Stain or Question?</span>
                    <h2 className="ip-cta-card__title">
                      Ask Our Philadelphia Cleaning Specialists Directly
                    </h2>
                    <p className="ip-cta-card__text" style={{ marginBottom: 0 }}>
                      We offer free 24/7 advice, transparent onsite quotes, and same-day emergency
                      cleaning when spills happen.
                    </p>
                  </div>

                  <div className="ip-cta-card__actions ip-cta-card__actions--end">
                    <a href="tel:(267) 978-0263" className="ip-cta-btn ip-cta-btn--primary">
                      <PhoneCallIcon size={17} />
                      <span>Call (267) 978-0263</span>
                    </a>
                    <Link to="/contact" className="ip-cta-btn ip-cta-btn--ghost">
                      <span>Contact Us</span>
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
