import { useState, useEffect, useRef, useCallback } from "react";
import { FiX } from "react-icons/fi";
import { personalInfo } from "../data/portfolio";

const GAME_WIDTH = 320;
const GAME_HEIGHT = 480;
const SHIP_SIZE = 20;
const ASTEROID_SIZE = 18;
const WIN_TIME = 15; // seconds to survive

export default function SpaceGame() {
  const [isOpen, setIsOpen] = useState(false);
  const [gameState, setGameState] = useState("idle"); // idle | playing | won | lost
  const [timeLeft, setTimeLeft] = useState(WIN_TIME);
  const [score, setScore] = useState(0);
  const canvasRef = useRef(null);
  const gameLoopRef = useRef(null);
  const shipRef = useRef({ x: GAME_WIDTH / 2, y: GAME_HEIGHT - 50 });
  const asteroidsRef = useRef([]);
  const starsRef = useRef([]);
  const timeRef = useRef(WIN_TIME);
  const frameRef = useRef(0);
  const touchXRef = useRef(null);

  // Initialize stars background
  useEffect(() => {
    starsRef.current = Array.from({ length: 50 }, () => ({
      x: Math.random() * GAME_WIDTH,
      y: Math.random() * GAME_HEIGHT,
      speed: 0.5 + Math.random() * 1.5,
      size: Math.random() * 1.5 + 0.5,
    }));
  }, []);

  const spawnAsteroid = useCallback(() => {
    asteroidsRef.current.push({
      x: Math.random() * (GAME_WIDTH - ASTEROID_SIZE * 2) + ASTEROID_SIZE,
      y: -ASTEROID_SIZE,
      speed: 2 + Math.random() * 3 + (WIN_TIME - timeRef.current) * 0.15,
      size: ASTEROID_SIZE * (0.7 + Math.random() * 0.6),
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.1,
    });
  }, []);

  const startGame = () => {
    setGameState("playing");
    setTimeLeft(WIN_TIME);
    setScore(0);
    timeRef.current = WIN_TIME;
    frameRef.current = 0;
    asteroidsRef.current = [];
    shipRef.current = { x: GAME_WIDTH / 2, y: GAME_HEIGHT - 50 };
  };

  // Mouse/touch movement
  const handlePointerMove = useCallback(
    (e) => {
      if (gameState !== "playing") return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const scaleX = GAME_WIDTH / rect.width;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const x = (clientX - rect.left) * scaleX;
      shipRef.current.x = Math.max(
        SHIP_SIZE,
        Math.min(GAME_WIDTH - SHIP_SIZE, x)
      );
    },
    [gameState]
  );

  // Game loop
  useEffect(() => {
    if (gameState !== "playing") return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let lastTime = Date.now();
    let spawnTimer = 0;

    const loop = () => {
      const now = Date.now();
      const delta = (now - lastTime) / 1000;
      lastTime = now;
      frameRef.current++;

      // Timer
      timeRef.current -= delta;
      setTimeLeft(Math.max(0, Math.ceil(timeRef.current)));

      if (timeRef.current <= 0) {
        setGameState("won");
        return;
      }

      // Spawn asteroids (more frequent as time passes)
      spawnTimer += delta;
      const spawnRate = Math.max(0.3, 0.8 - (WIN_TIME - timeRef.current) * 0.03);
      if (spawnTimer > spawnRate) {
        spawnAsteroid();
        spawnTimer = 0;
      }

      // Update asteroids
      asteroidsRef.current = asteroidsRef.current.filter((a) => {
        a.y += a.speed;
        a.rotation += a.rotSpeed;
        return a.y < GAME_HEIGHT + 30;
      });

      // Collision detection
      const ship = shipRef.current;
      for (const asteroid of asteroidsRef.current) {
        const dx = ship.x - asteroid.x;
        const dy = ship.y - asteroid.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < SHIP_SIZE * 0.7 + asteroid.size * 0.5) {
          setGameState("lost");
          return;
        }
      }

      // Score
      setScore(Math.floor((WIN_TIME - timeRef.current) * 10));

      // Update stars
      starsRef.current.forEach((star) => {
        star.y += star.speed;
        if (star.y > GAME_HEIGHT) {
          star.y = 0;
          star.x = Math.random() * GAME_WIDTH;
        }
      });

      // Draw
      ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      // Background
      ctx.fillStyle = "#0a192f";
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      // Stars
      starsRef.current.forEach((star) => {
        ctx.fillStyle = `rgba(100, 255, 218, ${0.3 + star.size * 0.2})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Asteroids
      asteroidsRef.current.forEach((a) => {
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.rotation);
        ctx.fillStyle = "#1d3461";
        ctx.strokeStyle = "#8892b0";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        const sides = 6;
        for (let i = 0; i < sides; i++) {
          const angle = (i / sides) * Math.PI * 2;
          const r = a.size * (0.8 + Math.random() * 0.05);
          const px = Math.cos(angle) * r;
          const py = Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      // Ship (triangle)
      ctx.save();
      ctx.translate(ship.x, ship.y);
      ctx.fillStyle = "#64ffda";
      ctx.shadowColor = "#64ffda";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(0, -SHIP_SIZE);
      ctx.lineTo(-SHIP_SIZE * 0.7, SHIP_SIZE * 0.6);
      ctx.lineTo(SHIP_SIZE * 0.7, SHIP_SIZE * 0.6);
      ctx.closePath();
      ctx.fill();

      // Engine glow
      ctx.fillStyle = "rgba(100, 255, 218, 0.4)";
      ctx.beginPath();
      ctx.moveTo(-6, SHIP_SIZE * 0.6);
      ctx.lineTo(6, SHIP_SIZE * 0.6);
      ctx.lineTo(0, SHIP_SIZE * 0.6 + 8 + Math.random() * 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      gameLoopRef.current = requestAnimationFrame(loop);
    };

    gameLoopRef.current = requestAnimationFrame(loop);

    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameState, spawnAsteroid]);

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 left-8 z-50 w-10 h-10 rounded-full bg-cyan/10 border border-cyan/40 text-cyan flex items-center justify-center hover:bg-cyan/20 transition-all hover:scale-110 active:scale-95"
        aria-label="Play game"
        title="🎮 Play to unlock contact!"
      >
        <span className="text-lg">🎮</span>
      </button>

      {/* Game overlay */}
      <div
        className={`fixed inset-0 z-[200] flex items-center justify-center p-4 transition-all duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/85 backdrop-blur-sm"
          onClick={() => {
            setIsOpen(false);
            setGameState("idle");
          }}
        />

        {/* Game container */}
        <div
          className={`relative w-full max-w-[360px] bg-navy-light border border-navy-lighter rounded-2xl shadow-2xl overflow-hidden transition-transform duration-300 ${
            isOpen ? "scale-100" : "scale-90"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-navy-lighter">
            <h3 className="text-white-bright font-bold text-sm font-mono">
              🚀 ASTEROID DODGE
            </h3>
            <button
              onClick={() => {
                setIsOpen(false);
                setGameState("idle");
              }}
              className="text-slate hover:text-white-bright transition-colors"
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Game area */}
          <div className="relative flex flex-col items-center p-4">
            {/* HUD */}
            {gameState === "playing" && (
              <div className="w-full flex justify-between items-center mb-2 px-2">
                <span className="text-cyan font-mono text-xs">
                  SCORE: {score}
                </span>
                <span
                  className={`font-mono text-xs font-bold ${
                    timeLeft <= 5 ? "text-red-400 animate-pulse" : "text-white-bright"
                  }`}
                >
                  {timeLeft}s
                </span>
              </div>
            )}

            {/* Canvas */}
            <canvas
              ref={canvasRef}
              width={GAME_WIDTH}
              height={GAME_HEIGHT}
              className="rounded-lg border border-navy-lighter w-full max-w-[320px] touch-none"
              style={{ aspectRatio: `${GAME_WIDTH}/${GAME_HEIGHT}` }}
              onMouseMove={handlePointerMove}
              onTouchMove={handlePointerMove}
            />

            {/* Idle state */}
            {gameState === "idle" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-navy/90 rounded-lg m-4 mt-8">
                <p className="text-4xl mb-4">🚀</p>
                <h4 className="text-white-bright font-bold text-lg mb-2">
                  Asteroid Dodge
                </h4>
                <p className="text-slate text-xs text-center px-6 mb-1">
                  Survive {WIN_TIME} seconds to unlock my contact info!
                </p>
                <p className="text-slate/60 text-xs text-center px-6 mb-6">
                  Move your mouse (or finger) to dodge asteroids.
                </p>
                <button
                  onClick={startGame}
                  className="bg-cyan text-navy font-bold font-mono text-sm px-8 py-3 rounded-lg hover:bg-cyan-dark transition-all active:scale-95 hover:shadow-[0_0_20px_rgba(100,255,218,0.3)]"
                >
                  START GAME
                </button>
              </div>
            )}

            {/* Won state */}
            {gameState === "won" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-navy/90 rounded-lg m-4 mt-8">
                <p className="text-4xl mb-3">🎉</p>
                <h4 className="text-cyan font-bold text-xl mb-2">YOU WON!</h4>
                <p className="text-slate text-xs mb-4">
                  Score: {score} • Survived {WIN_TIME}s
                </p>
                <div className="bg-cyan/10 border border-cyan/30 rounded-lg p-4 mb-4 text-center">
                  <p className="text-cyan text-xs font-mono uppercase tracking-wider mb-1">
                    🔓 Contact Unlocked
                  </p>
                  <a
                    href={`tel:+91${personalInfo.phone}`}
                    className="text-white-bright text-lg font-bold font-mono hover:text-cyan transition-colors block"
                  >
                    +91 {personalInfo.phone}
                  </a>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-slate text-xs hover:text-cyan transition-colors mt-1 block"
                  >
                    {personalInfo.email}
                  </a>
                </div>
                <button
                  onClick={startGame}
                  className="text-cyan text-xs font-mono hover:underline"
                >
                  Play again?
                </button>
              </div>
            )}

            {/* Lost state */}
            {gameState === "lost" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-navy/90 rounded-lg m-4 mt-8">
                <p className="text-4xl mb-3">💥</p>
                <h4 className="text-red-400 font-bold text-lg mb-2">
                  GAME OVER
                </h4>
                <p className="text-slate text-xs mb-1">Score: {score}</p>
                <p className="text-slate/60 text-xs mb-6">
                  Survived {WIN_TIME - Math.ceil(timeRef.current)}s / {WIN_TIME}s
                </p>
                <button
                  onClick={startGame}
                  className="bg-cyan text-navy font-bold font-mono text-sm px-8 py-3 rounded-lg hover:bg-cyan-dark transition-all active:scale-95"
                >
                  TRY AGAIN
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
