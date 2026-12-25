import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import ProductCarousel from '../components/ProductCarousel';
import { ALL_PRODUCTS, BEST_SELLERS } from '../data/siteData';
import './CatalogPages.css';

const EASE = [0.22, 1, 0.36, 1];
const TRENDING = ['Pink Bob', 'Ginger', 'Straight', 'Burgundy', 'Bundles'];

export default function SearchPage({
  wishlist,
  recentlyAdded,
  onToggleWishlist,
  onQuickAdd,
  onExploreShop,
}) {
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) return [];
    return ALL_PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed) ||
        item.price.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  return (
    <div className="catalog-page">
      <section className="catalog-hero" aria-labelledby="search-heading">
        <motion.h1
          id="search-heading"
          className="catalog-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          Search
        </motion.h1>

        <motion.div
          className="search-bar-wrap"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
        >
          <svg className="search-bar-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7.5" />
            <line x1="20.5" y1="20.5" x2="16.5" y2="16.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search wigs, colors, bundles..."
            aria-label="Search Abel Hairbrand wigs"
            className="search-bar-input"
            autoFocus
          />
          {query && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </motion.div>

        <div className="trending-searches">
          <span className="trending-label">Popular:</span>
          {TRENDING.map((term) => (
            <button
              key={term}
              type="button"
              className="trending-chip"
              onClick={() => setQuery(term)}
            >
              {term}
            </button>
          ))}
        </div>
      </section>

      {!trimmed ? (
        /* Initial Empty Search State */
        <>
          <motion.section
            className="catalog-empty-state"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
          >
            <h2 className="catalog-empty-heading">Start searching for your next look</h2>
            <p className="catalog-empty-copy">
              Type a wig style, color, or texture above — or browse our signature
              collection below.
            </p>
            <motion.button
              type="button"
              className="primary-pill-btn"
              onClick={onExploreShop}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Browse All Wigs
            </motion.button>
          </motion.section>

          <ProductCarousel
            id="best-sellers"
            title="Best Sellers"
            products={BEST_SELLERS}
            wishlist={wishlist}
            recentlyAdded={recentlyAdded}
            onToggleWishlist={onToggleWishlist}
            onQuickAdd={onQuickAdd}
          />
        </>
      ) : results.length === 0 ? (
        /* No Search Results Empty State */
        <>
          <motion.section
            className="catalog-empty-state"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <h2 className="catalog-empty-heading">
              No results found for &ldquo;{query.trim()}&rdquo;
            </h2>
            <p className="catalog-empty-copy">
              We couldn&rsquo;t find a match for that search. Try a different keyword or
              explore our best-selling wigs below.
            </p>
            <motion.button
              type="button"
              className="primary-pill-btn"
              onClick={() => setQuery('')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Clear Search
            </motion.button>
          </motion.section>

          <ProductCarousel
            id="best-sellers"
            title="Best Sellers"
            products={BEST_SELLERS}
            wishlist={wishlist}
            recentlyAdded={recentlyAdded}
            onToggleWishlist={onToggleWishlist}
            onQuickAdd={onQuickAdd}
          />
        </>
      ) : (
        /* Live Search Results */
        <>
          <div className="wishlist-actions-bar">
            <span className="wishlist-count-label">
              Showing {results.length} {results.length === 1 ? 'result' : 'results'} for{' '}
              <strong>&ldquo;{query.trim()}&rdquo;</strong>
            </span>
          </div>

          <div className="catalog-grid">
            {results.map((product, index) => {
              const isWishlisted = wishlist.includes(product.id);
              const isAdded = recentlyAdded === product.id;

              return (
                <motion.article
                  key={product.id}
                  className="product-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.05, ease: EASE }}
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
                      whileTap={{ scale: 0.84 }}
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
        </>
      )}
    </div>
  );
}
