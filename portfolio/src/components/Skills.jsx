import { useRef } from "react";
import { skills } from "../data/portfolio";
import { useScrollFadeIn, useStaggerChildren } from "../hooks/useScrollAnimation";

function SkillMarquee({ items, direction = "left", speed = 30 }) {
  const doubled = [...items, ...items]; // duplicate for seamless loop

  return (
    <div className="overflow-hidden relative">
      <div
        className={`flex gap-4 whitespace-nowrap ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            className="inline-flex items-center text-sm text-slate-light bg-navy-light border border-navy-lighter px-4 py-2 rounded-full hover:border-cyan/40 hover:text-cyan transition-colors cursor-default flex-shrink-0"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useScrollFadeIn();
  const gridRef = useRef(null);
  useStaggerChildren(gridRef, ".stagger-child");

  const allSkills = Object.entries(skills);

  return (
    <section id="skills" className="py-24 px-6">
      <div ref={sectionRef} className="max-w-4xl mx-auto">
        {/* Section heading */}
        <h2 className="flex items-center gap-4 text-2xl md:text-3xl font-bold text-white-bright mb-12">
          <span className="text-cyan font-mono text-lg md:text-xl font-normal">04.</span>
          Skills & Technologies
          <span className="hidden sm:block h-[1px] bg-navy-lighter flex-grow ml-4" />
        </h2>

        {/* Flowing marquee rows */}
        <div className="space-y-5 mb-12">
          {allSkills.map(([category, items], i) => (
            <div key={category}>
              <p className="text-cyan font-mono text-xs mb-2 uppercase tracking-wider opacity-70">
                // {category}
              </p>
              <SkillMarquee
                items={items}
                direction={i % 2 === 0 ? "left" : "right"}
                speed={25 + i * 5}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
