import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FEATURED_SHOP_WIG,
  LOCALES,
  SHOP_SUBMENU_ITEMS,
  SIDEBAR_LINKS,
} from '../data/siteData';

const EASE = [0.22, 1, 0.36, 1];

function LocaleSelector({ selectedLocale, onSelect, className = '' }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const onClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <div className={`locale-selector ${className}`} ref={containerRef}>
      <button
        type="button"
        className="locale-trigger"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((prev) => !prev)}
      >
        <img
          src={selectedLocale.flag}
          alt={`${selectedLocale.country} flag`}
          className="flag-icon"
        />
        <span>{selectedLocale.country}</span>
        <span className="locale-sep">|</span>
        <span className="locale-lang">{selectedLocale.language}</span>
        <svg
          className={`locale-chevron ${open ? 'is-open' : ''}`}
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            className="locale-menu"
            role="listbox"
            aria-label="Select country and language"
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE }}
          >
            {LOCALES.map((locale) => (
              <li key={locale.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={locale.code === selectedLocale.code}
                  className={`locale-option ${locale.code === selectedLocale.code ? 'is-selected' : ''}`}
                  onClick={() => {
                    onSelect(locale);
                    setOpen(false);
                  }}
                >
                  <img src={locale.flag} alt="" className="flag-icon" />
                  <span>{locale.country}</span>
                  <span className="locale-sep">|</span>
                  <span className="locale-lang">{locale.language}</span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Layout({
  children,
  wishlistCount,
  cartCount,
  toast,
  onNavigate,
  onOpenCart,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebarView, setSidebarView] = useState('main');
  const [hoveredWig, setHoveredWig] = useState(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [selectedLocale, setSelectedLocale] = useState(LOCALES[0]);

  const featuredWig = hoveredWig || FEATURED_SHOP_WIG;

  const openDrawer = () => {
    setSidebarView('main');
    setHoveredWig(null);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSidebarView('main');
    setHoveredWig(null);
  };

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    closeDrawer();
    onNavigate('/');
  };

  const handleAnchorLink = (href) => {
    closeDrawer();
    if (window.location.pathname !== '/') {
      onNavigate('/');
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <div className="page-shell">
      {/* Top Promo Banner */}
      <motion.div
        className="announcement-bar"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="20 12 20 22 4 22 4 12" />
          <rect x="2" y="7" width="20" height="5" />
          <line x1="12" y1="22" x2="12" y2="7" />
          <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
          <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
        </svg>
        <span>
          Pretty Hair, Sweet Deals! Enjoy Exclusive Discounts—{' '}
          <a href="#best-sellers" className="announcement-link" onClick={() => handleAnchorLink('#best-sellers')}>
            Shop Now
          </a>
        </span>
      </motion.div>

      {/* Header */}
      <motion.header
        className="site-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
      >
        <div className="header-left">
          <motion.button
            type="button"
            className="icon-btn"
            aria-label="Open navigation menu"
            onClick={openDrawer}
            whileTap={{ scale: 0.92 }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <line x1="3" y1="7" x2="21" y2="7" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="17" x2="21" y2="17" />
            </svg>
          </motion.button>
        </div>

        <div className="header-center">
          <a href="/" className="brand-logo-link" onClick={handleLogoClick} aria-label="Abel Hairbrand Home">
            <img src="/logo (2).png" alt="Abel Hairbrand" className="brand-logo" />
          </a>
        </div>

        <div className="header-right">
          <motion.button
            type="button"
            className="icon-btn header-desktop-only"
            aria-label="Search"
            onClick={() => onNavigate('/search')}
            whileTap={{ scale: 0.9 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7.5" />
              <line x1="20.5" y1="20.5" x2="16.5" y2="16.5" />
            </svg>
          </motion.button>

          <motion.button
            type="button"
            className="icon-btn header-desktop-only"
            aria-label="Wishlist"
            onClick={() => onNavigate('/wishlist')}
            whileTap={{ scale: 0.9 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <AnimatePresence>
              {wishlistCount > 0 && (
                <motion.span
                  key={wishlistCount}
                  className="icon-badge"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                >
                  {wishlistCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            className="icon-btn"
            aria-label="Account and Orders"
            onClick={() => onNavigate('/orders')}
            whileTap={{ scale: 0.9 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M5 20a7 7 0 0 1 14 0" />
            </svg>
          </motion.button>

          <motion.button
            type="button"
            className="icon-btn"
            aria-label="Shopping bag"
            onClick={onOpenCart}
            whileTap={{ scale: 0.9 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8h12l1 12H5L6 8z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  className="icon-badge"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.header>

      {/* Slide-out Navigation Sidebar */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              className="drawer-backdrop"
              onClick={closeDrawer}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />
            <motion.nav
              className={`nav-drawer ${sidebarView === 'shop' ? 'is-submenu' : ''}`}
              aria-label="Main navigation"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.34, ease: EASE }}
            >
              <AnimatePresence mode="wait">
                {sidebarView === 'main' ? (
                  <motion.div
                    key="sidebar-main"
                    style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    <div className="drawer-top-main">
                      <button
                        type="button"
                        className="icon-btn drawer-close-mobile"
                        aria-label="Close menu"
                        onClick={closeDrawer}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>

                      <a href="/" className="drawer-logo-mobile" onClick={handleLogoClick} aria-label="Abel Hairbrand Home">
                        <img src="/logo (2).png" alt="Abel Hairbrand" className="drawer-logo-img" />
                      </a>

                      <div className="drawer-mobile-actions">
                        <button
                          type="button"
                          className="icon-btn"
                          aria-label="Search"
                          onClick={() => {
                            closeDrawer();
                            onNavigate('/search');
                          }}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="7.5" />
                            <line x1="20.5" y1="20.5" x2="16.5" y2="16.5" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className="icon-btn"
                          aria-label="Account and Orders"
                          onClick={() => {
                            closeDrawer();
                            onNavigate('/orders');
                          }}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M5 20a7 7 0 0 1 14 0" />
                          </svg>
                        </button>
                      </div>

                      <button
                        type="button"
                        className="icon-btn drawer-close-desktop"
                        aria-label="Close menu"
                        onClick={closeDrawer}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>

                    <div className="drawer-body">
                      <ul className="drawer-links">
                        {SIDEBAR_LINKS.map((item, idx) => (
                          <motion.li
                            key={item.label}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.25, delay: 0.04 * idx, ease: EASE }}
                          >
                            {item.hasSubmenu ? (
                              <button
                                type="button"
                                className="drawer-link-row"
                                onClick={() => setSidebarView('shop')}
                              >
                                <span>{item.label}</span>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                              </button>
                            ) : item.label === 'Wishlist' ? (
                              <button
                                type="button"
                                className="drawer-link-row"
                                onClick={() => {
                                  closeDrawer();
                                  onNavigate('/wishlist');
                                }}
                              >
                                <span>{item.label}</span>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                              </button>
                            ) : item.label === 'Cart' ? (
                              <button
                                type="button"
                                className="drawer-link-row"
                                onClick={() => {
                                  closeDrawer();
                                  onOpenCart();
                                }}
                              >
                                <span>{item.label}</span>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                              </button>
                            ) : (
                              <a
                                href={item.href}
                                className="drawer-link-row"
                                onClick={() => handleAnchorLink(item.href)}
                              >
                                <span>{item.label}</span>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                              </a>
                            )}
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="drawer-footer">
                      <LocaleSelector
                        selectedLocale={selectedLocale}
                        onSelect={setSelectedLocale}
                      />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="sidebar-shop"
                    style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.22, ease: EASE }}
                  >
                    <div className="drawer-top-submenu">
                      <button
                        type="button"
                        className="drawer-back-btn"
                        onClick={() => {
                          setSidebarView('main');
                          setHoveredWig(null);
                        }}
                        aria-label="Back to main menu"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polyline points="15 18 9 12 15 6" />
                        </svg>
                        <span className="drawer-back-label-desktop">Shop</span>
                      </button>

                      <span className="drawer-submenu-title-mobile">Shop</span>

                      <button
                        type="button"
                        className="icon-btn"
                        aria-label="Close menu"
                        onClick={closeDrawer}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>

                    <div className="drawer-submenu-content">
                      <div className="drawer-submenu-links-col">
                        <ul className="drawer-submenu-links">
                          {SHOP_SUBMENU_ITEMS.map((wig, idx) => (
                            <motion.li
                              key={wig.label}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.24, delay: 0.04 * idx, ease: EASE }}
                            >
                              <a
                                href={wig.href}
                                className="drawer-submenu-link"
                                onMouseEnter={() => setHoveredWig(wig)}
                                onMouseLeave={() => setHoveredWig(null)}
                                onClick={() => handleAnchorLink(wig.href)}
                              >
                                {wig.label}
                              </a>
                            </motion.li>
                          ))}
                        </ul>
                        <a
                          href="/shop"
                          className="drawer-shop-all"
                          onClick={(e) => {
                            e.preventDefault();
                            closeDrawer();
                            onNavigate('/shop');
                          }}
                        >
                          Shop all Wigs
                        </a>
                      </div>

                      <a
                        href="#best-sellers"
                        className="drawer-featured-card"
                        onClick={() => handleAnchorLink('#best-sellers')}
                      >
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={featuredWig.image}
                            src={featuredWig.image}
                            alt={featuredWig.label}
                            className="drawer-featured-img"
                            initial={{ opacity: 0.65, scale: 1.03 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0.65 }}
                            transition={{ duration: 0.25, ease: EASE }}
                          />
                        </AnimatePresence>
                        <div className="drawer-featured-overlay">
                          <p className="drawer-featured-name">{featuredWig.label}</p>
                          <p className="drawer-featured-price">{featuredWig.price}</p>
                        </div>
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* Page Content */}
      <main>{children}</main>

      {/* Footer */}
      <motion.footer
        id="footer"
        className="site-footer"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: EASE }}
      >
        <div className="footer-divider-wrap">
          <hr className="footer-divider" />
        </div>

        <div className="footer-main">
          <div>
            <h3 className="footer-col-title">Shop</h3>
            <ul className="footer-links">
              <li><a href="#new-arrivals" onClick={() => handleAnchorLink('#new-arrivals')}>New Arrivals</a></li>
              <li><a href="#best-sellers" onClick={() => handleAnchorLink('#best-sellers')}>Best Sellers</a></li>
              <li><a href="#categories" onClick={() => handleAnchorLink('#categories')}>Curly Wigs</a></li>
              <li><a href="#categories" onClick={() => handleAnchorLink('#categories')}>Closure &amp; Frontal Wigs</a></li>
              <li><a href="#categories" onClick={() => handleAnchorLink('#categories')}>Bob Wigs</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Discover</h3>
            <ul className="footer-links">
              <li><a href="#footer">Contact Us</a></li>
              <li><a href="#about" onClick={() => handleAnchorLink('#about')}>Wig Care Guides</a></li>
              <li><a href="#faqs" onClick={() => handleAnchorLink('#faqs')}>FAQs</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Legal</h3>
            <ul className="footer-links">
              <li><a href="#footer">Privacy Policy</a></li>
              <li><a href="#footer">Shipping &amp; Returns</a></li>
              <li><a href="#footer">Terms &amp; Conditions</a></li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h3 className="footer-col-title">Good hair days begin here.</h3>
            <p className="newsletter-copy">
              Be the first to know about new arrivals, exclusive deals, hair tips and special offers.
            </p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <label className="email-input-wrap">
                <svg className="email-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <polyline points="22 6 12 13 2 6" />
                </svg>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Your email address"
                  aria-label="Your email address"
                  className="email-input"
                />
              </label>
              <motion.button
                type="submit"
                className="subscribe-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Subscribe
              </motion.button>
            </form>
            <AnimatePresence>
              {subscribed && (
                <motion.p
                  className="subscribe-feedback"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  Thanks for subscribing to Abel Hairbrand!
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="footer-bottom-wrap">
          <div className="footer-bottom">
            <LocaleSelector
              selectedLocale={selectedLocale}
              onSelect={setSelectedLocale}
            />

            <p className="copyright-text">
              &copy; 2026 AbelHairbrand. All rights reserved.
            </p>

            <div className="social-links">
              <a href="#footer" className="social-circle" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@abelhairbrand"
                target="_blank"
                rel="noreferrer"
                className="social-circle"
                aria-label="TikTok"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
              <a href="#footer" className="social-circle" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </motion.footer>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast-banner"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
