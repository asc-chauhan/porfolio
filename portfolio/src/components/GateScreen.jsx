import { useState, useEffect, useRef } from "react";

const SYMBOLS = ["☕", "⚡", "🚀", "💻", "🎯", "🔥", "⭐", "🎮"];
const WIN_SYMBOL = "🚀";

export default function GateScreen({ onUnlock }) {
  const [reels, setReels] = useState(["?", "?", "?"]);
  const [spinning, setSpinning] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const intervalRefs = useRef([]);

  const spin = () => {
    if (spinning || unlocked) return;

    setSpinning(true);
    setMessage("");
    setAttempts((prev) => prev + 1);

    // Win on 2nd attempt always
    const shouldWin = attempts >= 1;

    const spinDurations = [600, 1000, 1400];
    const finalSymbols = shouldWin
      ? [WIN_SYMBOL, WIN_SYMBOL, WIN_SYMBOL]
      : getLosingCombination();

    // Start spinning
    intervalRefs.current = spinDurations.map((_, i) => {
      return setInterval(() => {
        setReels((prev) => {
          const newReels = [...prev];
          newReels[i] = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
          return newReels;
        });
      }, 70);
    });

    // Stop reels sequentially
    spinDurations.forEach((duration, i) => {
      setTimeout(() => {
        clearInterval(intervalRefs.current[i]);
        setReels((prev) => {
          const newReels = [...prev];
          newReels[i] = finalSymbols[i];
          return newReels;
        });

        if (i === 2) {
          setTimeout(() => {
            setSpinning(false);
            if (shouldWin) {
              setUnlocked(true);
              setMessage("🎉 ACCESS GRANTED");
              // Delay before revealing portfolio
              setTimeout(() => {
                onUnlock();
              }, 1500);
            } else {
              setMessage(getLosingMessage());
            }
          }, 200);
        }
      }, duration);
    });
  };

  const getLosingCombination = () => {
    const result = [];
    for (let i = 0; i < 3; i++) {
      result.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
    }
    if (result[0] === result[1] && result[1] === result[2]) {
      result[2] = SYMBOLS[(SYMBOLS.indexOf(result[2]) + 1) % SYMBOLS.length];
    }
    return result;
  };

  const getLosingMessage = () => {
    const messages = [
      "Not quite... try again! 🎲",
      "Almost there! One more? 🍀",
      "The reels like you... keep going! 💪",
      "So close! You've got this 🔥",
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  useEffect(() => {
    return () => {
      intervalRefs.current.forEach((id) => clearInterval(id));
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] bg-navy flex flex-col items-center justify-center px-6">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-sm w-full">
        {/* Header */}
        <p className="text-cyan font-mono text-xs uppercase tracking-widest mb-2">
          // access terminal
        </p>
        <h1 className="text-white-bright text-3xl md:text-4xl font-bold mb-2 text-center">
          Spin to Enter
        </h1>
        <p className="text-slate text-sm text-center mb-8">
          Match 3 to unlock my portfolio
        </p>

        {/* Reels */}
        <div className="flex gap-3 mb-6">
          {reels.map((symbol, i) => (
            <div
              key={i}
              className={`w-24 h-24 bg-navy-light border-2 rounded-xl flex items-center justify-center text-5xl transition-all ${
                spinning
                  ? "border-cyan/40 shadow-[0_0_20px_rgba(100,255,218,0.15)]"
                  : unlocked
                  ? "border-cyan shadow-[0_0_30px_rgba(100,255,218,0.4)]"
                  : "border-navy-lighter"
              }`}
            >
              <span className={spinning ? "animate-bounce" : ""}>{symbol}</span>
            </div>
          ))}
        </div>

        {/* Message */}
        <p
          className={`text-sm font-mono mb-6 text-center min-h-[24px] transition-all ${
            unlocked
              ? "text-cyan font-bold text-lg"
              : "text-slate-light"
          }`}
        >
          {message}
        </p>

        {/* Spin button */}
        {!unlocked && (
          <button
            onClick={spin}
            disabled={spinning}
            className={`w-full max-w-[200px] py-3 rounded-lg font-mono font-bold text-sm transition-all ${
              spinning
                ? "bg-navy-lighter text-slate cursor-not-allowed"
                : "bg-cyan text-navy hover:bg-cyan-dark hover:shadow-[0_0_30px_rgba(100,255,218,0.3)] active:scale-95"
            }`}
          >
            {spinning ? "Spinning..." : "🎰 SPIN"}
          </button>
        )}

        {/* Unlocked animation */}
        {unlocked && (
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 border-2 border-cyan border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-slate text-xs font-mono">Loading portfolio...</p>
          </div>
        )}

        {/* Skip option - always visible */}
        {!unlocked && (
          <button
            onClick={onUnlock}
            className="mt-6 text-slate/40 text-xs font-mono hover:text-slate transition-colors"
          >
            skip →
          </button>
        )}

        {/* Attempts */}
        {attempts > 0 && !unlocked && (
          <p className="text-slate/30 text-xs font-mono mt-4">
            Attempts: {attempts}
          </p>
        )}
      </div>
    </div>
  );
}
