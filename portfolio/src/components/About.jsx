import { useEffect, useRef, useState } from "react";
import { about } from "../data/portfolio";
import { useScrollFadeIn } from "../hooks/useScrollAnimation";

function AnimatedCounter({ target, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 17, suffix: "", label: "International markets in production" },
  { value: 10, suffix: "+", label: "JPA entities · normalised schema" },
  { value: 8, suffix: ".03", label: "Undergrad GPA · BITS Pilani" },
  { value: 1, suffix: ".5+", label: "Years shipping production code" },
];

export default function About() {
  const sectionRef = useScrollFadeIn();

  return (
    <section id="about" className="py-24 px-6">
      <div ref={sectionRef} className="max-w-4xl mx-auto">
        {/* Section heading */}
        <h2 className="flex items-center gap-4 text-2xl md:text-3xl font-bold text-white-bright mb-12">
          <span className="text-cyan font-mono text-lg md:text-xl font-normal">01.</span>
          About Me
          <span className="hidden sm:block h-[1px] bg-navy-lighter flex-grow ml-4" />
        </h2>

        {/* Bio */}
        <div className="grid md:grid-cols-3 gap-10 mb-16">
          <div className="md:col-span-2 space-y-4">
            <p className="text-slate leading-relaxed">{about.bio}</p>
            <p className="text-slate leading-relaxed">{about.bio2}</p>
          </div>

          {/* Highlight cards */}
          <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
            {about.highlights.map((item) => (
              <div
                key={item.label}
                className="bg-navy-light border border-navy-lighter rounded-lg p-4 hover:border-cyan/30 transition-colors"
              >
                <p className="text-cyan text-xs font-mono uppercase tracking-wider mb-1">
                  {item.label}
                </p>
                <p className="text-white-bright text-sm font-semibold">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* At a Glance — animated counters */}
        <div className="border border-navy-lighter rounded-xl p-6 md:p-8 bg-navy-light/50">
          <p className="text-cyan font-mono text-xs uppercase tracking-wider mb-6">
            // At a Glance
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-white-bright mb-1">
                  <AnimatedCounter target={stat.value} />
                  {stat.suffix}
                </p>
                <p className="text-slate text-xs leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
