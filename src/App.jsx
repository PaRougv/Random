import { useState, useEffect } from "react";

import LoveModal from "./components/LoveModal";
import DanceScene from "./components/DanceScene";
import PullLetter from "./components/PullLetter";
import Hearts from "./components/Hearts";
import Surprise from "./components/Surprise";
import VideoModal from "./components/VideoModal";

import "./styles.css";

export default function App() {
  /**
   * stages:
   * "modal"  -> love confirmation
   * "dance"  -> dancing couples scene
   * "letter" -> pull-down love letter
   */
  const [stage, setStage] = useState("modal");
  const [letterDone, setLetterDone] = useState(false);
  const [showSurprise, setShowSurprise] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  // Automatically move from dance → letter
  useEffect(() => {
    if (stage === "dance") {
      const timer = setTimeout(() => {
        setStage("letter");
      }, 5000); // dance duration

      return () => clearTimeout(timer);
    }
  }, [stage]);

  return (
    <>
      {/* 💖 1. Love Modal */}
      {stage === "modal" && (
        <LoveModal onYes={() => setStage("dance")} />
      )}

      {/* 💃 2. Dancing Couples */}
      {stage === "dance" && <DanceScene />}

      {/* 📜 3. Pull-down Letter */}
      {stage === "letter" && (
        <>
          <PullLetter onShowVideo={() => setShowVideo(true)} />

{showVideo && (
  <VideoModal onClose={() => setShowVideo(false)} />
)}


          {/* Floating hearts AFTER letter text starts */}
          {letterDone && <Hearts />}

          {/* Final button */}
          {letterDone && !showSurprise && (
            <button
              className="btn"
              style={{ position: "fixed", bottom: "40px" }}
              onClick={() => setShowSurprise(true)}
            >
              One Last Thing…
            </button>
          )}

          {/* 🎁 Final Surprise */}
          {showSurprise && <Surprise />}
        </>
      )}
    </>
  );
}
