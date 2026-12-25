import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Layout from './components/Layout';
import CartDrawer from './components/CartDrawer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import SearchPage from './pages/SearchPage';
import WishlistPage from './pages/WishlistPage';
import OrdersPage from './pages/OrdersPage';
import CheckoutPage from './pages/CheckoutPage';
import NotFoundPage from './pages/NotFoundPage';
import { NEW_ARRIVALS } from './data/siteData';
import './App.css';

const EASE = [0.22, 1, 0.36, 1];
const NEW_ARRIVAL_IDS = new Set(NEW_ARRIVALS.map((item) => item.id));

export default function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [wishlist, setWishlist] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [recentlyAdded, setRecentlyAdded] = useState(null);
  const [toast, setToast] = useState('');

  const toastTimerRef = useRef(null);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setPathname(to);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2400);
  };

  const toggleWishlist = (id, name) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? `Removed ${name} from wishlist` : `Saved ${name} to wishlist`);
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleQuickAdd = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          ...product,
          quantity: 1,
          tag: NEW_ARRIVAL_IDS.has(product.id) ? 'New' : '',
        },
      ];
    });
    setRecentlyAdded(product.id);
    showToast(`Added ${product.name} to your cart`);
    setTimeout(() => {
      setRecentlyAdded((current) => (current === product.id ? null : current));
    }, 1100);
  };

  const handleUpdateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleContinueShopping = () => {
    setCartOpen(false);
    if (window.location.pathname !== '/') {
      navigate('/');
    }
    setTimeout(() => {
      const el = document.querySelector('#best-sellers');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleCheckout = () => {
    setCartOpen(false);
    navigate('/checkout');
  };

  const handleOrderComplete = (newOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const isHome = pathname === '/' || pathname === '';
  const isShop = pathname === '/shop';
  const isSearch = pathname === '/search';
  const isWishlist = pathname === '/wishlist';
  const isOrders = pathname === '/orders';
  const isCheckout = pathname === '/checkout';

  return (
    <MotionConfig reducedMotion="user">
      <Layout
        wishlistCount={wishlist.length}
        cartCount={cartCount}
        toast={toast}
        onNavigate={navigate}
        onOpenCart={() => setCartOpen(true)}
      >
        <AnimatePresence mode="wait">
          {isHome ? (
            <motion.div
              key="home-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <HomePage
                wishlist={wishlist}
                recentlyAdded={recentlyAdded}
                onToggleWishlist={toggleWishlist}
                onQuickAdd={handleQuickAdd}
              />
            </motion.div>
          ) : isShop ? (
            <motion.div
              key="shop-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <ShopPage
                wishlist={wishlist}
                recentlyAdded={recentlyAdded}
                onToggleWishlist={toggleWishlist}
                onQuickAdd={handleQuickAdd}
              />
            </motion.div>
          ) : isSearch ? (
            <motion.div
              key="search-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <SearchPage
                wishlist={wishlist}
                recentlyAdded={recentlyAdded}
                onToggleWishlist={toggleWishlist}
                onQuickAdd={handleQuickAdd}
                onExploreShop={() => navigate('/shop')}
              />
            </motion.div>
          ) : isWishlist ? (
            <motion.div
              key="wishlist-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <WishlistPage
                wishlist={wishlist}
                recentlyAdded={recentlyAdded}
                onToggleWishlist={toggleWishlist}
                onQuickAdd={handleQuickAdd}
                onStartShopping={() => navigate('/shop')}
              />
            </motion.div>
          ) : isCheckout ? (
            <motion.div
              key="checkout-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <CheckoutPage
                cartItems={cartItems}
                onOrderComplete={handleOrderComplete}
                onNavigate={navigate}
                onShowToast={showToast}
              />
            </motion.div>
          ) : isOrders ? (
            <motion.div
              key="orders-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <OrdersPage
                orders={orders}
                wishlist={wishlist}
                recentlyAdded={recentlyAdded}
                onToggleWishlist={toggleWishlist}
                onQuickAdd={handleQuickAdd}
                onStartShopping={handleContinueShopping}
              />
            </motion.div>
          ) : (
            <motion.div
              key="not-found-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <NotFoundPage
                wishlist={wishlist}
                recentlyAdded={recentlyAdded}
                onToggleWishlist={toggleWishlist}
                onQuickAdd={handleQuickAdd}
                onGoHome={() => navigate('/')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </Layout>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        wishlist={wishlist}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onToggleWishlist={toggleWishlist}
        onContinueShopping={handleContinueShopping}
        onCheckout={handleCheckout}
      />
    </MotionConfig>
  );
}
