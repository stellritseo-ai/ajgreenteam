import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BookOpenIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CloseIcon,
  EmailIcon,
  HomeIcon,
  ImageGridIcon,
  LocationArrowIcon,
  PhoneCallIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
} from './Icons';
import './Header.css';

const SERVICE_CHILDREN = [
  {
    label: 'Rug Cleaning & Repair',
    desc: 'Deep wash & artisan restoration',
    to: '/rug-cleaning-repair',
  },
  {
    label: 'Carpet Cleaning',
    desc: 'Hot water extraction & stain removal',
    to: '/carpet-cleaning',
  },
  {
    label: 'Upholstery Cleaning',
    desc: 'Sofas, chairs & delicate fabrics',
    to: '/upholstery-cleaning',
  },
  {
    label: 'Commercial Carpet Cleaning',
    desc: 'Offices, retail & flexible hours',
    to: '/commercial-carpet-cleaning',
  },
];

const NAV_ITEMS = [
  { label: 'About Us', to: '/about-us', icon: ShieldCheckIcon },
  {
    label: 'Services',
    to: '/services',
    icon: SparklesIcon,
    children: SERVICE_CHILDREN,
  },
  { label: 'Gallery', to: '/gallery', icon: ImageGridIcon },
  { label: 'Blog', to: '/blog', icon: BookOpenIcon },
  { label: 'Contact', to: '/contact', icon: PhoneCallIcon },
];

const MOBILE_NAV_ITEMS = [{ label: 'Home', to: '/', icon: HomeIcon }, ...NAV_ITEMS];

const SERVICE_PATHS = new Set(['/services', ...SERVICE_CHILDREN.map((c) => c.to)]);

export default function Header() {
  const location = useLocation();
  const dialogRef = useRef(null);
  const sheetRef = useRef(null);
  const closeTimerRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0, active: false });

  const [drawerState, setDrawerState] = useState('closed'); // 'closed' | 'opening' | 'open' | 'closing'
  const [servicesExpanded, setServicesExpanded] = useState(() =>
    SERVICE_PATHS.has(location.pathname)
  );
  const [scrolled, setScrolled] = useState(false);

  const isDrawerVisible = drawerState === 'opening' || drawerState === 'open';

  // State-aware scrolled glass header
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scroll while drawer dialog is open
  useEffect(() => {
    if (drawerState === 'closed') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [drawerState]);

  const finishClose = useCallback(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setDrawerState('closed');
  }, []);

  const closeDrawer = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog?.open) {
      setDrawerState('closed');
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      finishClose();
      return;
    }

    setDrawerState('closing');
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(finishClose, 300);
  }, [finishClose]);

  const openDrawer = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (!dialog.open) {
      dialog.showModal();
    }
    setDrawerState('opening');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setDrawerState('open');
      });
    });
  }, []);

  // Keep Services accordion synced & close drawer on route change
  useEffect(() => {
    if (SERVICE_PATHS.has(location.pathname)) {
      setServicesExpanded(true);
    }
    finishClose();
  }, [location.pathname, finishClose]);

  // Auto-close drawer if viewport resizes above tablet/mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1025px)');
    const onChange = (e) => {
      if (e.matches) finishClose();
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [finishClose]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleDialogClick = (e) => {
    // Light-dismiss when tapping outside the drawer sheet
    if (sheetRef.current && !sheetRef.current.contains(e.target)) {
      closeDrawer();
    }
  };

  const handleDialogCancel = (e) => {
    if (e.cancelable) {
      e.preventDefault();
      closeDrawer();
    } else {
      setDrawerState('closed');
    }
  };

  // Swipe right to dismiss on touch devices
  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, active: true };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current.active) return;
    const touch = e.changedTouches[0];
    touchStartRef.current.active = false;
    if (!touch) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = Math.abs(touch.clientY - touchStartRef.current.y);
    if (dx > 64 && dy < 72) {
      closeDrawer();
    }
  };

  const isCurrent = (path) => location.pathname === path;

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      {/* Refined Top Utility Bar (Desktop) */}
      <div className="site-header__topbar">
        <div className="site-header__topbar-inner">
          <div className="site-header__topbar-group">
            <span className="site-header__topbar-item">
              <span className="site-header__status-dot" aria-hidden="true" />
              24/7 Emergency Service Available
            </span>
            <span className="site-header__topbar-divider" aria-hidden="true" />
            <span className="site-header__topbar-item">
              Serving Philadelphia &amp; Surrounding Areas (40-Mile Radius)
            </span>
          </div>

          <div className="site-header__topbar-group">
            <span className="site-header__topbar-item">
              <a href="mailto:Ajgreenteaminfo@gmail.com">Ajgreenteaminfo@gmail.com</a>
            </span>
            <span className="site-header__topbar-divider" aria-hidden="true" />
            <span className="site-header__topbar-item">Free Estimates 24/7</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="site-header__inner">
        <div className="site-header__logo-wrap">
          <Link to="/" className="site-header__logo-link" aria-label="AJ Green Team Home">
            <img
              src="/uploads/2024/11/AJ-Logo-3-1.png"
              alt="AJ Green Team"
              className="site-header__logo"
              width="869"
              height="606"
              fetchPriority="high"
            />
          </Link>
        </div>

        <div className="site-header__nav-wrap">
          <nav className="site-nav" aria-label="Primary Navigation">
            <ul className="site-nav__list">
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const active =
                  isCurrent(item.to) ||
                  (hasChildren && item.children.some((c) => isCurrent(c.to)));

                return (
                  <li
                    key={item.to}
                    className={`site-nav__item ${
                      hasChildren ? 'site-nav__item--has-dropdown' : ''
                    }`}
                  >
                    <Link
                      to={item.to}
                      className="site-nav__link"
                      aria-current={active ? 'page' : undefined}
                    >
                      <span>{item.label}</span>
                      {hasChildren && <ChevronDownIcon size={13} className="site-nav__chevron" />}
                    </Link>

                    {hasChildren && (
                      <ul className="site-nav__submenu">
                        {item.children.map((child) => (
                          <li key={child.to}>
                            <Link
                              to={child.to}
                              className="site-nav__sublink"
                              aria-current={isCurrent(child.to) ? 'page' : undefined}
                            >
                              <span className="site-nav__sublink-title">{child.label}</span>
                              <span className="site-nav__sublink-desc">{child.desc}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Desktop Direct Phone + Free Quote CTA */}
        <div className="site-header__actions">
          <a
            href="tel:(267) 978-0263"
            className="site-header__phone"
            aria-label="Call AJ Green Team at (267) 978-0263"
          >
            <span className="site-header__phone-icon" aria-hidden="true">
              <PhoneCallIcon size={15} />
            </span>
            <span className="site-header__phone-text">(267) 978-0263</span>
          </a>

          {location.pathname === '/' ? (
            <a href="#form" className="site-header__cta">
              Free Quote
            </a>
          ) : (
            <Link to="/contact" className="site-header__cta">
              Free Quote
            </Link>
          )}
        </div>

        {/* Tablet & Mobile Quick Actions + Animated Hamburger */}
        <div className="site-header__mobile-actions">
          <a
            href="tel:(267) 978-0263"
            className="site-header__mobile-call"
            aria-label="Call AJ Green Team at (267) 978-0263"
          >
            <span className="site-header__mobile-call-icon" aria-hidden="true">
              <PhoneCallIcon size={14} />
            </span>
            <span className="site-header__mobile-call-label">Call Now</span>
            <span className="site-header__mobile-call-num">(267) 978-0263</span>
          </a>

          {location.pathname === '/' ? (
            <a href="#form" className="site-header__mobile-quote">
              Free Quote
            </a>
          ) : (
            <Link to="/contact" className="site-header__mobile-quote">
              Free Quote
            </Link>
          )}

          <button
            type="button"
            className={`site-header__hamburger ${
              isDrawerVisible ? 'site-header__hamburger--active' : ''
            }`}
            aria-label={isDrawerVisible ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isDrawerVisible}
            aria-controls="mobile-nav-drawer"
            onClick={() => (isDrawerVisible ? closeDrawer() : openDrawer())}
          >
            <span className="site-header__hamburger-box" aria-hidden="true">
              <span className="site-header__hamburger-bar site-header__hamburger-bar--top" />
              <span className="site-header__hamburger-bar site-header__hamburger-bar--mid" />
              <span className="site-header__hamburger-bar site-header__hamburger-bar--bot" />
            </span>
          </button>
        </div>
      </div>

      {/* Top-Layer Native <dialog> Luxury Mobile Navigation Drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        className={`mobile-drawer-dialog mobile-drawer-dialog--${drawerState}`}
        aria-label="Mobile Navigation"
        onClick={handleDialogClick}
        onCancel={handleDialogCancel}
      >
        <div
          ref={sheetRef}
          className="mobile-drawer"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Deep-Emerald Branded Drawer Header */}
          <div className="mobile-drawer__head">
            <div className="mobile-drawer__brand">
              <Link
                to="/"
                className="mobile-drawer__logo-link"
                aria-label="AJ Green Team Home"
                onClick={closeDrawer}
              >
                <img
                  src="/uploads/2024/11/AJ-Logo-3-1.png"
                  alt="AJ Green Team"
                  className="mobile-drawer__logo"
                  width="869"
                  height="606"
                />
              </Link>
              <div className="mobile-drawer__brand-meta">
                <span className="mobile-drawer__status">
                  <span className="mobile-drawer__status-dot" aria-hidden="true" />
                  24/7 Service
                </span>
                <span className="mobile-drawer__region">Philadelphia • 40-Mi Radius</span>
              </div>
            </div>

            <button
              type="button"
              className="mobile-drawer__close"
              aria-label="Close navigation menu"
              autoFocus
              onClick={closeDrawer}
            >
              <CloseIcon size={18} />
            </button>
          </div>

          {/* Scrollable Navigation Body */}
          <div className="mobile-drawer__body">
            <nav aria-label="Mobile Primary Navigation">
              <span className="mobile-drawer__section-label">Navigation</span>
              <ul className="mobile-drawer__list">
                {MOBILE_NAV_ITEMS.map((item) => {
                  const IconComponent = item.icon;
                  const hasChildren = Boolean(item.children?.length);
                  const isItemActive = isCurrent(item.to);
                  const isSectionActive =
                    isItemActive || (hasChildren && item.children.some((c) => isCurrent(c.to)));

                  return (
                    <li
                      key={item.to}
                      className={`mobile-drawer__item ${
                        isSectionActive ? 'mobile-drawer__item--active' : ''
                      }`}
                    >
                      <div className="mobile-drawer__row">
                        <Link
                          to={item.to}
                          className="mobile-drawer__link"
                          aria-current={isItemActive ? 'page' : undefined}
                          onClick={closeDrawer}
                        >
                          <span className="mobile-drawer__link-icon" aria-hidden="true">
                            <IconComponent size={17} />
                          </span>
                          <span className="mobile-drawer__link-label">{item.label}</span>
                          {!hasChildren && (
                            <ChevronRightIcon size={15} className="mobile-drawer__link-chevron" />
                          )}
                        </Link>

                        {hasChildren && (
                          <button
                            type="button"
                            className={`mobile-drawer__expand ${
                              servicesExpanded ? 'mobile-drawer__expand--open' : ''
                            }`}
                            aria-label="Toggle Services submenu"
                            aria-expanded={servicesExpanded}
                            aria-controls="mobile-services-submenu"
                            onClick={() => setServicesExpanded((prev) => !prev)}
                          >
                            <ChevronDownIcon size={16} className="mobile-drawer__expand-icon" />
                          </button>
                        )}
                      </div>

                      {hasChildren && (
                        <div
                          id="mobile-services-submenu"
                          className={`mobile-drawer__submenu-wrap ${
                            servicesExpanded ? 'mobile-drawer__submenu-wrap--open' : ''
                          }`}
                        >
                          <div className="mobile-drawer__submenu-inner">
                            <ul className="mobile-drawer__submenu">
                              {item.children.map((child) => {
                                const childActive = isCurrent(child.to);
                                return (
                                  <li key={child.to}>
                                    <Link
                                      to={child.to}
                                      className="mobile-drawer__sublink"
                                      aria-current={childActive ? 'page' : undefined}
                                      onClick={closeDrawer}
                                    >
                                      <span
                                        className="mobile-drawer__sublink-dot"
                                        aria-hidden="true"
                                      />
                                      <span className="mobile-drawer__sublink-copy">
                                        <span className="mobile-drawer__sublink-title">
                                          {child.label}
                                        </span>
                                        <span className="mobile-drawer__sublink-desc">
                                          {child.desc}
                                        </span>
                                      </span>
                                      <ChevronRightIcon
                                        size={14}
                                        className="mobile-drawer__sublink-arrow"
                                      />
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Quick Contact Details Card */}
            <div className="mobile-drawer__contact-card">
              <span className="mobile-drawer__contact-heading">Direct Contact</span>
              <a href="mailto:Ajgreenteaminfo@gmail.com" className="mobile-drawer__contact-row">
                <EmailIcon size={15} />
                <span>Ajgreenteaminfo@gmail.com</span>
              </a>
              <div className="mobile-drawer__contact-row">
                <LocationArrowIcon size={13} />
                <span>10114 Verree Rd, Philadelphia, PA 19116</span>
              </div>
              <div className="mobile-drawer__hours">
                <span>Sun–Fri: 8:00 AM – 5:00 PM</span>
                <span className="mobile-drawer__hours-badge">24/7 Emergency</span>
              </div>
            </div>
          </div>

          {/* Pinned Conversion Footer */}
          <div className="mobile-drawer__footer">
            <a
              href="tel:(267) 978-0263"
              className="mobile-drawer__cta mobile-drawer__cta--primary"
            >
              <PhoneCallIcon size={16} />
              <span>Call (267) 978-0263</span>
            </a>

            {location.pathname === '/' ? (
              <a
                href="#form"
                className="mobile-drawer__cta mobile-drawer__cta--secondary"
                onClick={closeDrawer}
              >
                <span>Get a Free Quote</span>
                <span aria-hidden="true">→</span>
              </a>
            ) : (
              <Link
                to="/contact"
                className="mobile-drawer__cta mobile-drawer__cta--secondary"
                onClick={closeDrawer}
              >
                <span>Get a Free Quote</span>
                <span aria-hidden="true">→</span>
              </Link>
            )}

            <div className="mobile-drawer__trust">
              <span className="mobile-drawer__stars" aria-hidden="true">
                <StarIcon size={12} />
                <StarIcon size={12} />
                <StarIcon size={12} />
                <StarIcon size={12} />
                <StarIcon size={12} />
              </span>
              <span>5.0 Rated • 10+ Years Experience</span>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
