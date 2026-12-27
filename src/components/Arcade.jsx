import React, { useState, useEffect, useRef } from "react";
import { profile } from "../constants";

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
    try {
      return parseInt(
        localStorage.getItem("toyin_cyber_arcade_highscore") || "0",
        10
      );
    } catch {
      return 0;
    }
  });
  const [serverHp, setServerHp] = useState(100);
  const [wave, setWave] = useState(1);
  const [combo, setCombo] = useState(1);
  const [rankTitle, setRankTitle] = useState("Cadet Trainee");
  const [empAvailable, setEmpAvailable] = useState(2);
  const [tripleShot, setTripleShot] = useState(false);

  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const tripleTimeoutRef = useRef(null);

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

  useEffect(() => {
    if (score >= 500) setRankTitle("Space Defender Commander");
    else if (score >= 300) setRankTitle("Master Laser Ace");
    else if (score >= 150) setRankTitle("Starship Captain");
    else if (score >= 60) setRankTitle("Rocket Pilot");
    else setRankTitle("Cadet Trainee");
  }, [score]);

  const fireLaser = () => {
    const g = gameRef.current;
    const canvas = canvasRef.current;
    if (!g.isPlaying || !canvas) return;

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

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!gameRef.current.isPlaying) return;
      const g = gameRef.current;
      const canvas = canvasRef.current;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault();
        g.playerX = Math.max(25, g.playerX - 25);
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault();
        if (canvas) g.playerX = Math.min(canvas.width - 25, g.playerX + 25);
      } else if (e.key === " ") {
        e.preventDefault();
        fireLaser();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handlePointerMove = (e) => {
    const canvas = canvasRef.current;
    if (!gameRef.current.isPlaying || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const scaleX = canvas.width / rect.width;
    const posX = (clientX - rect.left) * scaleX;
    gameRef.current.playerX = Math.max(25, Math.min(canvas.width - 25, posX));
  };

  const gameOver = () => {
    gameRef.current.isPlaying = false;
    setIsPlaying(false);
    cancelAnimationFrame(animRef.current);
    clearTimeout(tripleTimeoutRef.current);

    setScore((finalScore) => {
      setHighScore((prev) => {
        if (finalScore > prev) {
          try {
            localStorage.setItem(
              "toyin_cyber_arcade_highscore",
              finalScore.toString()
            );
          } catch {
            // ignore storage errors
          }
          return finalScore;
        }
        return prev;
      });
      return finalScore;
    });
  };

  const runCanvasLoop = () => {
    const g = gameRef.current;
    const canvas = canvasRef.current;
    if (!canvas || !g.isPlaying) return;

    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;
    const now = Date.now();

    if (now - g.lastFire > 200) {
      fireLaser();
      g.lastFire = now;
    }

    const spawnInterval = Math.max(1000 - g.wave * 80, 420);
    if (now - g.lastSpawn > spawnInterval && g.threats.length < 9) {
      const type =
        THREAT_TYPES[Math.floor(Math.random() * THREAT_TYPES.length)];
      g.threats.push({
        id: Math.random(),
        ...type,
        currentHp: type.hp,
        x: Math.random() * (width - 80) + 40,
        y: -20,
      });
      g.lastSpawn = now;
    }

    ctx.fillStyle = "#0B0D11";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(35, 39, 48, 0.55)";
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    ctx.fillStyle = "#D4B996";
    for (let i = g.bullets.length - 1; i >= 0; i--) {
      const b = g.bullets[i];
      b.y += b.vy;
      if (b.y < -10) {
        g.bullets.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(b.x, b.y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = g.threats.length - 1; i >= 0; i--) {
      const t = g.threats[i];
      t.y += t.speed + g.wave * 0.12;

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

      ctx.fillStyle = t.color;
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(t.x - 45, t.y - 14, 90, 28, 6);
      } else {
        ctx.rect(t.x - 45, t.y - 14, 90, 28);
      }
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = "600 11px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`${t.emoji} ${t.type}`, t.x, t.y);
    }

    for (let bi = g.bullets.length - 1; bi >= 0; bi--) {
      const b = g.bullets[bi];
      if (!b) continue;

      for (let ti = g.threats.length - 1; ti >= 0; ti--) {
        const t = g.threats[ti];
        if (!t) continue;

        if (Math.abs(b.x - t.x) < 45 && Math.abs(b.y - t.y) < 16) {
          g.bullets.splice(bi, 1);

          if (t.currentHp > 1) {
            t.currentHp -= 1;
          } else {
            g.threats.splice(ti, 1);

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

            g.score += t.points * g.combo;
            g.combo = Math.min(g.combo + 1, 10);

            if (Math.floor(g.score / 120) + 1 > g.wave) {
              g.wave = Math.min(g.wave + 1, 10);
              g.tripleShot = true;
              setTripleShot(true);
              clearTimeout(tripleTimeoutRef.current);
              tripleTimeoutRef.current = setTimeout(() => {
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

    const py = height - 25;
    ctx.font = "30px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🚀", g.playerX, py);

    ctx.strokeStyle = "rgba(212, 185, 150, 0.4)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, height - 8);
    ctx.lineTo(width, height - 8);
    ctx.stroke();

    if (g.isPlaying) {
      animRef.current = requestAnimationFrame(runCanvasLoop);
    }
  };

  const startGame = () => {
    cancelAnimationFrame(animRef.current);
    clearTimeout(tripleTimeoutRef.current);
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

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas && canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = 360;
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animRef.current);
      clearTimeout(tripleTimeoutRef.current);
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
    gameRef.current.playerX = Math.max(25, gameRef.current.playerX - 40);
  };

  const moveRight = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      gameRef.current.playerX = Math.min(
        canvas.width - 25,
        gameRef.current.playerX + 40
      );
    }
  };

  return (
    <section
      id="arcade"
      aria-labelledby="arcade-heading"
      className="relative py-24 sm:py-28 border-t border-hairline"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2
              id="arcade-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-ink text-balance"
            >
              Interactive Lab — Server Defense
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-ink-secondary max-w-[60ch]">
              A 60 FPS HTML5 Canvas mini-game built with mutable animation refs
              for zero React render lag. Move with your pointer, touch, or Arrow
              / A–D keys to intercept incoming threats.
            </p>
          </div>
          <span className="font-mono text-xs text-brass">
            Rank: {rankTitle}
          </span>
        </div>

        <div className="mt-10 panel-surface rounded-lg p-5 sm:p-7">
          {/* HUD Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-hairline mb-5">
            <div className="flex flex-wrap items-center gap-6 tabular-nums">
              <div>
                <span className="font-mono text-[11px] text-ink-muted block">
                  Score
                </span>
                <span className="font-display text-xl font-semibold text-ink">
                  {score}
                </span>
              </div>
              <div>
                <span className="font-mono text-[11px] text-ink-muted block">
                  High Score
                </span>
                <span className="font-display text-xl font-semibold text-brass">
                  {highScore}
                </span>
              </div>
              <div>
                <span className="font-mono text-[11px] text-ink-muted block">
                  Combo
                </span>
                <span className="font-display text-xl font-semibold text-ink">
                  {combo}x
                </span>
              </div>
              <div>
                <span className="font-mono text-[11px] text-ink-muted block">
                  Wave
                </span>
                <span className="font-display text-xl font-semibold text-ink">
                  #{wave}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {isPlaying && (
                <>
                  <button
                    type="button"
                    onClick={triggerEmp}
                    disabled={empAvailable <= 0}
                    className="px-3.5 py-2 rounded-md text-xs font-medium border border-hairline-strong bg-surface-elevated text-ink hover:border-brass disabled:opacity-40 transition-colors duration-150"
                  >
                    EMP Blast ({empAvailable})
                  </button>
                  {tripleShot && (
                    <span className="px-3 py-2 rounded-md text-xs font-mono bg-surface-elevated text-brass border border-brass/50">
                      Triple Laser Active
                    </span>
                  )}
                </>
              )}

              {!isPlaying ? (
                <button
                  type="button"
                  onClick={startGame}
                  className="px-5 py-2 rounded-md bg-ink text-canvas text-xs sm:text-sm font-semibold hover:bg-white transition-colors duration-150"
                >
                  {serverHp === 0 ? "Relaunch Defense" : "Start Defense"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={gameOver}
                  className="px-4 py-2 rounded-md border border-hairline-strong text-ink-secondary hover:text-ink hover:border-ink text-xs font-medium transition-colors duration-150"
                >
                  End Session
                </button>
              )}
            </div>
          </div>

          {/* Server Integrity Bar */}
          <div className="mb-5">
            <div className="flex justify-between items-center text-xs mb-1.5 font-mono">
              <span className="text-ink-secondary">
                Server Shield Integrity
              </span>
              <span className="text-ink tabular-nums">{serverHp}%</span>
            </div>
            <div className="w-full h-2 bg-[#0A0B0D] rounded-full overflow-hidden border border-hairline">
              <div
                style={{ width: `${serverHp}%` }}
                className={`h-full transition-[width] duration-200 ${
                  serverHp > 60
                    ? "bg-status"
                    : serverHp > 30
                    ? "bg-brass"
                    : "bg-red-500"
                }`}
              />
            </div>
          </div>

          {/* Canvas Container */}
          <div className="relative w-full h-[360px] rounded-md bg-[#0B0D11] border border-hairline overflow-hidden select-none touch-none flex items-center justify-center cursor-crosshair">
            <canvas
              ref={canvasRef}
              aria-label="Server Defense interactive canvas game"
              onMouseMove={handlePointerMove}
              onTouchMove={handlePointerMove}
              className="w-full h-full block"
            />

            {/* Intro Overlay */}
            {!isPlaying && serverHp === 100 && (
              <div className="absolute inset-0 bg-[#0A0B0D]/90 flex flex-col items-center justify-center p-6 text-center z-10">
                <h3 className="font-display text-xl font-semibold text-ink">
                  Rocket Defense Command
                </h3>
                <p className="mt-2.5 text-sm text-ink-secondary max-w-md leading-relaxed">
                  Defend your production cluster from DDoS bursts, SQL
                  injections, and rogue bots using your pointer, touch, or Arrow
                  / A–D keys.
                </p>
                <button
                  type="button"
                  onClick={startGame}
                  className="mt-6 px-6 py-2.5 rounded-md bg-ink text-canvas font-semibold text-sm hover:bg-white transition-colors duration-150"
                >
                  Launch Defense
                </button>
              </div>
            )}

            {/* Fun Mandatory Hire Modal on Game Over (Preserved Signature Detail) */}
            {!isPlaying && serverHp === 0 && (
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="breach-modal-title"
                className="absolute inset-0 bg-[#0A0B0D]/95 flex flex-col items-center justify-center p-6 text-center z-30 overscroll-contain"
              >
                <p className="font-mono text-xs text-brass mb-2">
                  Incident Report
                </p>
                <h3
                  id="breach-modal-title"
                  className="font-display text-2xl font-semibold text-ink"
                >
                  System Breach Detected
                </h3>
                <p className="mt-2 font-mono text-xs text-ink-secondary tabular-nums">
                  Final Score: <span className="text-ink">{score}</span> — Rank:{" "}
                  <span className="text-brass">{rankTitle}</span>
                </p>
                <div className="mt-4 bg-surface border border-hairline rounded-md p-4 max-w-sm">
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    Your servers were breached. To prevent future production
                    outages, you{" "}
                    <span className="text-ink font-semibold underline decoration-brass">
                      must
                    </span>{" "}
                    hire {profile.fullName} right away.
                  </p>
                </div>

                <div className="mt-5 flex flex-col sm:flex-row items-center gap-3 w-full max-w-sm">
                  <button
                    type="button"
                    onClick={() => setServerHp(100)}
                    className="w-full sm:flex-1 py-2.5 px-4 rounded-md border border-hairline-strong bg-surface text-ink font-medium text-xs sm:text-sm hover:border-brass transition-colors duration-150"
                  >
                    Yes, Let’s Talk
                  </button>
                  <a
                    href={profile.arcadeWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setServerHp(100)}
                    className="w-full sm:flex-1 py-2.5 px-4 rounded-md bg-ink text-canvas font-semibold text-xs sm:text-sm hover:bg-white transition-colors duration-150 text-center"
                  >
                    Yes, Message on WhatsApp
                  </a>
                </div>
              </div>
            )}

            {/* Mobile Controls */}
            {isPlaying && (
              <div className="absolute bottom-3 left-4 right-4 flex justify-between sm:hidden z-20">
                <button
                  type="button"
                  aria-label="Move left"
                  onClick={moveLeft}
                  className="w-11 h-11 rounded-md bg-surface/90 border border-hairline-strong text-ink font-semibold text-base flex items-center justify-center"
                >
                  ◀
                </button>
                <button
                  type="button"
                  onClick={fireLaser}
                  className="px-4 h-11 rounded-md bg-ink text-canvas font-semibold text-xs flex items-center justify-center"
                >
                  Fire
                </button>
                <button
                  type="button"
                  aria-label="Move right"
                  onClick={moveRight}
                  className="w-11 h-11 rounded-md bg-surface/90 border border-hairline-strong text-ink font-semibold text-base flex items-center justify-center"
                >
                  ▶
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Arcade;
