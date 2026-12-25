import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

function getVisibleCount(width) {
  if (width <= 520) return 1;
  if (width <= 768) return 2;
  if (width <= 1080) return 3;
  return 4;
}

export default function ProductCarousel({
  id,
  title,
  products,
  wishlist,
  recentlyAdded,
  onToggleWishlist,
  onQuickAdd,
}) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== 'undefined' ? getVisibleCount(window.innerWidth) : 4
  );

  const maxIndex = Math.max(0, products.length - visibleCount);

  useEffect(() => {
    const onResize = () => {
      const nextCount = getVisibleCount(window.innerWidth);
      setVisibleCount(nextCount);
      setSlideIndex((prev) => Math.min(prev, Math.max(0, products.length - nextCount)));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [products.length]);

  return (
    <section id={id} className="best-sellers-section" aria-labelledby={`${id}-heading`}>
      <motion.div
        className="best-sellers-header"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <h2 id={`${id}-heading`} className="section-heading">
          {title}
        </h2>
        <div className="carousel-controls">
          <motion.button
            type="button"
            className="carousel-arrow"
            onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
            disabled={slideIndex === 0}
            aria-label={`Previous ${title}`}
            whileTap={{ scale: 0.88 }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </motion.button>
          <motion.button
            type="button"
            className="carousel-arrow"
            onClick={() => setSlideIndex((i) => Math.min(maxIndex, i + 1))}
            disabled={slideIndex >= maxIndex}
            aria-label={`Next ${title}`}
            whileTap={{ scale: 0.88 }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </motion.button>
        </div>
      </motion.div>

      <div className="carousel-viewport">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${(slideIndex * 100) / visibleCount}%)` }}
        >
          {products.map((product, index) => {
            const isWishlisted = wishlist.includes(product.id);
            const isAdded = recentlyAdded === product.id;

            return (
              <motion.article
                key={product.id}
                className="product-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: Math.min(index, 3) * 0.08, ease: EASE }}
              >
                <div className="product-image-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    loading="lazy"
                  />
                  <motion.button
                    type="button"
                    className={`wishlist-btn ${isWishlisted ? 'is-active' : ''}`}
                    aria-label={`Save ${product.name} to wishlist`}
                    onClick={() => onToggleWishlist(product.id, product.name)}
                    whileTap={{ scale: 0.82 }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill={isWishlisted ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </motion.button>

                  <motion.button
                    type="button"
                    className={`quick-add-btn ${isAdded ? 'is-added' : ''}`}
                    aria-label={`Quick add ${product.name}`}
                    onClick={() => onQuickAdd(product)}
                    whileTap={{ scale: 0.9 }}
                  >
                    {isAdded ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    )}
                  </motion.button>
                </div>

                <div className="product-meta">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">{product.price}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
