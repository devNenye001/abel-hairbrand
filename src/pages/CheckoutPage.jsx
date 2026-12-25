import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import OrderStatusTracker from '../components/OrderStatusTracker';
import './CheckoutPage.css';

const EASE = [0.22, 1, 0.36, 1];

const DELIVERY_OPTIONS = [
  { id: 'standard', label: 'Standard Nationwide Delivery', eta: '2–4 business days', fee: 5000 },
  { id: 'express', label: 'Express Doorstep Delivery', eta: 'Next business day', fee: 12000 },
  { id: 'intl', label: 'Worldwide International Shipping', eta: '5–7 business days', fee: 35000 },
];

const PAYMENT_STAGES = [
  { title: 'Connecting to secure gateway', subtitle: 'Encrypting your payment details...' },
  { title: 'Verifying transaction', subtitle: 'Confirming authorization with your bank...' },
  { title: 'Payment approved!', subtitle: 'Preparing your complimentary Abel Hairbox...' },
];

function parseNaira(priceStr) {
  const num = Number(String(priceStr).replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) ? num : 0;
}

function formatNaira(amount) {
  return `N${amount.toLocaleString('en-NG')}`;
}

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
}

export default function CheckoutPage({
  cartItems,
  onOrderComplete,
  onNavigate,
  onShowToast,
}) {
  const [phase, setPhase] = useState('form'); // 'form' | 'processing' | 'confirmed'
  const [paymentStageIdx, setPaymentStageIdx] = useState(0);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // Customer & shipping form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('Nigeria');
  const [deliveryId, setDeliveryId] = useState('standard');

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'transfer' | 'instant'
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Promo code
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const selectedDelivery =
    DELIVERY_OPTIONS.find((opt) => opt.id === deliveryId) || DELIVERY_OPTIONS[0];

  const subtotal = cartItems.reduce(
    (sum, item) => sum + parseNaira(item.price) * item.quantity,
    0
  );
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const grandTotal = Math.max(0, subtotal - discount + selectedDelivery.fee);

  const handleFillDemo = () => {
    setFullName('Chidinma Okafor');
    setEmail('chidinma@example.com');
    setPhone('+234 809 555 0142');
    setAddress('14 Admiralty Way, Lekki Phase 1');
    setCity('Lagos');
    setCountry('Nigeria');
    setCardName('Chidinma Okafor');
    setCardNumber('4532 8821 0943 8910');
    setCardExpiry('08/29');
    setCardCvv('418');
    onShowToast('Demo checkout details filled');
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'ABEL10') {
      setPromoApplied(true);
      onShowToast('Promo code ABEL10 applied (10% off)');
    } else {
      onShowToast('Try promo code ABEL10 for 10% off');
    }
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    setPhase('processing');
    setPaymentStageIdx(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (phase !== 'processing') return;

    const t1 = setTimeout(() => setPaymentStageIdx(1), 1050);
    const t2 = setTimeout(() => setPaymentStageIdx(2), 2150);
    const t3 = setTimeout(() => {
      const now = new Date();
      const orderNumber = `ABH-${Math.floor(1000 + Math.random() * 9000)}`;
      const dateStr = now.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
      const timeStr = now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      });

      const methodLabel =
        paymentMethod === 'card'
          ? `Card ending in ${cardNumber.replace(/\s/g, '').slice(-4) || '8910'}`
          : paymentMethod === 'transfer'
            ? 'Bank Transfer'
            : 'Paystack Instant Pay';

      const newOrder = {
        id: `#${orderNumber}`,
        date: dateStr,
        time: timeStr,
        status: 'Processing',
        activeStep: 1,
        customerName: fullName || 'Valued Customer',
        email: email || 'customer@abelhairbrand.com',
        shippingAddress: `${address || '14 Admiralty Way'}, ${city || 'Lagos'}, ${country}`,
        deliveryLabel: selectedDelivery.label,
        paymentLabel: methodLabel,
        subtotal,
        discount,
        deliveryFee: selectedDelivery.fee,
        totalAmount: grandTotal,
        totalFormatted: formatNaira(grandTotal),
        items: cartItems.map((item) => ({ ...item })),
      };

      setConfirmedOrder(newOrder);
      onOrderComplete(newOrder);
      setPhase('confirmed');
    }, 3150);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [phase]);

  if (phase === 'form' && cartItems.length === 0) {
    return (
      <section className="checkout-empty">
        <h1 className="checkout-title">Checkout</h1>
        <p className="checkout-empty-note">
          Your cart is currently empty. Add a wig before checking out.
        </p>
        <button
          type="button"
          className="primary-pill-btn"
          onClick={() => onNavigate('/')}
        >
          Explore Wigs
        </button>
      </section>
    );
  }

  return (
    <div className="checkout-page">
      <AnimatePresence mode="wait">
        {/* STAGE 1: CHECKOUT FORM */}
        {phase === 'form' && (
          <motion.section
            key="checkout-form"
            className="checkout-container"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="checkout-top-bar">
              <div>
                <h1 className="checkout-title">Secure Checkout</h1>
                <p className="checkout-subtitle">
                  Complete your details below — every order includes our complimentary
                  signature hairbox.
                </p>
              </div>
              <button
                type="button"
                className="demo-fill-btn"
                onClick={handleFillDemo}
              >
                Fill demo details
              </button>
            </div>

            <div className="checkout-grid">
              {/* Left Column: Form */}
              <form className="checkout-form" onSubmit={handleSubmitOrder}>
                {/* Contact */}
                <div className="checkout-card">
                  <h2 className="checkout-section-title">1. Contact Information</h2>
                  <div className="form-grid-2">
                    <label className="field-group field-full">
                      <span>Full Name</span>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Chidinma Okafor"
                      />
                    </label>
                    <label className="field-group">
                      <span>Email Address</span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                      />
                    </label>
                    <label className="field-group">
                      <span>Phone Number</span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 800 000 0000"
                      />
                    </label>
                  </div>
                </div>

                {/* Delivery */}
                <div className="checkout-card">
                  <h2 className="checkout-section-title">2. Delivery Details</h2>
                  <div className="form-grid-2">
                    <label className="field-group field-full">
                      <span>Street Address</span>
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House number, street, apartment"
                      />
                    </label>
                    <label className="field-group">
                      <span>City / State</span>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Lagos"
                      />
                    </label>
                    <label className="field-group">
                      <span>Country</span>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                      >
                        <option value="Nigeria">Nigeria</option>
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Canada">Canada</option>
                        <option value="France">France</option>
                      </select>
                    </label>
                  </div>

                  <div className="delivery-options">
                    {DELIVERY_OPTIONS.map((option) => (
                      <label
                        key={option.id}
                        className={`delivery-option-card ${deliveryId === option.id ? 'is-selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="delivery"
                          value={option.id}
                          checked={deliveryId === option.id}
                          onChange={() => setDeliveryId(option.id)}
                        />
                        <div className="delivery-option-text">
                          <span className="delivery-option-name">{option.label}</span>
                          <span className="delivery-option-eta">{option.eta}</span>
                        </div>
                        <span className="delivery-option-fee">
                          {formatNaira(option.fee)}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Payment */}
                <div className="checkout-card">
                  <div className="payment-header-row">
                    <h2 className="checkout-section-title">3. Payment Method</h2>
                    <span className="sandbox-pill">Simulated Payment</span>
                  </div>

                  <div className="payment-tabs" role="tablist">
                    {[
                      {
                        id: 'card',
                        label: 'Card',
                        icon: (
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect x="2" y="5" width="20" height="14" rx="2.5" />
                            <line x1="2" y1="10" x2="22" y2="10" />
                          </svg>
                        ),
                      },
                      {
                        id: 'transfer',
                        label: 'Bank Transfer',
                        icon: (
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                            <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                            <path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z" />
                          </svg>
                        ),
                      },
                      {
                        id: 'instant',
                        label: 'Instant Pay',
                        icon: (
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <line x1="12" y1="2" x2="12" y2="22" />
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                          </svg>
                        ),
                      },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={paymentMethod === tab.id}
                        className={`payment-tab-btn ${paymentMethod === tab.id ? 'is-active' : ''}`}
                        onClick={() => setPaymentMethod(tab.id)}
                      >
                        <span className="payment-tab-icon">{tab.icon}</span>
                        <span>{tab.label}</span>
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="form-grid-2">
                      <label className="field-group field-full">
                        <span>Cardholder Name</span>
                        <input
                          type="text"
                          required
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          placeholder="Name on card"
                        />
                      </label>
                      <label className="field-group field-full">
                        <span>Card Number</span>
                        <input
                          type="text"
                          required
                          inputMode="numeric"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                          placeholder="4532 8821 0943 8910"
                        />
                      </label>
                      <label className="field-group">
                        <span>Expiry Date</span>
                        <input
                          type="text"
                          required
                          inputMode="numeric"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                          placeholder="MM/YY"
                        />
                      </label>
                      <label className="field-group">
                        <span>CVV</span>
                        <input
                          type="password"
                          required
                          maxLength={4}
                          inputMode="numeric"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                          placeholder="123"
                        />
                      </label>
                    </div>
                  )}

                  {paymentMethod === 'transfer' && (
                    <div className="payment-info-box">
                      <p className="payment-info-title">Abel Hairbrand Account (Demo)</p>
                      <div className="transfer-row">
                        <span>Bank:</span>
                        <strong>GTBank Nigeria</strong>
                      </div>
                      <div className="transfer-row">
                        <span>Account Number:</span>
                        <strong>0482 9104 77</strong>
                      </div>
                      <div className="transfer-row">
                        <span>Account Name:</span>
                        <strong>Abel Hairbrand Studio</strong>
                      </div>
                      <p className="payment-info-hint">
                        Click the pay button below to simulate instant transfer verification.
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'instant' && (
                    <div className="payment-info-box">
                      <p className="payment-info-title">One-Tap Paystack Simulation</p>
                      <p className="payment-info-hint">
                        Your order of <strong>{formatNaira(grandTotal)}</strong> will be
                        authorized instantly via simulated express checkout.
                      </p>
                    </div>
                  )}
                </div>

                <motion.button
                  type="submit"
                  className="primary-pill-btn checkout-pay-btn"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span>Pay {formatNaira(grandTotal)} Securely</span>
                </motion.button>
              </form>

              {/* Right Column: Order Summary */}
              <aside className="checkout-summary-col">
                <div className="checkout-summary-card">
                  <h2 className="checkout-section-title">Order Summary</h2>

                  <div className="summary-items-list">
                    {cartItems.map((item) => (
                      <div key={item.id} className="summary-item-row">
                        <div className="summary-thumb-wrap">
                          <img src={item.image} alt={item.name} className="summary-thumb" />
                          <span className="summary-qty-badge">{item.quantity}</span>
                        </div>
                        <div className="summary-item-text">
                          <p className="summary-item-name">{item.name}</p>
                          <p className="summary-item-meta">{item.price} each</p>
                        </div>
                        <span className="summary-item-total">
                          {formatNaira(parseNaira(item.price) * item.quantity)}
                        </span>
                      </div>
                    ))}

                    {/* Complimentary Signature Hairbox */}
                    <div className="summary-freebie-row">
                      <span>Abel Signature Hairbox</span>
                      <span className="freebie-badge">FREE</span>
                    </div>
                  </div>

                  {/* Promo Code */}
                  <form className="promo-form" onSubmit={handleApplyPromo}>
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (try ABEL10)"
                      aria-label="Promo code"
                    />
                    <button type="submit">Apply</button>
                  </form>

                  <div className="summary-totals">
                    <div className="summary-line">
                      <span>Subtotal</span>
                      <span>{formatNaira(subtotal)}</span>
                    </div>
                    {promoApplied && (
                      <div className="summary-line summary-discount">
                        <span>Discount (ABEL10)</span>
                        <span>&minus;{formatNaira(discount)}</span>
                      </div>
                    )}
                    <div className="summary-line">
                      <span>Delivery</span>
                      <span>{formatNaira(selectedDelivery.fee)}</span>
                    </div>
                    <div className="summary-line summary-grand-total">
                      <span>Total</span>
                      <span>{formatNaira(grandTotal)}</span>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </motion.section>
        )}

        {/* STAGE 2: FAKE PAYMENT SIMULATION */}
        {phase === 'processing' && (
          <motion.section
            key="checkout-processing"
            className="payment-sim-stage"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35, ease: EASE }}
            aria-live="polite"
          >
            <div className="payment-sim-card">
              <div className="payment-sim-orb">
                {paymentStageIdx < 2 ? (
                  <motion.div
                    className="payment-spinner-ring"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
                  />
                ) : (
                  <motion.div
                    className="payment-approved-circle"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </motion.div>
                )}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={paymentStageIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE }}
                >
                  <h2 className="payment-sim-title">
                    {PAYMENT_STAGES[paymentStageIdx].title}
                  </h2>
                  <p className="payment-sim-sub">
                    {PAYMENT_STAGES[paymentStageIdx].subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="payment-progress-track">
                <motion.div
                  className="payment-progress-fill"
                  initial={{ width: '12%' }}
                  animate={{
                    width:
                      paymentStageIdx === 0
                        ? '36%'
                        : paymentStageIdx === 1
                          ? '74%'
                          : '100%',
                  }}
                  transition={{ duration: 0.8, ease: EASE }}
                />
              </div>

              <p className="payment-sim-amount">
                Amount: <strong>{formatNaira(grandTotal)}</strong>
              </p>
            </div>
          </motion.section>
        )}

        {/* STAGE 3: ORDER CONFIRMED UI */}
        {phase === 'confirmed' && confirmedOrder && (
          <motion.section
            key="checkout-confirmed"
            className="confirmed-stage"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="confirmed-hero">
              <motion.img
                src="/order-confirmed.png"
                alt="Order confirmed"
                className="confirmed-hero-img"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, ease: EASE }}
              />

              <motion.span
                className="confirmed-pill-tag"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2, ease: EASE }}
              >
                Order Confirmed &middot; {confirmedOrder.id}
              </motion.span>

              <motion.h1
                className="confirmed-title"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.28, ease: EASE }}
              >
                Your order is confirmed
              </motion.h1>

              <motion.p
                className="confirmed-subtitle"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.36, ease: EASE }}
              >
                Thank you, <strong>{confirmedOrder.customerName}</strong>! We&rsquo;ve sent
                a confirmation receipt to {confirmedOrder.email}.
              </motion.p>
            </div>

            {/* 5-Step Illustrated Order Tracker */}
            <div className="confirmed-tracker-card">
              <OrderStatusTracker
                activeStep={confirmedOrder.activeStep}
                orderDate={confirmedOrder.date}
                orderTime={confirmedOrder.time}
              />
            </div>

            {/* Receipt Details */}
            <div className="confirmed-receipt-card">
              <div className="receipt-meta-grid">
                <div>
                  <span className="receipt-label">Shipping To</span>
                  <p className="receipt-value">{confirmedOrder.shippingAddress}</p>
                </div>
                <div>
                  <span className="receipt-label">Delivery Method</span>
                  <p className="receipt-value">{confirmedOrder.deliveryLabel}</p>
                </div>
                <div>
                  <span className="receipt-label">Payment</span>
                  <p className="receipt-value">{confirmedOrder.paymentLabel}</p>
                </div>
              </div>

              <div className="receipt-items">
                {confirmedOrder.items.map((item) => (
                  <div key={item.id} className="receipt-item-row">
                    <img src={item.image} alt={item.name} className="receipt-thumb" />
                    <div className="receipt-item-info">
                      <p className="receipt-item-name">{item.name}</p>
                      <p className="receipt-item-qty">Qty: {item.quantity}</p>
                    </div>
                    <span className="receipt-item-price">
                      {formatNaira(parseNaira(item.price) * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="receipt-total-bar">
                <span>Total Paid (incl. complimentary signature hairbox)</span>
                <strong>{confirmedOrder.totalFormatted}</strong>
              </div>
            </div>

            <div className="confirmed-actions">
              <motion.button
                type="button"
                className="primary-pill-btn"
                onClick={() => onNavigate('/orders')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                View My Orders
              </motion.button>
              <motion.button
                type="button"
                className="secondary-pill-btn"
                onClick={() => onNavigate('/')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Continue Shopping
              </motion.button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
