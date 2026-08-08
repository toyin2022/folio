import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";

const THREAT_TYPES = [
  { type: "DDoS", emoji: "⚡", color: "#ef4444", points: 15, hp: 1, speed: 1.8 },
  { type: "Ransomware", emoji: "☣️", color: "#a855f7", points: 25, hp: 2, speed: 1.4 },
  { type: "SQL Inject", emoji: "💉", color: "#f59e0b", points: 20, hp: 1, speed: 2.0 },
  { type: "Memory Leak", emoji: "💧", color: "#06b6d4", points: 10, hp: 1, speed: 1.6 },
  { type: "Rogue Bot", emoji: "🤖", color: "#10b981", points: 30, hp: 2, speed: 2.2 },
  { type: "Zero-Day", emoji: "👾", color: "#ec4899", points: 50, hp: 3, speed: 2.5 },
];

const Arcade = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem("toyin_cyber_arcade_highscore") || "0", 10);
  });
  const [serverHp, setServerHp] = useState(100);
  const [wave, setWave] = useState(1);
  const [combo, setCombo] = useState(1);
  const [rankTitle, setRankTitle] = useState("Rocket Pilot");
  const [empAvailable, setEmpAvailable] = useState(2);
  const [tripleShot, setTripleShot] = useState(false);

  const canvasRef = useRef(null);
  const animRef = useRef(null);

  // Mutable Game Engine State (No React Re-render Lag)
  const gameRef = useRef({
    isPlaying: false,
    playerX: 0,
    bullets: [],
    threats: [],
    particles: [],
    score: 0,
    serverHp: 100,
    combo: 1,
    wave: 1,
    lastSpawn: 0,
    lastFire: 0,
    empAvailable: 2,
    tripleShot: false,
  });

  // Rank Title Update
  useEffect(() => {
    if (score >= 500) setRankTitle("🏆 Space Defender Commander");
    else if (score >= 300) setRankTitle("⚡ Master Laser Ace");
    else if (score >= 150) setRankTitle("🛡️ Starship Captain");
    else if (score >= 60) setRankTitle("🚀 Rocket Pilot");
    else setRankTitle("Cadet Trainee");
  }, [score]);

  // Keyboard Controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!gameRef.current.isPlaying) return;
      const g = gameRef.current;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        g.playerX = Math.max(25, g.playerX - 25);
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        const canvas = canvasRef.current;
        if (canvas) g.playerX = Math.min(canvas.width - 25, g.playerX + 25);
      } else if (e.key === " " || e.key === "Enter") {
        fireLaser();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const fireLaser = () => {
    const g = gameRef.current;
    if (!g.isPlaying) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const py = canvas.height - 35;

    if (g.tripleShot) {
      g.bullets.push(
        { x: g.playerX - 18, y: py, vy: -9 },
        { x: g.playerX, y: py, vy: -9 },
        { x: g.playerX + 18, y: py, vy: -9 }
      );
    } else {
      g.bullets.push({ x: g.playerX, y: py, vy: -9 });
    }
  };

  // Pointer/Touch Position Tracking
  const handlePointerMove = (e) => {
    const canvas = canvasRef.current;
    if (!gameRef.current.isPlaying || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const scaleX = canvas.width / rect.width;
    const posX = (clientX - rect.left) * scaleX;
    gameRef.current.playerX = Math.max(25, Math.min(canvas.width - 25, posX));
  };

  const startGame = () => {
    cancelAnimationFrame(animRef.current);
    const canvas = canvasRef.current;
    const width = canvas ? canvas.width : 700;

    gameRef.current = {
      isPlaying: true,
      playerX: width / 2,
      bullets: [],
      threats: [],
      particles: [],
      score: 0,
      serverHp: 100,
      combo: 1,
      wave: 1,
      lastSpawn: Date.now(),
      lastFire: Date.now(),
      empAvailable: 2,
      tripleShot: false,
    };

    setScore(0);
    setServerHp(100);
    setWave(1);
    setCombo(1);
    setEmpAvailable(2);
    setTripleShot(false);
    setIsPlaying(true);

    animRef.current = requestAnimationFrame(runCanvasLoop);
  };

  const gameOver = () => {
    gameRef.current.isPlaying = false;
    setIsPlaying(false);
    cancelAnimationFrame(animRef.current);

    setScore((finalScore) => {
      if (finalScore > highScore) {
        setHighScore(finalScore);
        localStorage.setItem("toyin_cyber_arcade_highscore", finalScore.toString());
      }
      return finalScore;
    });
  };

  // GPU-Accelerated 60 FPS HTML5 Canvas Loop
  const runCanvasLoop = () => {
    const g = gameRef.current;
    const canvas = canvasRef.current;
    if (!canvas || !g.isPlaying) return;

    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;
    const now = Date.now();

    // 1. Auto Laser Fire (every 200ms)
    if (now - g.lastFire > 200) {
      fireLaser();
      g.lastFire = now;
    }

    // 2. Spawn Threats
    const spawnInterval = Math.max(1000 - g.wave * 80, 420);
    if (now - g.lastSpawn > spawnInterval && g.threats.length < 9) {
      const type = THREAT_TYPES[Math.floor(Math.random() * THREAT_TYPES.length)];
      g.threats.push({
        id: Math.random(),
        ...type,
        currentHp: type.hp,
        x: Math.random() * (width - 80) + 40,
        y: -20,
      });
      g.lastSpawn = now;
    }

    // Clear Canvas Frame
    ctx.fillStyle = "#070a12";
    ctx.fillRect(0, 0, width, height);

    // Draw Grid Lines
    ctx.strokeStyle = "rgba(30, 41, 59, 0.4)";
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // 3. Move & Draw Bullets
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#38bdf8";
    ctx.fillStyle = "#38bdf8";

    for (let i = g.bullets.length - 1; i >= 0; i--) {
      const b = g.bullets[i];
      b.y += b.vy;

      if (b.y < -10) {
        g.bullets.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(b.x, b.y, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Move & Draw Threats
    ctx.shadowBlur = 0;
    for (let i = g.threats.length - 1; i >= 0; i--) {
      const t = g.threats[i];
      t.y += t.speed + g.wave * 0.12;

      // Check if threat hits bottom line
      if (t.y >= height - 35) {
        g.threats.splice(i, 1);
        g.serverHp = Math.max(0, g.serverHp - 10);
        g.combo = 1;
        setServerHp(g.serverHp);
        setCombo(1);

        if (g.serverHp <= 0) {
          gameOver();
          return;
        }
        continue;
      }

      // Draw Threat Pill / Card
      ctx.fillStyle = t.color;
      ctx.beginPath();
      ctx.roundRect(t.x - 45, t.y - 14, 90, 28, 8);
      ctx.fill();

      // Text & Emoji
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`${t.emoji} ${t.type}`, t.x, t.y);
    }

    // 5. Collision Detection (Bullets vs Threats)
    for (let bi = g.bullets.length - 1; bi >= 0; bi--) {
      const b = g.bullets[bi];
      if (!b) continue;

      for (let ti = g.threats.length - 1; ti >= 0; ti--) {
        const t = g.threats[ti];
        if (!t) continue;

        const dx = Math.abs(b.x - t.x);
        const dy = Math.abs(b.y - t.y);

        if (dx < 45 && dy < 16) {
          // Hit! Remove bullet
          g.bullets.splice(bi, 1);

          if (t.currentHp > 1) {
            t.currentHp -= 1;
          } else {
            // Remove Threat
            g.threats.splice(ti, 1);

            // Spawn Particles
            for (let p = 0; p < 8; p++) {
              g.particles.push({
                x: t.x,
                y: t.y,
                vx: (Math.random() - 0.5) * 6,
                vy: (Math.random() - 0.5) * 6,
                life: 1,
                color: t.color,
              });
            }

            // Score & Wave
            g.score += t.points * g.combo;
            g.combo = Math.min(g.combo + 1, 10);

            if (Math.floor(g.score / 120) + 1 > g.wave) {
              g.wave = Math.min(g.wave + 1, 10);
              g.tripleShot = true;
              setTripleShot(true);
              setTimeout(() => {
                gameRef.current.tripleShot = false;
                setTripleShot(false);
              }, 6000);
            }

            setScore(g.score);
            setCombo(g.combo);
            setWave(g.wave);
          }
          break;
        }
      }
    }

    // 6. Draw Explosion Particles
    for (let i = g.particles.length - 1; i >= 0; i--) {
      const p = g.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.05;

      if (p.life <= 0) {
        g.particles.splice(i, 1);
        continue;
      }

      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.life;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // 7. Draw Player Rocket Ship
    const py = height - 25;
    ctx.font = "32px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🚀", g.playerX, py);

    // Rocket Laser Core Line
    ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, height - 8);
    ctx.lineTo(width, height - 8);
    ctx.stroke();

    if (g.isPlaying) {
      animRef.current = requestAnimationFrame(runCanvasLoop);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas && canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = 380;
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  const triggerEmp = () => {
    const g = gameRef.current;
    if (g.empAvailable > 0 && g.isPlaying) {
      g.empAvailable -= 1;
      g.threats = [];
      g.score += 50;
      setEmpAvailable(g.empAvailable);
      setScore(g.score);
    }
  };

  const moveLeft = () => {
    const g = gameRef.current;
    g.playerX = Math.max(25, g.playerX - 40);
  };

  const moveRight = () => {
    const g = gameRef.current;
    const canvas = canvasRef.current;
    if (canvas) g.playerX = Math.min(canvas.width - 25, g.playerX + 40);
  };

  return (
    <>
      <motion.div variants={textVariant()} className="text-center flex flex-col items-center">
        <p className={`${styles.sectionSubText} uppercase tracking-wider text-accent-cyan font-medium`}>
          Interactive Space Arcade
        </p>
        <h2 className={styles.sectionHeadText}>Rocket Defense Command 🚀</h2>
        <p className="mt-3 text-secondary text-[16px] max-w-2xl text-center">
          Smooth 60 FPS arcade action! Slide mouse/finger or press Arrow/A-D keys to blast falling cyber threats.
        </p>
      </motion.div>

      <div className="mt-10 w-full max-w-4xl mx-auto glass-card rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl relative overflow-hidden">
        {/* Top Control Panel */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 mb-6">
          <div className="flex items-center gap-6">
            <div>
              <span className="text-[11px] text-secondary uppercase block font-semibold">Score</span>
              <span className="text-2xl font-extrabold text-accent-cyan">{score}</span>
            </div>
            <div>
              <span className="text-[11px] text-secondary uppercase block font-semibold">High Score</span>
              <span className="text-2xl font-extrabold text-accent-emerald">{highScore}</span>
            </div>
            <div>
              <span className="text-[11px] text-secondary uppercase block font-semibold">Combo</span>
              <span className="text-xl font-bold text-accent">{combo}x</span>
            </div>
            <div>
              <span className="text-[11px] text-secondary uppercase block font-semibold">Wave</span>
              <span className="text-xl font-bold text-purple-400">#{wave}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {isPlaying && (
              <>
                <button
                  onClick={triggerEmp}
                  disabled={empAvailable <= 0}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    empAvailable > 0
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 shadow-glow"
                      : "bg-white/5 text-secondary border border-white/10 opacity-50"
                  }`}
                >
                  <span>💣 EMP Blast ({empAvailable})</span>
                </button>

                {tripleShot && (
                  <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 animate-pulse">
                    ⚡ Triple Laser Active!
                  </span>
                )}
              </>
            )}

            {!isPlaying ? (
              <button
                onClick={startGame}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-accent via-[#7a4fdc] to-accent-cyan text-white font-bold text-sm shadow-glow hover:scale-105 transition-all"
              >
                {serverHp === 0 ? "Relaunch Rocket 🚀" : "Start Battle 🚀"}
              </button>
            ) : (
              <button
                onClick={gameOver}
                className="px-4 py-2 rounded-xl bg-red-500/20 text-red-400 border border-red-500/40 text-xs font-semibold hover:bg-red-500/30 transition-all"
              >
                Abort ⏹
              </button>
            )}
          </div>
        </div>

        {/* Server Core Health Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
            <span className="text-secondary flex items-center gap-1.5">
              <span>🛡️ Server Shield Integrity:</span>
              <span className="text-white font-bold">{serverHp}%</span>
            </span>
            <span className="text-accent-cyan font-bold tracking-wide">{rankTitle}</span>
          </div>
          <div className="w-full h-3 bg-black/60 rounded-full overflow-hidden border border-white/10 p-0.5">
            <motion.div
              animate={{ width: `${serverHp}%` }}
              transition={{ duration: 0.3 }}
              className={`h-full rounded-full ${
                serverHp > 60
                  ? "bg-gradient-to-r from-accent-emerald to-emerald-400"
                  : serverHp > 30
                  ? "bg-gradient-to-r from-amber-400 to-yellow-500"
                  : "bg-gradient-to-r from-red-500 to-rose-600 animate-pulse"
              }`}
            />
          </div>
        </div>

        {/* High Performance 60 FPS HTML5 Canvas Container */}
        <div className="relative w-full h-[380px] rounded-2xl bg-[#070a12] border border-white/10 overflow-hidden select-none touch-none flex items-center justify-center shadow-inner cursor-crosshair">
          <canvas
            ref={canvasRef}
            onMouseMove={handlePointerMove}
            onTouchMove={handlePointerMove}
            className="w-full h-full block"
          />

          {/* Intro Screen Overlay */}
          {!isPlaying && serverHp === 100 && (
            <div className="absolute inset-0 bg-[#070a12]/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-10">
              <div className="w-16 h-16 rounded-2xl bg-accent/20 border border-accent/40 flex items-center justify-center text-4xl mb-4 shadow-glow">
                🚀
              </div>
              <h4 className="text-white font-extrabold text-xl mb-2">Rocket Defense Command</h4>
              <p className="text-secondary text-xs sm:text-sm leading-relaxed mb-6 max-w-md">
                Slide mouse or finger (or use Arrow / A-D keys) to position your Rocket Ship. Auto-firing lasers blast falling cyber threats with 100% lag-free performance!
              </p>
              <button
                onClick={startGame}
                className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-accent via-[#7a4fdc] to-accent-cyan text-white font-bold text-sm shadow-glow hover:scale-105 transition-all"
              >
                Launch Rocket Ship 🚀
              </button>
            </div>
          )}

          {/* Fun Mandatory Hire Modal on Game Over */}
          {!isPlaying && serverHp === 0 && (
            <div className="absolute inset-0 bg-black/90 backdrop-blur-lg flex flex-col items-center justify-center p-6 text-center z-30 animate-in fade-in zoom-in-95 duration-200">
              <div className="text-5xl mb-2 animate-bounce">🚨</div>
              <h4 className="text-white font-extrabold text-2xl mb-1">
                System Breach Detected!
              </h4>
              <p className="text-amber-400 font-bold text-sm mb-3">
                Final Score: <span className="text-white">{score}</span> | Rank: <span className="text-accent-cyan">{rankTitle}</span>
              </p>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-5 max-w-sm">
                <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                  Your servers were breached! To prevent future production crashes, you <span className="text-white font-bold underline decoration-accent">MUST</span> hire Toyin (Sheriffdeen) Oni right away! 💼🚀
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-xs sm:max-w-sm">
                <button
                  onClick={() => setServerHp(100)}
                  className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-accent to-[#7a4fdc] text-white font-bold text-xs sm:text-sm shadow-glow hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <span>Yes! 💼</span>
                </button>
                <button
                  onClick={() => {
                    window.open(
                      "https://wa.me/2347062466189?text=Hi%20Toyin,%20I%20played%20your%20portfolio%20arcade%20game%20and%20I'd%20love%20to%20discuss%20hiring%20you!",
                      "_blank"
                    );
                    setServerHp(100);
                  }}
                  className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs sm:text-sm shadow-glow hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <span>Yes, they MUST! 💬</span>
                </button>
              </div>
            </div>
          )}

          {/* Mobile Touch Navigation Overlay */}
          {isPlaying && (
            <div className="absolute bottom-2 left-4 right-4 flex justify-between sm:hidden pointer-events-auto z-20">
              <button
                onClick={moveLeft}
                className="w-12 h-12 rounded-full bg-white/10 border border-white/20 text-white font-bold text-xl active:bg-white/30 backdrop-blur-md flex items-center justify-center"
              >
                ◀
              </button>
              <button
                onClick={fireLaser}
                className="px-4 h-12 rounded-2xl bg-gradient-to-r from-accent to-accent-cyan text-white font-bold text-xs shadow-glow active:scale-95 flex items-center justify-center"
              >
                FIRE 🚀
              </button>
              <button
                onClick={moveRight}
                className="w-12 h-12 rounded-full bg-white/10 border border-white/20 text-white font-bold text-xl active:bg-white/30 backdrop-blur-md flex items-center justify-center"
              >
                ▶
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Arcade, "arcade");
