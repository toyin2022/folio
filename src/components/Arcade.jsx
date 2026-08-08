import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";

const BUG_TYPES = [
  { type: "NullPointer", color: "bg-red-500", points: 10, speed: 2 },
  { type: "MemoryLeak", color: "bg-purple-500", points: 15, speed: 2.5 },
  { type: "CORS_Error", color: "bg-yellow-500", points: 10, speed: 1.8 },
  { type: "404_NotFound", color: "bg-orange-500", points: 10, speed: 2.2 },
  { type: "Deadlock", color: "bg-pink-500", points: 20, speed: 3 },
  { type: "InfiniteLoop", color: "bg-cyan-500", points: 25, speed: 3.5 },
];

const Arcade = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem("toyin_arcade_highscore") || "0", 10);
  });
  const [timeLeft, setTimeLeft] = useState(30);
  const [bugs, setBugs] = useState([]);
  const [combo, setCombo] = useState(1);
  const [badge, setBadge] = useState("Junior Debugger");
  const gameAreaRef = useRef(null);

  // Timer loop
  useEffect(() => {
    let timer = null;
    if (isPlaying && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isPlaying) {
      setIsPlaying(false);
      if (score > highScore) {
        setHighScore(score);
        localStorage.setItem("toyin_arcade_highscore", score.toString());
      }
    }
    return () => clearInterval(timer);
  }, [isPlaying, timeLeft, score, highScore]);

  // Update Badge based on score
  useEffect(() => {
    if (score >= 300) setBadge("🏆 Systems Architect Master");
    else if (score >= 180) setBadge("⚡ Code Ninja");
    else if (score >= 80) setBadge("🐛 Bug Hunter");
    else setBadge("Junior Debugger");
  }, [score]);

  // Spawn Bugs loop
  useEffect(() => {
    let bugSpawner = null;
    if (isPlaying) {
      bugSpawner = setInterval(() => {
        if (bugs.length < 8) {
          const randomType =
            BUG_TYPES[Math.floor(Math.random() * BUG_TYPES.length)];
          const newBug = {
            id: Date.now() + Math.random(),
            ...randomType,
            x: Math.random() * 80 + 5, // %
            y: Math.random() * 70 + 10, // %
          };
          setBugs((prev) => [...prev, newBug]);
        }
      }, 800);
    }
    return () => clearInterval(bugSpawner);
  }, [isPlaying, bugs]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setCombo(1);
    setBugs([]);
    setIsPlaying(true);
  };

  const smashBug = (e, bugId, points) => {
    e.stopPropagation();
    if (e.cancelable) e.preventDefault();

    setBugs((prev) => prev.filter((b) => b.id !== bugId));
    setScore((prev) => prev + points * combo);
    setCombo((prev) => Math.min(prev + 1, 5));
  };

  return (
    <>
      <motion.div variants={textVariant()} className="text-center flex flex-col items-center">
        <p className={`${styles.sectionSubText} uppercase tracking-wider text-accent-cyan font-medium`}>
          Interactive Break
        </p>
        <h2 className={styles.sectionHeadText}>Developer Arcade 🎮</h2>
        <p className="mt-3 text-secondary text-[16px] max-w-2xl text-center">
          Test your debugging reflexes! Smash production bugs before the 30s timer runs out to earn developer badges.
        </p>
      </motion.div>

      <div className="mt-10 w-full max-w-4xl mx-auto glass-card rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl relative overflow-hidden">
        {/* Game Stats Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 mb-6">
          <div className="flex items-center gap-6">
            <div>
              <span className="text-xs text-secondary uppercase block font-semibold">Score</span>
              <span className="text-2xl font-extrabold text-accent-cyan">{score}</span>
            </div>
            <div>
              <span className="text-xs text-secondary uppercase block font-semibold">High Score</span>
              <span className="text-2xl font-extrabold text-accent-emerald">{highScore}</span>
            </div>
            <div>
              <span className="text-xs text-secondary uppercase block font-semibold">Combo</span>
              <span className="text-xl font-bold text-accent">{combo}x</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-xs text-secondary uppercase block font-semibold">Time Left</span>
              <span className={`text-2xl font-extrabold ${timeLeft <= 5 ? "text-red-400 animate-pulse" : "text-white"}`}>
                {timeLeft}s
              </span>
            </div>

            {!isPlaying ? (
              <button
                onClick={startGame}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-accent to-[#7a4fdc] text-white font-bold text-sm shadow-glow hover:opacity-90 transition-all"
              >
                {timeLeft === 0 ? "Play Again 🔄" : "Start Game ▶"}
              </button>
            ) : (
              <button
                onClick={() => setIsPlaying(false)}
                className="px-4 py-2 rounded-xl bg-red-500/20 text-red-400 border border-red-500/40 text-xs font-semibold"
              >
                Pause ⏸
              </button>
            )}
          </div>
        </div>

        {/* Current Badge Banner */}
        <div className="flex items-center justify-between px-4 py-2 rounded-xl bg-white/5 border border-white/10 mb-6 text-xs sm:text-sm">
          <span className="text-secondary font-medium">Rank Title:</span>
          <span className="font-bold text-accent-cyan tracking-wide">{badge}</span>
        </div>

        {/* Game Canvas Area */}
        <div
          ref={gameAreaRef}
          className="relative w-full h-[320px] sm:h-[380px] rounded-2xl bg-black/60 border border-white/10 overflow-hidden select-none touch-none flex items-center justify-center"
        >
          {!isPlaying && timeLeft === 30 && (
            <div className="text-center p-6 max-w-sm">
              <div className="text-4xl mb-3">👾</div>
              <h4 className="text-white font-bold text-lg mb-2">Ready to Debug?</h4>
              <p className="text-secondary text-xs mb-4">
                Tap or click bugs floating in the code arena to smash them. Mobile touch enabled!
              </p>
              <button
                onClick={startGame}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-accent to-accent-cyan text-white font-bold text-sm shadow-glow"
              >
                Start Debugging 🚀
              </button>
            </div>
          )}

          {!isPlaying && timeLeft === 0 && (
            <div className="text-center p-6 max-w-sm">
              <div className="text-4xl mb-2">🏁</div>
              <h4 className="text-white font-bold text-xl mb-1">Game Over!</h4>
              <p className="text-accent-cyan font-bold text-lg mb-2">Final Score: {score}</p>
              <p className="text-secondary text-xs mb-4">
                Badge Unlocked: <span className="text-white font-semibold">{badge}</span>
              </p>
              <button
                onClick={startGame}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-accent to-[#7a4fdc] text-white font-bold text-sm shadow-glow"
              >
                Play Again 🔄
              </button>
            </div>
          )}

          {isPlaying && (
            <AnimatePresence>
              {bugs.map((bug) => (
                <motion.div
                  key={bug.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  style={{ top: `${bug.y}%`, left: `${bug.x}%` }}
                  onClick={(e) => smashBug(e, bug.id, bug.points)}
                  onTouchStart={(e) => smashBug(e, bug.id, bug.points)}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer ${bug.color} text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg border border-white/30 flex items-center gap-1.5 hover:scale-110 active:scale-95 transition-transform`}
                >
                  <span>🐛</span>
                  <span>{bug.type}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Arcade, "arcade");
