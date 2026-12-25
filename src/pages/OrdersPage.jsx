import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ProductCarousel from '../components/ProductCarousel';
import OrderStatusTracker from '../components/OrderStatusTracker';
import { BEST_SELLERS } from '../data/siteData';
import './OrdersPage.css';

const EASE = [0.22, 1, 0.36, 1];
const STATUS_FILTERS = ['All', 'Processing', 'In Transit', 'Delivered'];

function getStepIndex(status) {
  if (status === 'Delivered') return 4;
  if (status === 'In Transit') return 3;
  return 1;
}

export default function OrdersPage({
  orders,
  wishlist,
  recentlyAdded,
  onToggleWishlist,
  onQuickAdd,
  onStartShopping,
}) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const filteredOrders =
    statusFilter === 'All'
      ? orders
      : orders.filter((order) => order.status === statusFilter);

  return (
    <div className="orders-page">
      {orders.length === 0 ? (
        /* Empty Orders State */
        <section className="orders-empty-hero" aria-labelledby="orders-heading">
          <motion.h1
            id="orders-heading"
            className="orders-main-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            Orders
          </motion.h1>

          <motion.h2
            className="orders-empty-subtitle"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
          >
            No order has been made yet
          </motion.h2>

          <motion.p
            className="orders-empty-copy"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
          >
            Your next hair obsession is waiting for you. Explore our gorgeous wig
            collection and find the perfect match.
          </motion.p>

          <motion.button
            type="button"
            className="primary-pill-btn orders-start-btn"
            onClick={onStartShopping}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: EASE }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Start Shopping
          </motion.button>
        </section>
      ) : (
        /* Populated Orders State */
        <section className="orders-populated-section" aria-labelledby="orders-heading">
          <motion.div
            className="orders-header-block"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <h1 id="orders-heading" className="orders-main-title">
              Orders
            </h1>
            <p className="orders-count-note">
              {orders.length} {orders.length === 1 ? 'order' : 'orders'} placed — every
              wig ships in our complimentary signature hairbox.
            </p>

            <div className="orders-filter-bar" role="tablist" aria-label="Filter orders by status">
              {STATUS_FILTERS.map((status) => (
                <button
                  key={status}
                  type="button"
                  role="tab"
                  aria-selected={statusFilter === status}
                  className={`orders-filter-pill ${statusFilter === status ? 'is-active' : ''}`}
                  onClick={() => setStatusFilter(status)}
                >
                  {status}
                </button>
              ))}
            </div>
          </motion.div>

          {filteredOrders.length === 0 ? (
            <div className="orders-filter-empty">
              <p>No {statusFilter.toLowerCase()} orders right now.</p>
            </div>
          ) : (
            <div className="orders-list">
              {filteredOrders.map((order, idx) => {
                const isExpanded = expandedOrderId === order.id;
                const activeStep = getStepIndex(order.status);
                const statusClass = order.status.toLowerCase().replace(/\s+/g, '-');

                return (
                  <motion.article
                    key={order.id}
                    className="order-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                  >
                    <div className="order-card-header">
                      <div className="order-meta-group">
                        <div className="order-meta-cell">
                          <span className="order-meta-label">Order ID</span>
                          <span className="order-meta-value">{order.id}</span>
                        </div>
                        <div className="order-meta-cell">
                          <span className="order-meta-label">Date Placed</span>
                          <span className="order-meta-value">{order.date}</span>
                        </div>
                        <div className="order-meta-cell">
                          <span className="order-meta-label">Total</span>
                          <span className="order-meta-value order-meta-total">
                            {order.totalFormatted}
                          </span>
                        </div>
                      </div>

                      <span className={`order-status-badge status-${statusClass}`}>
                        {order.status}
                      </span>
                    </div>

                    <div className="order-items-body">
                      {order.items.map((item) => (
                        <div key={`${order.id}-${item.id}`} className="order-item-row">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="order-item-thumb"
                          />
                          <div className="order-item-details">
                            <h3 className="order-item-name">{item.name}</h3>
                            <p className="order-item-sub">
                              Qty: {item.quantity} &middot; {item.price}
                            </p>
                          </div>
                          <motion.button
                            type="button"
                            className="order-buy-again-btn"
                            onClick={() => onQuickAdd(item)}
                            whileTap={{ scale: 0.96 }}
                          >
                            Buy Again
                          </motion.button>
                        </div>
                      ))}
                    </div>

                    <div className="order-card-footer">
                      <span className="order-freebie-note">
                        Includes complimentary Abel Hairbrand signature hairbox
                      </span>
                      <button
                        type="button"
                        className="order-track-toggle"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedOrderId(isExpanded ? null : order.id)
                        }
                      >
                        {isExpanded ? 'Hide Tracking' : 'Track Order'}
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          className="order-tracking-panel"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div className="order-tracking-inner">
                            <OrderStatusTracker
                              activeStep={order.activeStep ?? activeStep}
                              orderDate={order.date}
                              orderTime={order.time || '11:00 AM'}
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Best Sellers Carousel */}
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
