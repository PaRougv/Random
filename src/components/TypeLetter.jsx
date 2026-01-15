import { Typewriter } from "react-simple-typewriter";

export default function TypeLetter({ onComplete }) {
  return (
    <div className="letter">
      <Typewriter
        words={[
          "Hey Love ❤️",
          "I still remember the first time we talked...",
          "You became my favorite person.",
          "Life feels better with you.",
          "Happy First Anniversary 💕"
        ]}
        loop={1}
        cursor
        typeSpeed={50}
        delaySpeed={1200}
        onLoopDone={onComplete}
      />
    </div>
  );
}
