import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

function parseNaira(priceStr) {
  const num = Number(String(priceStr).replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) ? num : 0;
}

function formatNaira(amount) {
  return `N${amount.toLocaleString('en-NG')}`;
}

export default function CartDrawer({
  open,
  onClose,
  items,
  wishlist,
  onUpdateQty,
  onRemoveItem,
  onToggleWishlist,
  onContinueShopping,
  onCheckout,
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce(
    (sum, item) => sum + parseNaira(item.price) * item.quantity,
    0
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="drawer-backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
          <motion.aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: EASE }}
          >
            <div className="cart-drawer-header">
              <h2 className="cart-drawer-title">Cart</h2>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close cart"
                onClick={onClose}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {items.length === 0 ? (
              <motion.div
                className="cart-empty-state"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <img
                  src="/cart-empty.png"
                  alt="Empty shopping basket"
                  className="cart-empty-img"
                />
                <h3 className="cart-empty-heading">
                  Your cart is looking a
                  <br />
                  little empty!
                </h3>
                <p className="cart-empty-copy">
                  Looks like you haven&rsquo;t added anything to your cart yet. Explore our
                  wigs and find something you love.
                </p>
                <motion.button
                  type="button"
                  className="primary-pill-btn cart-cta-btn"
                  onClick={onContinueShopping}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Continue Shopping
                </motion.button>
              </motion.div>
            ) : (
              <>
                <div className="cart-items-list">
                  <AnimatePresence initial={false}>
                    {items.map((item) => {
                      const isWishlisted = wishlist.includes(item.id);
                      return (
                        <motion.div
                          key={item.id}
                          className="cart-item-card"
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 24, height: 0, marginBottom: 0 }}
                          transition={{ duration: 0.25, ease: EASE }}
                        >
                          <div className="cart-item-top">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="cart-item-thumb"
                            />
                            <div className="cart-item-info">
                              {item.tag && <span className="cart-item-tag">{item.tag}</span>}
                              <h3 className="cart-item-name">{item.name}</h3>
                              <p className="cart-item-price">{item.price}</p>
                            </div>
                          </div>

                          <div className="cart-item-actions">
                            <div className="cart-qty-control">
                              <button
                                type="button"
                                className="cart-qty-btn"
                                aria-label={`Decrease quantity of ${item.name}`}
                                onClick={() => onUpdateQty(item.id, -1)}
                              >
                                &minus;
                              </button>
                              <span className="cart-qty-value">{item.quantity}</span>
                              <button
                                type="button"
                                className="cart-qty-btn"
                                aria-label={`Increase quantity of ${item.name}`}
                                onClick={() => onUpdateQty(item.id, 1)}
                              >
                                +
                              </button>
                            </div>

                            <div className="cart-item-icons">
                              <button
                                type="button"
                                className={`cart-action-icon ${isWishlisted ? 'is-active' : ''}`}
                                aria-label={`Save ${item.name} to wishlist`}
                                onClick={() => onToggleWishlist(item.id, item.name)}
                              >
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill={isWishlisted ? 'currentColor' : 'none'}
                                  stroke="currentColor"
                                  strokeWidth="1.7"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                              </button>

                              <button
                                type="button"
                                className="cart-action-icon"
                                aria-label={`Remove ${item.name} from cart`}
                                onClick={() => onRemoveItem(item.id)}
                              >
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.7"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <polyline points="3 6 5 6 21 6" />
                                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                  <path d="M10 11v6" />
                                  <path d="M14 11v6" />
                                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                <div className="cart-summary-footer">
                  <div className="cart-summary-row">
                    <span>Order Summary:</span>
                    <span>
                      {totalQty} {totalQty === 1 ? 'Wig' : 'Wigs'}
                    </span>
                  </div>
                  <div className="cart-summary-row">
                    <span>Delivery:</span>
                    <span>Calculated at checkout</span>
                  </div>
                  <div className="cart-summary-row cart-summary-total">
                    <span>Total:</span>
                    <span>{formatNaira(totalAmount)}</span>
                  </div>

                  <div className="cart-summary-cta">
                    <motion.button
                      type="button"
                      className="primary-pill-btn cart-cta-btn"
                      onClick={onCheckout}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Checkout securely
                    </motion.button>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
