import { useState, useEffect, useRef, useCallback } from "react";
import { personalInfo } from "../data/portfolio";
import { useScrollFadeIn } from "../hooks/useScrollAnimation";
import { FiCopy, FiCheck } from "react-icons/fi";

const GAME_WIDTH = 320;
const GAME_HEIGHT = 400;
const SHIP_SIZE = 18;
const ASTEROID_SIZE = 16;
const WIN_TIME = 15;

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="ml-2 text-slate hover:text-cyan transition-colors inline-flex items-center"
      aria-label="Copy"
      title="Copy"
    >
      {copied ? <FiCheck size={14} className="text-cyan" /> : <FiCopy size={14} />}
    </button>
  );
}

export default function Contact() {
  const sectionRef = useScrollFadeIn();
  const [gameState, setGameState] = useState("idle"); // idle | playing | won | lost
  const [timeLeft, setTimeLeft] = useState(WIN_TIME);
  const [score, setScore] = useState(0);
  const canvasRef = useRef(null);
  const gameLoopRef = useRef(null);
  const shipRef = useRef({ x: GAME_WIDTH / 2, y: GAME_HEIGHT - 40 });
  const asteroidsRef = useRef([]);
  const starsRef = useRef([]);
  const timeRef = useRef(WIN_TIME);

  useEffect(() => {
    starsRef.current = Array.from({ length: 40 }, () => ({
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
    asteroidsRef.current = [];
    shipRef.current = { x: GAME_WIDTH / 2, y: GAME_HEIGHT - 40 };
  };

  const handlePointerMove = useCallback(
    (e) => {
      if (gameState !== "playing") return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const scaleX = GAME_WIDTH / rect.width;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const x = (clientX - rect.left) * scaleX;
      shipRef.current.x = Math.max(SHIP_SIZE, Math.min(GAME_WIDTH - SHIP_SIZE, x));
    },
    [gameState]
  );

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

      timeRef.current -= delta;
      setTimeLeft(Math.max(0, Math.ceil(timeRef.current)));

      if (timeRef.current <= 0) {
        setGameState("won");
        return;
      }

      spawnTimer += delta;
      const spawnRate = Math.max(0.3, 0.8 - (WIN_TIME - timeRef.current) * 0.03);
      if (spawnTimer > spawnRate) {
        spawnAsteroid();
        spawnTimer = 0;
      }

      asteroidsRef.current = asteroidsRef.current.filter((a) => {
        a.y += a.speed;
        a.rotation += a.rotSpeed;
        return a.y < GAME_HEIGHT + 30;
      });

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

      setScore(Math.floor((WIN_TIME - timeRef.current) * 10));

      starsRef.current.forEach((star) => {
        star.y += star.speed;
        if (star.y > GAME_HEIGHT) {
          star.y = 0;
          star.x = Math.random() * GAME_WIDTH;
        }
      });

      // Draw
      ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
      ctx.fillStyle = "#0a192f";
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      starsRef.current.forEach((star) => {
        ctx.fillStyle = `rgba(100, 255, 218, ${0.3 + star.size * 0.2})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      asteroidsRef.current.forEach((a) => {
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.rotation);
        ctx.fillStyle = "#1d3461";
        ctx.strokeStyle = "#8892b0";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2;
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
      ctx.fillStyle = "rgba(100, 255, 218, 0.4)";
      ctx.beginPath();
      ctx.moveTo(-5, SHIP_SIZE * 0.6);
      ctx.lineTo(5, SHIP_SIZE * 0.6);
      ctx.lineTo(0, SHIP_SIZE * 0.6 + 7 + Math.random() * 4);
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
    <section id="contact" className="py-24 px-6">
      <div ref={sectionRef} className="max-w-2xl mx-auto text-center">
        <p className="text-cyan font-mono text-sm mb-4">05. What's Next?</p>
        <h2 className="text-3xl md:text-4xl font-bold text-white-bright mb-6">
          Get In Touch
        </h2>
        <p className="text-slate leading-relaxed mb-10">
          Survive 15 seconds to unlock my contact info. Or just use the links below 😉
        </p>

        {/* Game area */}
        <div className="relative inline-block mb-8">
          {/* HUD */}
          {gameState === "playing" && (
            <div className="flex justify-between items-center mb-2 px-1">
              <span className="text-cyan font-mono text-xs">SCORE: {score}</span>
              <span
                className={`font-mono text-xs font-bold ${
                  timeLeft <= 5 ? "text-red-400 animate-pulse" : "text-white-bright"
                }`}
              >
                {timeLeft}s
              </span>
            </div>
          )}

          <canvas
            ref={canvasRef}
            width={GAME_WIDTH}
            height={GAME_HEIGHT}
            className="rounded-lg border border-navy-lighter w-full max-w-[320px] touch-none"
            style={{ aspectRatio: `${GAME_WIDTH}/${GAME_HEIGHT}` }}
            onMouseMove={handlePointerMove}
            onTouchMove={handlePointerMove}
          />

          {/* Idle overlay */}
          {gameState === "idle" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-navy/90 rounded-lg">
              <p className="text-4xl mb-3">🚀</p>
              <h4 className="text-white-bright font-bold text-lg mb-2">
                Asteroid Dodge
              </h4>
              <p className="text-slate text-xs text-center px-6 mb-1">
                Survive {WIN_TIME}s to unlock my contact!
              </p>
              <p className="text-slate/60 text-xs text-center px-6 mb-5">
                Move mouse or finger to dodge.
              </p>
              <button
                onClick={startGame}
                className="bg-cyan text-navy font-bold font-mono text-sm px-8 py-3 rounded-lg hover:bg-cyan-dark transition-all active:scale-95"
              >
                START GAME
              </button>
            </div>
          )}

          {/* Won overlay */}
          {gameState === "won" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-navy/90 rounded-lg">
              <p className="text-4xl mb-2">🎉</p>
              <h4 className="text-cyan font-bold text-xl mb-2">YOU WON!</h4>
              <p className="text-slate text-xs mb-4">Score: {score}</p>
              <div className="bg-cyan/10 border border-cyan/30 rounded-lg p-4 mb-3 text-center">
                <p className="text-cyan text-xs font-mono uppercase tracking-wider mb-2">
                  🔓 Contact Unlocked
                </p>
                <div className="flex items-center justify-center mb-1">
                  <a
                    href={`tel:+91${personalInfo.phone}`}
                    className="text-white-bright text-lg font-bold font-mono hover:text-cyan transition-colors"
                  >
                    +91 {personalInfo.phone}
                  </a>
                  <CopyButton text={`+91${personalInfo.phone}`} />
                </div>
                <div className="flex items-center justify-center">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-slate text-xs hover:text-cyan transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                  <CopyButton text={personalInfo.email} />
                </div>
              </div>
              <button
                onClick={startGame}
                className="text-cyan text-xs font-mono hover:underline"
              >
                Play again?
              </button>
            </div>
          )}

          {/* Lost overlay */}
          {gameState === "lost" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-navy/90 rounded-lg">
              <p className="text-4xl mb-2">💥</p>
              <h4 className="text-red-400 font-bold text-lg mb-2">GAME OVER</h4>
              <p className="text-slate text-xs mb-4">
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

        {/* Fallback contact links */}
        <p className="text-slate/60 text-xs mb-4">Or just reach out directly:</p>
        <div className="flex items-center justify-center gap-4">
          <a
            href={`mailto:${personalInfo.email}`}
            className="border border-cyan text-cyan px-6 py-2 rounded font-mono text-sm hover:bg-cyan/10 transition-colors"
          >
            Email
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-slate/40 text-slate-light px-6 py-2 rounded font-mono text-sm hover:border-cyan/40 hover:text-cyan transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
