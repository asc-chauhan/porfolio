import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "../data/portfolio";
import { nielsenArch, texasArch } from "../data/architectures";
import { useScrollFadeIn } from "../hooks/useScrollAnimation";
import ArchDiagram from "./ArchDiagram";

gsap.registerPlugin(ScrollTrigger);

const expArchMap = {
  Nielsen: nielsenArch,
  "Texas Instruments": texasArch,
};

function TimelineItem({ exp, index, isLast }) {
  const itemRef = useRef(null);

  useEffect(() => {
    const el = itemRef.current;
    if (!el) return;

    gsap.fromTo(
      el,
      {
        opacity: 0,
        x: index % 2 === 0 ? -40 : 40,
      },
      {
        opacity: 1,
        x: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
  }, [index]);

  return (
    <div ref={itemRef} className="relative pl-8 md:pl-12 pb-12 opacity-0">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[11px] md:left-[19px] top-8 bottom-0 w-[2px] bg-navy-lighter" />
      )}

      {/* Timeline dot */}
      <div className="absolute left-0 md:left-2 top-1.5 w-6 h-6 rounded-full border-2 border-cyan bg-navy flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-cyan" />
      </div>

      {/* Content card */}
      <div className="bg-navy-light border border-navy-lighter rounded-lg p-5 md:p-6 hover:border-cyan/20 transition-colors">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
          <h3 className="text-lg text-white-bright font-semibold">
            {exp.role}{" "}
            <span className="text-cyan">@ {exp.company}</span>
          </h3>
          <div className="flex items-center gap-2">
            {exp.period.includes("Present") && (
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
              </span>
            )}
            <span className="text-slate text-xs font-mono">{exp.period}</span>
          </div>
        </div>
        <p className="text-slate text-xs mb-4">{exp.location}</p>

        {/* Points */}
        <ul className="space-y-3 mb-5">
          {exp.points.map((point, i) => (
            <li key={i} className="flex gap-3 text-slate text-sm leading-relaxed">
              <span className="text-cyan mt-0.5 flex-shrink-0">▹</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {exp.tech.map((t) => (
            <span
              key={t}
              className="text-xs font-mono text-cyan bg-cyan/5 border border-cyan/20 px-2 py-1 rounded"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Architecture diagram */}
        {expArchMap[exp.company] && (
          <div className="mt-5 p-3 rounded-lg border border-navy-lighter bg-navy/50">
            <p className="text-cyan font-mono text-[10px] uppercase tracking-wider mb-2 opacity-70">
              // system architecture
            </p>
            <ArchDiagram
              nodes={expArchMap[exp.company].nodes}
              edges={expArchMap[exp.company].edges}
              width={expArchMap[exp.company].width}
              height={expArchMap[exp.company].height}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Experience() {
  const sectionRef = useScrollFadeIn();

  return (
    <section id="experience" className="py-24 px-6">
      <div ref={sectionRef} className="max-w-4xl mx-auto">
        {/* Section heading */}
        <h2 className="flex items-center gap-4 text-2xl md:text-3xl font-bold text-white-bright mb-12">
          <span className="text-cyan font-mono text-lg md:text-xl font-normal">02.</span>
          Where I've Worked
          <span className="hidden sm:block h-[1px] bg-navy-lighter flex-grow ml-4" />
        </h2>

        {/* Timeline */}
        <div className="relative">
          {experience.map((exp, i) => (
            <TimelineItem
              key={exp.company}
              exp={exp}
              index={i}
              isLast={i === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
