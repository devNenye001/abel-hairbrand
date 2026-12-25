import { motion } from 'framer-motion';
import ProductCarousel from '../components/ProductCarousel';
import { ALL_PRODUCTS, BEST_SELLERS } from '../data/siteData';
import './CatalogPages.css';

const EASE = [0.22, 1, 0.36, 1];

export default function WishlistPage({
  wishlist,
  recentlyAdded,
  onToggleWishlist,
  onQuickAdd,
  onStartShopping,
}) {
  const savedProducts = ALL_PRODUCTS.filter((item) => wishlist.includes(item.id));

  const handleAddAll = () => {
    savedProducts.forEach((product) => onQuickAdd(product));
  };

  return (
    <div className="catalog-page">
      {savedProducts.length === 0 ? (
        /* Empty Wishlist State */
        <section className="catalog-hero" aria-labelledby="wishlist-heading">
          <motion.h1
            id="wishlist-heading"
            className="catalog-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            Wishlist
          </motion.h1>

          <motion.div
            className="catalog-empty-state"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
          >
            <h2 className="catalog-empty-heading">Your wishlist is empty</h2>
            <p className="catalog-empty-copy">
              Save the wigs you love by tapping the heart icon so you can easily find and
              shop them anytime.
            </p>
            <motion.button
              type="button"
              className="primary-pill-btn"
              onClick={onStartShopping}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Start Shopping
            </motion.button>
          </motion.div>
        </section>
      ) : (
        /* Populated Wishlist State */
        <>
          <section className="catalog-hero" aria-labelledby="wishlist-heading">
            <motion.h1
              id="wishlist-heading"
              className="catalog-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              Wishlist
            </motion.h1>
            <p className="catalog-subtitle">
              Your saved Abel Hairbrand favourites, ready whenever you are.
            </p>
          </section>

          <div className="wishlist-actions-bar">
            <span className="wishlist-count-label">
              {savedProducts.length}{' '}
              {savedProducts.length === 1 ? 'saved wig' : 'saved wigs'}
            </span>
            <motion.button
              type="button"
              className="wishlist-add-all-btn"
              onClick={handleAddAll}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              Add All to Cart
            </motion.button>
          </div>

          <div className="catalog-grid">
            {savedProducts.map((product, index) => {
              const isAdded = recentlyAdded === product.id;
              return (
                <motion.article
                  key={product.id}
                  className="product-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.06, ease: EASE }}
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
                      className="wishlist-btn is-active"
                      aria-label={`Remove ${product.name} from wishlist`}
                      onClick={() => onToggleWishlist(product.id, product.name)}
                      whileTap={{ scale: 0.84 }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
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

      <ProductCarousel
        id="best-sellers"
        title="Best Sellers"
        products={BEST_SELLERS}
        wishlist={wishlist}
        recentlyAdded={recentlyAdded}
        onToggleWishlist={onToggleWishlist}
        onQuickAdd={onQuickAdd}
      />
    </div>
  );
}
