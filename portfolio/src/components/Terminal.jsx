import { useState, useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";
import { personalInfo, about, skills } from "../data/portfolio";

const COMMANDS = {
  help: () => `Available commands:
  about       - Who am I
  skills      - My tech stack
  projects    - Things I've built
  experience  - Work history
  achievements- Milestones & stats
  contact     - How to reach me
  education   - Academic background
  hobbies     - What I do for fun
  game        - Play a mini game
  sudo hire anshul - 😏
  clear       - Clear terminal
  exit        - Close terminal`,

  about: () => `> ${about.bio}

${about.bio2}`,

  skills: () => {
    return Object.entries(skills)
      .map(([cat, items]) => `[${cat}]\n  ${items.join(", ")}`)
      .join("\n\n");
  },

  projects: () => `> Featured Projects:

1. Full-Stack eCommerce Platform
   Live: https://ecom-frontend-mv6g.onrender.com
   Stack: Spring Boot, React, Redux, PostgreSQL, Stripe

2. ResumeLens – AI Resume Analyzer
   Live: https://resume-analyser-i9y1.onrender.com
   Stack: FastAPI, MongoDB, Redis, Docker, Gemini AI

3. Hotel Simulation
   Stack: C, IPC, Process Synchronization

4. Omnifood - https://anshulomnifood.netlify.app/
5. Pig Game - https://thepiggameanshul.netlify.app/`,

  experience: () => `> Work Experience:

[Nielsen] MTS-I | July 2025 – Present | Bangalore
  • NL entity resolution API over OpenSearch (600+ users, p95 390ms)
  • 15-task Airflow DAG orchestrating transient EMR + Spark
  • Reduced daily writes from 162M+ to ~2M rows (98.7%)
  • Built a personal MCP server (FastMCP, 20+ tools)

[Texas Instruments] Embedded Software Intern | Aug–Dec 2024 | Bangalore
  • Python I2C communication, automation tooling`,

  achievements: () => `> Achievements:

  🏆 LeetCode: 572 problems solved
  📈 Peak contest rating: 1838`,

  contact: () => `> Get in touch:

  Email    : ${personalInfo.email}
  LinkedIn : ${personalInfo.linkedin}
  GitHub   : ${personalInfo.github}
  LeetCode : ${personalInfo.leetcode}`,

  education: () => `> Education:

  BITS Pilani (Aug 2021 – May 2025)
  B.E., Electronics and Electrical Engineering
  GPA: 8.03`,

  hobbies: () => `> Outside of code:

  🎮 Gaming (always down for a match)
  🏋️ Gym
  🏊 Swimming (competed at district level)
  🏫 Former Head Boy`,

  "sudo hire anshul": () => `
  ✅ Permission granted.
  
  Hiring Anshul Singh Chauhan...
  Loading skills........... done
  Loading experience....... done
  Loading motivation....... ████████████ 100%
  
  🎉 Congratulations! You've made an excellent decision.
  📧 Send offer to: ${personalInfo.email}`,

  game: () => `🐍 Snake Game Controls:
  Use arrow keys to play!
  (Just kidding... coming soon 😄)
  
  But hey, check out my actual game: https://thepiggameanshul.netlify.app/`,
};

export default function Terminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState([
    {
      type: "output",
      text: `Welcome to AnshulOS v1.0.0
Type "help" for available commands.\n`,
    },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "`" && !isOpen) {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();

    if (!cmd) return;

    const newHistory = [
      ...history,
      { type: "input", text: `visitor@anshul:~$ ${input}` },
    ];

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    if (cmd === "exit") {
      setIsOpen(false);
      setInput("");
      return;
    }

    const commandFn = COMMANDS[cmd];
    if (commandFn) {
      newHistory.push({ type: "output", text: commandFn() });
    } else {
      newHistory.push({
        type: "error",
        text: `command not found: ${input}. Type "help" for available commands.`,
      });
    }

    setHistory(newHistory);
    setInput("");
  };

  return (
    <>
      {/* Terminal overlay */}
      <div
        className={`fixed inset-0 z-[200] flex items-center justify-center p-4 transition-all duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />

        {/* Terminal window */}
        <div
          className={`relative w-full max-w-2xl h-[70vh] max-h-[500px] bg-[#0d1117] border border-navy-lighter rounded-lg shadow-2xl flex flex-col overflow-hidden transition-transform duration-300 ${
            isOpen ? "scale-100" : "scale-95"
          }`}
        >
          {/* Title bar */}
          <div className="flex items-center justify-between px-4 py-2 bg-navy-light border-b border-navy-lighter">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400"
                />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-slate text-xs font-mono ml-3">
                visitor@anshul:~
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate hover:text-white-bright transition-colors"
            >
              <FiX size={14} />
            </button>
          </div>

          {/* Terminal body */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 font-mono text-sm"
          >
            {history.map((item, i) => (
              <div key={i} className="mb-1">
                {item.type === "input" && (
                  <p className="text-green-400 whitespace-pre-wrap">{item.text}</p>
                )}
                {item.type === "output" && (
                  <p className="text-slate-light whitespace-pre-wrap">{item.text}</p>
                )}
                {item.type === "error" && (
                  <p className="text-red-400 whitespace-pre-wrap">{item.text}</p>
                )}
              </div>
            ))}

            {/* Input line */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <span className="text-green-400 flex-shrink-0">
                visitor@anshul:~$
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent text-white-bright outline-none font-mono text-sm caret-cyan"
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
