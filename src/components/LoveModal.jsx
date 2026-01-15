import { motion } from "framer-motion";
import { useState } from "react";
import confetti from "canvas-confetti";

const messages = [
  "You love me momoooozz ??? ❤️",
  "Haaaiiiinnnnn No pe click karriiiii hhooo 😏",
  "Nhi naaaaaa No pe mat click karooo 🥺",
  "Abb toh yes pe click karna hi padega , no more options 💖"
];

export default function LoveModal({ onYes }) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [shake, setShake] = useState(false);

  const escape = () => {
    setMsgIndex((prev) => Math.min(prev + 1, messages.length - 1));
    setPos({
      x: Math.random() * 300 - 150,
      y: Math.random() * 200 - 100
    });
    setShake(true);
    setTimeout(() => setShake(false), 300);
  };

  const handleYes = () => {
    // 🔥 CONFETTI FIRST
    confetti({
      particleCount: 300,
      spread: 150,
      origin: { y: 0.6 }
    });

    // ⏳ delay stage switch so confetti can render
    setTimeout(() => {
      onYes();
    }, 900);
  };

  return (
    <div className="modal-backdrop">
      <motion.div
        className="modal"
        animate={pos}
        transition={{ type: "spring", stiffness: 180 }}
      >
        <motion.div
          animate={shake ? { x: [-6, 6, -6, 6, 0] } : {}}
        >
          <h2>{messages[msgIndex]}</h2>

          <div className="modal-buttons">
            <button className="yes-btn" onClick={handleYes}>
              YES ❤️
            </button>

            <button className="no-btn" onMouseEnter={escape}>
              NO 😏
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
