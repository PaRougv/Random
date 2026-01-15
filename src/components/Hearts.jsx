import { motion } from "framer-motion";

export default function Hearts() {
  return (
    <div className="hearts">
      {[...Array(15)].map((_, i) => (
        <motion.span
          key={i}
          className="heart"
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: [0, 1, 0], y: -200 }}
          transition={{
            duration: 4,
            delay: i * 0.3,
            repeat: Infinity
          }}
        >
          ❤️
        </motion.span>
      ))}
    </div>
  );
}
