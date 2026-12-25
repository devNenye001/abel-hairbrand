import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ProductCarousel from '../components/ProductCarousel';
import {
  BEST_SELLERS,
  CUSTOMER_VIDEOS,
  FAQS,
  MANNEQUINS,
  MARQUEE_PHRASES,
  NEW_ARRIVALS,
  SHOP_CATEGORIES,
} from '../data/siteData';
import './HomePage.css';

const EASE = [0.22, 1, 0.36, 1];

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="13 6 19 12 13 18" />
    </svg>
  );
}

export default function HomePage({
  wishlist,
  recentlyAdded,
  onToggleWishlist,
  onQuickAdd,
}) {
  const [activeMannequin, setActiveMannequin] = useState(2);
  const [openFaqId, setOpenFaqId] = useState(FAQS[0].id);
  const [mutedVideos, setMutedVideos] = useState(() =>
    Object.fromEntries(CUSTOMER_VIDEOS.map((v) => [v.id, true]))
  );
  const [pausedVideos, setPausedVideos] = useState({});
  const videoRefs = useRef({});

  const totalMannequins = MANNEQUINS.length;
  const getMannequinAt = (offset) =>
    MANNEQUINS[(activeMannequin + offset + totalMannequins) % totalMannequins];

  const handleTogglePlay = (id) => {
    const target = videoRefs.current[id];
    if (!target) return;

    if (!target.paused) {
      target.pause();
      setPausedVideos((prev) => ({ ...prev, [id]: true }));
      return;
    }

    const playPromise = target.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
    setPausedVideos((prev) => ({ ...prev, [id]: false }));
  };

  const handleToggleMute = (id) => {
    const nextMuted = !mutedVideos[id];
    setMutedVideos((prev) => ({ ...prev, [id]: nextMuted }));
    const target = videoRefs.current[id];
    if (target) {
      target.muted = nextMuted;
      if (!nextMuted && target.paused) {
        const playPromise = target.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
        setPausedVideos((prev) => ({ ...prev, [id]: false }));
      }
    }
  };

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="hero-section" aria-labelledby="hero-heading">
        <motion.h1
          id="hero-heading"
          className="hero-heading"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          Hair That Speaks
          <br />
          Before You Do.
        </motion.h1>

        <motion.div
          className="hero-visual-stage"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: EASE }}
        >
          <div className="hero-visual-motion">
            <img
              src="/hero.png"
              alt="Three models wearing luxury Abel Hairbrand wigs"
              className="hero-image"
            />
          </div>
          <div className="hero-fade-bottom" aria-hidden="true" />
        </motion.div>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: EASE }}
        >
          Discover premium hair that brings your beauty,
          <br />
          confidence and elegance to life.
        </motion.p>

        <motion.a
          href="#best-sellers"
          className="primary-pill-btn pill-with-arrow"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38, ease: EASE }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <span>Shop Now</span>
          <ArrowRightIcon />
        </motion.a>
      </section>

      {/* 2. Tilted Marquee Banner */}
      <motion.div
        className="marquee-outer"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="marquee-strip">
          <div className="marquee-track">
            {[0, 1, 2, 3].map((groupIndex) => (
              <div key={groupIndex} className="marquee-group">
                {MARQUEE_PHRASES.map((phrase) => (
                  <span key={`${groupIndex}-${phrase}`} className="marquee-item">
                    <span>{phrase}</span>
                    <span className="marquee-arrow">&rarr;</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 3. Best Sellers Carousel */}
      <ProductCarousel
        id="best-sellers"
        title="Best Sellers"
        products={BEST_SELLERS}
        wishlist={wishlist}
        recentlyAdded={recentlyAdded}
        onToggleWishlist={onToggleWishlist}
        onQuickAdd={onQuickAdd}
      />

      {/* 4. Shop By Category */}
      <section id="categories" className="categories-section" aria-labelledby="categories-heading">
        <motion.h2
          id="categories-heading"
          className="centered-section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          Shop By Category
        </motion.h2>
        <div className="categories-grid">
          {SHOP_CATEGORIES.map((category, index) => (
            <motion.a
              key={category.id}
              href={category.href}
              className="category-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: EASE }}
            >
              <img
                src={category.image}
                alt={category.title}
                className="category-image"
                style={{ objectPosition: category.objectPosition || 'center center' }}
                loading="lazy"
              />
              <div className="category-overlay">
                <span className="category-title">{category.title}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* 5. Under 65k Mannequin Spotlight */}
      <section className="budget-section" aria-labelledby="budget-heading">
        <motion.h2
          id="budget-heading"
          className="centered-section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          Beautiful hair for less
          <br />
          than 65k?
        </motion.h2>

        <motion.div
          className="mannequin-stage"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <button
            type="button"
            className="mannequin-slot slot-far-left"
            onClick={() => setActiveMannequin((i) => (i - 2 + totalMannequins) % totalMannequins)}
            aria-label={`View ${getMannequinAt(-2).name}`}
          >
            <img src={getMannequinAt(-2).image} alt={getMannequinAt(-2).name} />
          </button>

          <button
            type="button"
            className="mannequin-slot slot-near-left"
            onClick={() => setActiveMannequin((i) => (i - 1 + totalMannequins) % totalMannequins)}
            aria-label={`View ${getMannequinAt(-1).name}`}
          >
            <img src={getMannequinAt(-1).image} alt={getMannequinAt(-1).name} />
          </button>

          <div className="mannequin-center-wrap">
            <motion.button
              type="button"
              className="mannequin-nav-btn"
              onClick={() => setActiveMannequin((i) => (i - 1 + totalMannequins) % totalMannequins)}
              aria-label="Previous wig under 65k"
              whileTap={{ scale: 0.85 }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </motion.button>

            <div className="mannequin-slot slot-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={getMannequinAt(0).id}
                  src={getMannequinAt(0).image}
                  alt={getMannequinAt(0).name}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3, ease: EASE }}
                />
              </AnimatePresence>
            </div>

            <motion.button
              type="button"
              className="mannequin-nav-btn"
              onClick={() => setActiveMannequin((i) => (i + 1) % totalMannequins)}
              aria-label="Next wig under 65k"
              whileTap={{ scale: 0.85 }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </motion.button>
          </div>

          <button
            type="button"
            className="mannequin-slot slot-near-right"
            onClick={() => setActiveMannequin((i) => (i + 1) % totalMannequins)}
            aria-label={`View ${getMannequinAt(1).name}`}
          >
            <img src={getMannequinAt(1).image} alt={getMannequinAt(1).name} />
          </button>

          <button
            type="button"
            className="mannequin-slot slot-far-right"
            onClick={() => setActiveMannequin((i) => (i + 2) % totalMannequins)}
            aria-label={`View ${getMannequinAt(2).name}`}
          >
            <img src={getMannequinAt(2).image} alt={getMannequinAt(2).name} />
          </button>
        </motion.div>
      </section>

      {/* 6. About / Founder Section */}
      <section id="about" className="about-section" aria-labelledby="about-heading">
        <div className="about-text-col">
          <motion.div
            className="about-text-inner"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <h2 id="about-heading" className="about-heading">
              Confidence in every strand...
            </h2>
            <p className="about-copy">
              At Abel Hairbrand, we&rsquo;re making it possible for every girlie to enjoy
              beautiful hair without spending a fortune. We believe slaying should be
              accessible, affordable and effortless. From our hands to your doorstep, we
              deliver worldwide so you can enjoy the Abel experience wherever you are.
            </p>
            <p className="about-tagline">All girlies must slay on a budget.</p>
            <motion.p
              className="about-signature"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
            >
              Abiola Abubakri Ayinde
            </motion.p>
          </motion.div>
        </div>

        <motion.div
          className="about-image-col"
          initial={{ opacity: 0, scale: 1.03 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          <img
            src="/owner-pic.jpeg"
            alt="Abiola Abubakri Ayinde, founder of Abel Hairbrand"
            className="about-image"
            loading="lazy"
          />
        </motion.div>
      </section>

      {/* 7. Freebie Section */}
      <section className="freebie-section" aria-labelledby="freebie-heading">
        <div className="freebie-bg-split" aria-hidden="true">
          <img
            src="/freebie-section-left-pic.jpeg"
            alt=""
            className="freebie-bg-img"
            loading="lazy"
          />
          <img
            src="/freebie-section-right-pic.jpeg"
            alt=""
            className="freebie-bg-img"
            loading="lazy"
          />
        </div>
        <div className="freebie-scrim" aria-hidden="true" />
        <motion.div
          className="freebie-content"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <h2 id="freebie-heading" className="freebie-heading">
            A Freebie for your Beauty
          </h2>
          <p className="freebie-subtitle">
            Every purchase comes beautifully packaged in our signature hairbox—
            <br />
            absolutely free!
          </p>
          <motion.a
            href="#new-arrivals"
            className="primary-pill-btn pill-with-arrow"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Shop Now</span>
            <ArrowRightIcon />
          </motion.a>
        </motion.div>
      </section>

      {/* 8. New Arrivals Carousel */}
      <ProductCarousel
        id="new-arrivals"
        title="New Arrivals"
        products={NEW_ARRIVALS}
        wishlist={wishlist}
        recentlyAdded={recentlyAdded}
        onToggleWishlist={onToggleWishlist}
        onQuickAdd={onQuickAdd}
      />

      {/* 9. Loved by our customers (Video Grid) */}
      <section className="customers-section" aria-labelledby="customers-heading">
        <motion.h2
          id="customers-heading"
          className="centered-section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          Loved by our customers.
        </motion.h2>

        <div className="customer-videos-grid">
          {CUSTOMER_VIDEOS.map((item, index) => {
            const isMuted = mutedVideos[item.id] ?? true;
            const isPaused = Boolean(pausedVideos[item.id]);
            return (
              <motion.div
                key={item.id}
                className="video-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: EASE }}
              >
                {item.tiktokId ? (
                  <iframe
                    src={`https://www.tiktok.com/player/v1/${item.tiktokId}?autoplay=1&muted=1&loop=1&controls=1&rel=0&music_info=0&description=0`}
                    title={item.label}
                    className="video-element video-iframe"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : (
                  <>
                    <video
                      ref={(el) => {
                        videoRefs.current[item.id] = el;
                      }}
                      src={item.src}
                      poster={item.poster}
                      autoPlay
                      muted={isMuted}
                      loop
                      playsInline
                      preload="auto"
                      className="video-element"
                      onClick={() => handleTogglePlay(item.id)}
                    />
                    {isPaused && (
                      <button
                        type="button"
                        className="video-play-btn"
                        onClick={() => handleTogglePlay(item.id)}
                        aria-label={`Play ${item.label}`}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <polygon points="8 5 19 12 8 19 8 5" />
                        </svg>
                      </button>
                    )}
                    <button
                      type="button"
                      className="video-mute-btn"
                      onClick={() => handleToggleMute(item.id)}
                      aria-label={isMuted ? `Unmute ${item.label}` : `Mute ${item.label}`}
                    >
                      {isMuted ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                          <line x1="23" y1="9" x2="17" y2="15" />
                          <line x1="17" y1="9" x2="23" y2="15" />
                        </svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                        </svg>
                      )}
                    </button>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="customers-cta-wrap"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <motion.a
            href="https://www.tiktok.com/@abelhairbrand"
            target="_blank"
            rel="noreferrer"
            className="primary-pill-btn pill-with-arrow"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Follow us on TikTok</span>
            <ArrowRightIcon />
          </motion.a>
        </motion.div>
      </section>

      {/* 10. Frequently Asked Questions */}
      <section id="faqs" className="faq-section" aria-labelledby="faq-heading">
        <motion.h2
          id="faq-heading"
          className="centered-section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          Frequently Asked Questions
        </motion.h2>

        <div className="faq-list">
          {FAQS.map((faq, index) => {
            const isOpen = openFaqId === faq.id;
            return (
              <motion.div
                key={faq.id}
                className={`faq-item ${isOpen ? 'is-open' : ''}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: EASE }}
              >
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-symbol" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
