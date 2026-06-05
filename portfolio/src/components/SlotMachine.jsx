import { useState, useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";
import { personalInfo } from "../data/portfolio";

const SYMBOLS = ["☕", "⚡", "🚀", "💻", "🎯", "🔥", "⭐"];
const WIN_SYMBOL = "🚀";

export default function SlotMachine() {
  const [isOpen, setIsOpen] = useState(false);
  const [reels, setReels] = useState(["☕", "⚡", "🚀"]);
  const [spinning, setSpinning] = useState(false);
  const [won, setWon] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState("Match 3 to unlock my number!");
  const intervalRefs = useRef([]);

  const spin = () => {
    if (spinning || won) return;

    setSpinning(true);
    setMessage("");
    setAttempts((prev) => prev + 1);

    // Determine if this spin should be a win
    // Win on 3rd-5th attempt (random within range)
    const shouldWin = attempts >= 2 && Math.random() < 0.5 || attempts >= 4;

    // Animate reels spinning
    const spinDurations = [800, 1200, 1600];
    const finalSymbols = shouldWin
      ? [WIN_SYMBOL, WIN_SYMBOL, WIN_SYMBOL]
      : getLosingCombination();

    // Start all reels spinning rapidly
    intervalRefs.current = spinDurations.map((_, i) => {
      return setInterval(() => {
        setReels((prev) => {
          const newReels = [...prev];
          newReels[i] = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
          return newReels;
        });
      }, 80);
    });

    // Stop reels one by one
    spinDurations.forEach((duration, i) => {
      setTimeout(() => {
        clearInterval(intervalRefs.current[i]);
        setReels((prev) => {
          const newReels = [...prev];
          newReels[i] = finalSymbols[i];
          return newReels;
        });

        // After last reel stops
        if (i === 2) {
          setTimeout(() => {
            setSpinning(false);
            if (shouldWin) {
              setWon(true);
              setMessage("🎉 YOU WON!");
            } else {
              setMessage(getLosingMessage());
            }
          }, 200);
        }
      }, duration);
    });
  };

  const getLosingCombination = () => {
    // Ensure at least one symbol is different
    const result = [];
    for (let i = 0; i < 3; i++) {
      result.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
    }
    // Make sure it's not accidentally a win
    if (result[0] === result[1] && result[1] === result[2]) {
      result[2] = SYMBOLS[(SYMBOLS.indexOf(result[2]) + 1) % SYMBOLS.length];
    }
    return result;
  };

  const getLosingMessage = () => {
    const messages = [
      "Almost! Try again 🎲",
      "So close! One more spin? 🍀",
      "Not quite... keep going! 💪",
      "The reels are warming up... 🔥",
      "Lady luck is near! 🎯",
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  // Cleanup intervals on unmount
  useEffect(() => {
    return () => {
      intervalRefs.current.forEach((id) => clearInterval(id));
    };
  }, []);

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 left-8 z-50 w-10 h-10 rounded-full bg-cyan/10 border border-cyan/40 text-cyan flex items-center justify-center hover:bg-cyan/20 transition-all hover:scale-110 active:scale-95"
        aria-label="Play slot machine"
        title="🎰 Try your luck!"
      >
        <span className="text-lg">🎰</span>
      </button>

      {/* Slot machine overlay */}
      <div
        className={`fixed inset-0 z-[200] flex items-center justify-center p-4 transition-all duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />

        {/* Machine */}
        <div
          className={`relative w-full max-w-sm bg-navy-light border border-navy-lighter rounded-2xl shadow-2xl overflow-hidden transition-transform duration-300 ${
            isOpen ? "scale-100" : "scale-90"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-navy-lighter">
            <h3 className="text-white-bright font-bold text-lg">
              🎰 Lucky Spin
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate hover:text-white-bright transition-colors"
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 flex flex-col items-center">
            <p className="text-slate text-sm mb-6 text-center">
              Match 3 symbols to unlock my phone number!
            </p>

            {/* Reels */}
            <div className="flex gap-3 mb-6">
              {reels.map((symbol, i) => (
                <div
                  key={i}
                  className={`w-20 h-20 bg-navy border-2 rounded-xl flex items-center justify-center text-4xl transition-all ${
                    spinning
                      ? "border-cyan/50 shadow-[0_0_15px_rgba(100,255,218,0.2)]"
                      : won
                      ? "border-cyan shadow-[0_0_20px_rgba(100,255,218,0.4)]"
                      : "border-navy-lighter"
                  }`}
                >
                  {symbol}
                </div>
              ))}
            </div>

            {/* Message */}
            <p
              className={`text-sm font-mono mb-6 text-center min-h-[20px] ${
                won ? "text-cyan font-bold text-lg" : "text-slate-light"
              }`}
            >
              {message}
            </p>

            {/* Win state - reveal number */}
            {won && (
              <div className="bg-cyan/10 border border-cyan/30 rounded-lg p-4 mb-4 text-center animate-pulse">
                <p className="text-cyan text-xs font-mono uppercase tracking-wider mb-1">
                  Unlocked!
                </p>
                <a
                  href={`tel:+91${personalInfo.phone}`}
                  className="text-white-bright text-xl font-bold font-mono hover:text-cyan transition-colors"
                >
                  +91 {personalInfo.phone}
                </a>
                <p className="text-slate text-xs mt-2">
                  Or just email me at{" "}
                  <a href={`mailto:${personalInfo.email}`} className="text-cyan hover:underline">
                    {personalInfo.email}
                  </a>
                </p>
              </div>
            )}

            {/* Spin button */}
            {!won && (
              <button
                onClick={spin}
                disabled={spinning}
                className={`w-full py-3 rounded-lg font-mono font-bold text-sm transition-all ${
                  spinning
                    ? "bg-navy-lighter text-slate cursor-not-allowed"
                    : "bg-cyan text-navy hover:bg-cyan-dark hover:shadow-[0_0_25px_rgba(100,255,218,0.3)] active:scale-95"
                }`}
              >
                {spinning ? "Spinning..." : "🎲 SPIN"}
              </button>
            )}

            {/* Attempts counter */}
            <p className="text-slate/50 text-xs font-mono mt-4">
              Attempts: {attempts}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
