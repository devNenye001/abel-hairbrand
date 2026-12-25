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
      <section className="catalog-hero catalog-hero-compact" aria-labelledby="shop-heading">
        <motion.h1
          id="shop-heading"
          className="catalog-title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          Shop
        </motion.h1>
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

      <div className="shop-grid">
        {filteredProducts.map((product, index) => {
          const isWishlisted = wishlist.includes(product.id);
          const isAdded = recentlyAdded === product.id;

          return (
            <motion.article
              key={product.id}
              className="shop-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(index, 7) * 0.05, ease: EASE }}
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
                  className={`shop-add-pill ${isAdded ? 'is-added' : ''}`}
                  onClick={() => onQuickAdd(product)}
                  whileTap={{ scale: 0.95 }}
                >
                  {isAdded ? 'Added ✓' : 'Add to Cart'}
                </motion.button>
              </div>

              <div className="shop-card-meta">
                <h3 className="shop-card-name">{product.name}</h3>
                <p className="shop-card-price">{product.price}</p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
