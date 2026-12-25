import { motion } from 'framer-motion';
import ProductCarousel from '../components/ProductCarousel';
import { BEST_SELLERS } from '../data/siteData';

const EASE = [0.22, 1, 0.36, 1];

export default function NotFoundPage({
  wishlist,
  recentlyAdded,
  onToggleWishlist,
  onQuickAdd,
  onGoHome,
}) {
  return (
    <>
      <section className="not-found-hero" aria-labelledby="not-found-heading">
        <motion.h1
          id="not-found-heading"
          className="not-found-title"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          Page not found
        </motion.h1>
        <motion.p
          className="not-found-subtitle"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: EASE }}
        >
          Unfortunately the page you&rsquo;re looking for doesn&rsquo;t seem to exist.
        </motion.p>
        <motion.a
          href="/"
          className="primary-pill-btn"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
        >
          Go Home
        </motion.a>
      </section>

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
  );
}
