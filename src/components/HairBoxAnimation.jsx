import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const SPARKLES = [
  { emoji: '✨', x: -64, y: -38, delay: 1.55, size: 22 },
  { emoji: '✨', x: 66, y: -36, delay: 1.62, size: 24 },
  { emoji: '💛', x: 0, y: -62, delay: 1.68, size: 18 },
  { emoji: '✨', x: -72, y: 18, delay: 1.72, size: 18 },
  { emoji: '✨', x: 72, y: 16, delay: 1.76, size: 18 },
];

export default function HairBoxAnimation({ replayKey = 0 }) {
  return (
    <div key={replayKey} className="hairbox-stage hairbox-emoji-stage" aria-hidden="true">
      {/* Warm gold halo */}
      <motion.div
        className="hairbox-halo"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
      />

      {/* Flowing hair / glam wig emoji gliding down into the box */}
      <motion.span
        className="hairbox-emoji-hair"
        initial={{ y: -74, scale: 0.9, opacity: 0, rotate: -10 }}
        animate={{
          y: [-74, -28, 12, 22],
          scale: [0.9, 1.15, 0.85, 0.35],
          opacity: [0, 1, 1, 0],
          rotate: [-10, 6, -4, 0],
        }}
        transition={{
          duration: 1.35,
          times: [0, 0.32, 0.74, 1],
          ease: EASE,
        }}
      >
        💇🏾‍♀️
      </motion.span>

      {/* Open package box receiving the hair */}
      <motion.span
        className="hairbox-emoji-box"
        initial={{ scale: 0.8, opacity: 0, y: 12 }}
        animate={{
          scale: [0.8, 1, 1.08, 0.92, 0],
          opacity: [0, 1, 1, 1, 0],
          y: [12, 0, 0, 4, 0],
        }}
        transition={{
          duration: 1.55,
          times: [0, 0.2, 0.65, 0.85, 1],
          ease: EASE,
        }}
      >
        📦
      </motion.span>

      {/* Wrapped luxury gift hairbox popping in once packed */}
      <motion.span
        className="hairbox-emoji-gift"
        initial={{ scale: 0, opacity: 0, rotate: -12 }}
        animate={{ scale: [0, 1.18, 1], opacity: 1, rotate: [0, 4, 0] }}
        transition={{
          duration: 0.65,
          delay: 1.38,
          ease: EASE,
        }}
      >
        🎁
      </motion.span>

      {/* Ribbon accent popping on top */}
      <motion.span
        className="hairbox-emoji-ribbon"
        initial={{ scale: 0, opacity: 0, y: -6 }}
        animate={{ scale: 1, opacity: 1, y: -38 }}
        transition={{
          type: 'spring',
          stiffness: 420,
          damping: 18,
          delay: 1.58,
        }}
      >
        🎀
      </motion.span>

      {/* Celebratory sparkles */}
      {SPARKLES.map((item, idx) => (
        <motion.span
          key={idx}
          className="hairbox-emoji-sparkle"
          style={{ fontSize: `${item.size}px` }}
          initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
          animate={{
            x: item.x,
            y: item.y,
            scale: [0, 1.25, 1],
            opacity: [0, 1, 0.95],
          }}
          transition={{ duration: 0.55, delay: item.delay, ease: EASE }}
        >
          {item.emoji}
        </motion.span>
      ))}
    </div>
  );
}
