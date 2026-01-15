import { motion } from "framer-motion";
import "./dance.css";

export default function DanceScene() {
  return (
    <motion.div
      className="dance-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="spotlight" />

      <motion.div
        className="couple left"
        animate={{ rotate: [0, 6, -6, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        💃🕺
      </motion.div>

      <motion.div
        className="couple right"
        animate={{ rotate: [0, -6, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        🕺💃
      </motion.div>

      <motion.div
        className="caption"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        Just us… dancing through life 💕
      </motion.div>
    </motion.div>
  );
}
