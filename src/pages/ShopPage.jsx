import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ALL_PRODUCTS } from '../data/siteData';
import './CatalogPages.css';

const EASE = [0.22, 1, 0.36, 1];
const CATEGORIES = ['All', 'Straight Wigs', 'Bob Wigs', 'Curly & Wavy', 'Bundles', 'Under 65k'];

export default function ShopPage({
  initialCategory = 'All',
  wishlist,
  recentlyAdded,
  onToggleWishlist,
  onQuickAdd,
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    let list = ALL_PRODUCTS;
    if (selectedCategory === 'Under 65k') {
      list = ALL_PRODUCTS.filter((p) => p.priceNum < 65000);
    } else if (selectedCategory !== 'All') {
      list = ALL_PRODUCTS.filter((p) => p.category === selectedCategory);
    }

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceNum - b.priceNum);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceNum - a.priceNum);
    }
    return list;
  }, [selectedCategory, sortBy]);

  return (
    <div className="catalog-page">
      <section className="catalog-hero" aria-labelledby="shop-heading">
        <motion.h1
          id="shop-heading"
          className="catalog-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          Shop All Wigs
        </motion.h1>
        <motion.p
          className="catalog-subtitle"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
        >
          Luxury wigs and bundles crafted for effortless confidence — delivered worldwide
          in our complimentary signature hairbox.
        </motion.p>
      </section>

      <div className="shop-toolbar">
        <div className="filter-pills" role="tablist" aria-label="Filter wigs by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`filter-pill-btn ${selectedCategory === cat ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="shop-sort-wrap">
          <span className="shop-count">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
          </span>
          <select
            className="shop-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort wigs"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="catalog-grid">
        {filteredProducts.map((product, index) => {
          const isWishlisted = wishlist.includes(product.id);
          const isAdded = recentlyAdded === product.id;

          return (
            <motion.article
              key={product.id}
              className="product-card"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: Math.min(index, 7) * 0.05, ease: EASE }}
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
    </div>
  );
}
