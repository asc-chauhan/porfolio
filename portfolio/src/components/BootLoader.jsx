import { useState, useEffect } from "react";

const bootLines = [
  { text: "[sys] initializing portfolio...", delay: 0 },
  { text: "[mod] loading components ✓", delay: 400 },
  { text: "[mod] mounting experience ✓", delay: 800 },
  { text: "[mod] connecting projects ✓", delay: 1200 },
  { text: "[mod] loading skills ✓", delay: 1600 },
  { text: "[net] establishing connections ✓", delay: 2000 },
  { text: "[sys] all systems online", delay: 2400 },
  { text: "", delay: 2800 },
];

export default function BootLoader({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    bootLines.forEach((line, i) => {
      setTimeout(() => {
        if (line.text) {
          setVisibleLines((prev) => [...prev, line.text]);
        }
        if (i === bootLines.length - 1) {
          setDone(true);
          setTimeout(onComplete, 600);
        }
      }, line.delay);
    });
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-navy flex items-center justify-center px-6">
      <div className="max-w-md w-full">
        <div className="font-mono text-xs space-y-1.5">
          {visibleLines.map((line, i) => (
            <p
              key={i}
              className={`${
                line.includes("✓") ? "text-cyan" : "text-slate"
              } animate-[fadeIn_0.3s_ease]`}
            >
              {line}
            </p>
          ))}
          {!done && (
            <span className="inline-block w-2 h-4 bg-cyan animate-pulse" />
          )}
        </div>
        {done && (
          <div className="mt-6 text-center">
            <p className="text-cyan font-mono text-sm font-bold animate-pulse">
              {">"} ready_
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
