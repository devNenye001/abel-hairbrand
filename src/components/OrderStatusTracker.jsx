import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

function StepIcon({ type }) {
  switch (type) {
    case 'placed':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <line x1="9" y1="12" x2="15" y2="12" />
          <line x1="9" y1="16" x2="13" y2="16" />
        </svg>
      );
    case 'accepted':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <polyline points="9 14 11 16 15 12" />
        </svg>
      );
    case 'progress':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      );
    case 'way':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="7" width="11" height="9" rx="1" />
          <path d="M14 10h4l3 3v3h-7v-6z" />
          <circle cx="7.5" cy="18" r="2" />
          <circle cx="17.5" cy="18" r="2" />
          <line x1="1" y1="10" x2="3" y2="10" />
          <line x1="0.5" y1="13" x2="3" y2="13" />
        </svg>
      );
    case 'delivered':
    default:
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="8" width="11" height="8" rx="1" />
          <path d="M14 10h4l3 3v3h-7v-6z" />
          <circle cx="7.5" cy="18" r="2" />
          <circle cx="17.5" cy="18" r="2" />
          <circle cx="6.5" cy="5.5" r="3" />
          <polyline points="5.3 5.5 6.2 6.4 7.8 4.8" />
        </svg>
      );
  }
}

export default function OrderStatusTracker({
  activeStep = 1,
  orderDate = 'Dec 25, 2026',
  orderTime = '11:00 AM',
}) {
  const steps = [
    { key: 'placed', label: 'Order Placed', line1: orderDate, line2: orderTime },
    { key: 'accepted', label: 'Accepted', line1: orderDate, line2: 'Confirmed' },
    { key: 'progress', label: 'In Progress', line1: 'Expected', line2: orderDate },
    { key: 'way', label: 'On the Way', line1: 'Expected', line2: 'Next Day' },
    { key: 'delivered', label: 'Delivered', line1: 'Expected', line2: '2–3 Days' },
  ];

  const progressPercent = (activeStep / (steps.length - 1)) * 100;

  return (
    <div className="tracker-wrapper" aria-label="Order delivery progress">
      <div className="tracker-grid">
        {/* Background & Animated Active Track Line */}
        <div className="tracker-line-bg" aria-hidden="true">
          <motion.div
            className="tracker-line-fill"
            initial={{ width: '0%' }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
          />
        </div>

        {steps.map((step, index) => {
          const isCompleted = index <= activeStep;
          const isCurrent = index === activeStep;

          return (
            <motion.div
              key={step.key}
              className={`tracker-col ${isCompleted ? 'is-completed' : ''} ${isCurrent ? 'is-current' : ''}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 * index, ease: EASE }}
            >
              <div className="tracker-icon-box">
                {isCompleted && (
                  <motion.span
                    className="tracker-icon-accent"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.18 + 0.1 * index, ease: EASE }}
                  />
                )}
                <motion.div
                  className="tracker-icon-svg"
                  animate={
                    index === 2 && activeStep >= 1
                      ? { y: [0, -3, 0] }
                      : undefined
                  }
                  transition={
                    index === 2 && activeStep >= 1
                      ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                      : undefined
                  }
                >
                  <StepIcon type={step.key} />
                </motion.div>
              </div>

              <span className="tracker-label">{step.label}</span>

              <motion.div
                className={`tracker-node ${isCompleted ? 'is-completed' : ''}`}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.35, delay: 0.15 * index, ease: EASE }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </motion.div>

              <div className="tracker-dates">
                <span>{step.line1}</span>
                <span>{step.line2}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
