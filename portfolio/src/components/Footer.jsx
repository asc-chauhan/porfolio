import { personalInfo } from "../data/portfolio";
import { FiGithub, FiLinkedin, FiExternalLink } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-navy-lighter">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
        {/* Social icons (mobile) */}
        <div className="flex items-center gap-6 md:hidden">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate hover:text-cyan transition-colors"
            aria-label="GitHub"
          >
            <FiGithub size={18} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate hover:text-cyan transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href={personalInfo.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate hover:text-cyan transition-colors"
            aria-label="LeetCode"
          >
            <FiExternalLink size={18} />
          </a>
        </div>

        <p className="text-slate text-xs font-mono text-center">
          Built by Anshul Singh Chauhan
        </p>
      </div>
    </footer>
  );
}
