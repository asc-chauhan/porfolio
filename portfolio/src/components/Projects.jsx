import { useEffect, useRef, useState } from "react";
import VanillaTilt from "vanilla-tilt";
import { projects } from "../data/portfolio";
import { ecommerceArch, resumeLensArch } from "../data/architectures";
import { useScrollFadeIn } from "../hooks/useScrollAnimation";
import { FiGithub, FiExternalLink, FiCode } from "react-icons/fi";
import ArchDiagram from "./ArchDiagram";
import CodeSnippet from "./CodeSnippet";

const projectArchMap = {
  "Full-Stack eCommerce Platform": ecommerceArch,
  "ResumeLens – AI Resume Analyzer": resumeLensArch,
};

function TiltCard({ children, className }) {
  const tiltRef = useRef(null);

  useEffect(() => {
    const el = tiltRef.current;
    if (!el) return;

    // Only apply tilt on non-touch devices
    if ("ontouchstart" in window) return;

    VanillaTilt.init(el, {
      max: 5,
      speed: 400,
      glare: true,
      "max-glare": 0.1,
      scale: 1.02,
    });

    return () => el.vanillaTilt?.destroy();
  }, []);

  return (
    <div ref={tiltRef} className={className}>
      {children}
    </div>
  );
}

function FeaturedProject({ project, index }) {
  const ref = useScrollFadeIn({ delay: index * 0.15 });
  const [showCode, setShowCode] = useState(false);

  return (
    <div ref={ref}>
      <TiltCard className="bg-navy-light border border-navy-lighter rounded-xl p-6 md:p-8 hover:border-cyan/30 transition-all hover:shadow-[0_0_40px_rgba(100,255,218,0.07)] group">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-cyan font-mono text-xs mb-2">Featured Project</p>
            <h3 className="text-xl md:text-2xl font-bold text-white-bright group-hover:text-cyan transition-colors">
              {project.title}
            </h3>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowCode(!showCode)}
              className={`transition-colors ${showCode ? "text-cyan" : "text-slate hover:text-cyan"}`}
              aria-label="View Code"
              title="View Code"
            >
              <FiCode size={20} />
            </button>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate hover:text-cyan transition-colors"
                aria-label="GitHub"
              >
                <FiGithub size={20} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate hover:text-cyan transition-colors"
                aria-label="Live Demo"
              >
                <FiExternalLink size={20} />
              </a>
            )}
          </div>
        </div>

        {/* Screenshot placeholder */}
        {project.image ? (
          <div className="mb-5 rounded-lg overflow-hidden border border-navy-lighter">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover object-top opacity-80 group-hover:opacity-100 transition-opacity"
            />
          </div>
        ) : (
          <div className="mb-5 rounded-lg overflow-hidden border border-navy-lighter bg-navy h-32 flex items-center justify-center">
            <span className="text-slate text-xs font-mono">
              [ screenshot coming soon ]
            </span>
          </div>
        )}

        {/* Architecture diagram */}
        {projectArchMap[project.title] && (
          <div className="mb-5 p-3 rounded-lg border border-navy-lighter bg-navy/50">
            <p className="text-cyan font-mono text-[10px] uppercase tracking-wider mb-2 opacity-70">
              // architecture
            </p>
            <ArchDiagram
              nodes={projectArchMap[project.title].nodes}
              edges={projectArchMap[project.title].edges}
              width={projectArchMap[project.title].width}
              height={projectArchMap[project.title].height}
            />
          </div>
        )}

        {/* Description */}
        <p className="text-slate text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Highlights */}
        {project.highlights && (
          <ul className="space-y-2 mb-6">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex gap-2 text-slate text-xs leading-relaxed">
                <span className="text-cyan flex-shrink-0">▹</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs font-mono text-cyan/80 bg-cyan/5 border border-cyan/20 px-2 py-1 rounded"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Extra links */}
        {project.github2 && (
          <div className="mt-4 pt-4 border-t border-navy-lighter">
            <a
              href={project.github2}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate hover:text-cyan font-mono transition-colors"
            >
              Frontend Repo →
            </a>
          </div>
        )}

        {/* Code snippet */}
        <CodeSnippet
          projectTitle={project.title}
          isVisible={showCode}
          onClose={() => setShowCode(false)}
        />
      </TiltCard>
    </div>
  );
}

function SmallProject({ project }) {
  return (
    <TiltCard className="bg-navy-light border border-navy-lighter rounded-lg p-5 hover:border-cyan/30 transition-all group h-full">
      {project.image && (
        <div className="mb-3 rounded-md overflow-hidden border border-navy-lighter -mx-1 -mt-1">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-28 object-cover object-top opacity-70 group-hover:opacity-100 transition-opacity"
          />
        </div>
      )}
      <div className="flex items-start justify-between mb-3">
        <h4 className="text-white-bright font-semibold group-hover:text-cyan transition-colors">
          {project.title}
        </h4>
        <div className="flex gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate hover:text-cyan transition-colors"
              aria-label="GitHub"
            >
              <FiGithub size={16} />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate hover:text-cyan transition-colors"
              aria-label="Live"
            >
              <FiExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
      <p className="text-slate text-xs leading-relaxed mb-4">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {project.tech.map((t) => (
          <span key={t} className="text-[10px] font-mono text-slate-light">
            {t}
          </span>
        ))}
      </div>
    </TiltCard>
  );
}

export default function Projects() {
  const sectionRef = useScrollFadeIn();
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 px-6">
      <div ref={sectionRef} className="max-w-4xl mx-auto">
        {/* Section heading */}
        <h2 className="flex items-center gap-4 text-2xl md:text-3xl font-bold text-white-bright mb-12">
          <span className="text-cyan font-mono text-lg md:text-xl font-normal">03.</span>
          Things I've Built
          <span className="hidden sm:block h-[1px] bg-navy-lighter flex-grow ml-4" />
        </h2>

        {/* Featured projects - bento style */}
        <div className="grid gap-8 mb-16">
          {featured.map((project, i) => (
            <FeaturedProject key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Other projects */}
        {others.length > 0 && (
          <>
            <h3 className="text-center text-xl text-white-bright font-semibold mb-8">
              Other Noteworthy Projects
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {others.map((project) => (
                <SmallProject key={project.title} project={project} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
