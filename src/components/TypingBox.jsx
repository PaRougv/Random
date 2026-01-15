import { useEffect, useRef, useState } from "react";
import "./typingBox.css";

export default function TypingBox({ text, speed = 45, onComplete }) {
  const [displayed, setDisplayed] = useState("");
  const indexRef = useRef(0);
  const boxRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayed((prev) => prev + text[indexRef.current]);
        indexRef.current += 1;
      } else {
        clearInterval(interval);
        onComplete?.(); // ✅ notify parent
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, onComplete]);

  useEffect(() => {
    if (boxRef.current) {
      boxRef.current.style.height = "auto";
      boxRef.current.style.height =
        boxRef.current.scrollHeight + "px";
    }
  }, [displayed]);

  return (
    <div className="typing-box" ref={boxRef}>
      <span>{displayed}</span>
      <span className="cursor">|</span>
    </div>
  );
}
