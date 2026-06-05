import { personalInfo } from "../data/portfolio";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";

export default function SocialSidebar() {
  return (
    <>
      {/* Left sidebar - social links */}
      <div className="hidden md:flex fixed bottom-0 left-8 z-40 flex-col items-center gap-5 after:content-[''] after:w-[1px] after:h-24 after:bg-slate">
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full border border-slate/40 flex items-center justify-center text-[#e6edf3] hover:text-white hover:border-white/60 hover:-translate-y-1 transition-all"
          aria-label="GitHub"
        >
          <FiGithub size={16} />
        </a>
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full border border-slate/40 flex items-center justify-center text-[#0a66c2] hover:text-[#0a66c2] hover:border-[#0a66c2]/60 hover:-translate-y-1 transition-all"
          aria-label="LinkedIn"
        >
          <FiLinkedin size={16} />
        </a>
        <a
          href={personalInfo.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full border border-slate/40 flex items-center justify-center text-[#ffa116] hover:text-[#ffa116] hover:border-[#ffa116]/60 hover:-translate-y-1 transition-all"
          aria-label="LeetCode"
        >
          <SiLeetcode size={16} />
        </a>
      </div>

      {/* Right sidebar - email */}
      <div className="hidden md:flex fixed bottom-0 right-8 z-40 flex-col items-center gap-5 after:content-[''] after:w-[1px] after:h-24 after:bg-slate">
        <a
          href={`mailto:${personalInfo.email}`}
          className="text-slate hover:text-cyan transition-all text-xs font-mono tracking-widest"
          style={{ writingMode: "vertical-rl" }}
        >
          {personalInfo.email}
        </a>
      </div>
    </>
  );
}
