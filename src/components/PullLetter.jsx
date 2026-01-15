import { motion } from "framer-motion";
import { useState } from "react";
import TypingBox from "./TypingBox";
import "./pullLetter.css";

export default function PullLetter({ onShowVideo }) {
  const [pulled, setPulled] = useState(false);
  const [done, setDone] = useState(false);

  return (
    <div className="letter-stage">
      {!pulled && (
        <div className="string-container">
          <div className="string" />
          <button className="pull-btn" onClick={() => setPulled(true)}>
            Pull the letter 💖
          </button>
        </div>
      )}

      {pulled && (
        <motion.div
          className="letter-scroll"
          initial={{ y: -300, scaleY: 0.2, opacity: 0 }}
          animate={{ y: 0, scaleY: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          <TypingBox
            text={`Happy First Anniversary 💖 meri dankuzomoz,

I love you bahut bahut jayada — itna jayada ki
mai khudse bhi shayad itna pyar nahi karta
jitna mai tumse karta hun.

I don’t know why, I don’t know how,
but I am — and will always be — grateful
that you are in my life.

Mai chahta hun ki hum aise hi
barson tak har saal anniversary manate rahein,
aur jab yeh din aaye toh
har saal kahin ghoomne jaayein.

I may not be the perfect boyfriend today,
but I promise — aaj nahi toh kal —
I will become that.

Aur haan,
tumhe gussa hone ka chance
main dheere dheere chheen lunga 😄

Mai in return tumse bas itna chahta hun ki
tum mera saath kabhi mat chhodna
aur jaane ki baat kabhi mat karna.

It hurts — tumhare liye bhi
aur mere liye bhi.

Khair, ab toh nayi Tiago bhi aane wali hai,
toh vroom vroom karke
kahin nikal mat jaana mere bina 😄💖 

baki I hope tumhe yeh chota sa gift accha laga hoga 
I love you (smooch)
Happ Anniversary. 
Paraaaaaaaaaaaaggggg`}


            onComplete={() => setDone(true)}
          />

          
        </motion.div>
      )}
    </div>
  );
}
