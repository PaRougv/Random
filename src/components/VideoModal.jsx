import { motion } from "framer-motion";
import "./videoModal.css";

export default function VideoModal({ onClose }) {
  return (
    <motion.div
      className="video-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="video-container"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
      >
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <video controls autoPlay>
          <source src="/video.mp4" type="video/mp4" />
        </video>
      </motion.div>
    </motion.div>
  );
}
