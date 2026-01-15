import { motion } from "framer-motion";

export default function Surprise() {
  return (
    <motion.div
      className="surprise"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h1>One Last Thing…</h1>
      <p>I’ll always choose you 💖</p>
    </motion.div>
  );
}
