import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { personalInfo } from "../data/portfolio";
import { FiGithub, FiLinkedin, FiExternalLink } from "react-icons/fi";

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const fullText = personalInfo.tagline;

  const containerRef = useRef(null);
  const greetingRef = useRef(null);
  const nameRef = useRef(null);
  const taglineRef = useRef(null);
  const descRef = useRef(null);
  const buttonsRef = useRef(null);
  const socialsRef = useRef(null);

  // Staggered entrance animation
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(
      greetingRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
    )
      .fromTo(
        nameRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        "-=0.2"
      )
      .fromTo(
        taglineRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
        "-=0.2"
      )
      .fromTo(
        descRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
        "-=0.1"
      )
      .fromTo(
        buttonsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
        "-=0.1"
      )
      .fromTo(
        socialsRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" },
        "-=0.1"
      );
  }, []);

  // Typing animation (starts after entrance)
  useEffect(() => {
    const startDelay = setTimeout(() => {
      let index = 0;
      const timer = setInterval(() => {
        if (index <= fullText.length) {
          setDisplayText(fullText.slice(0, index));
          index++;
        } else {
          clearInterval(timer);
        }
      }, 40);
      return () => clearInterval(timer);
    }, 1200);

    return () => clearTimeout(startDelay);
  }, []);

  useEffect(() => {
    const cursor = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(cursor);
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden"
    >
      {/* Background gradient orb */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-cyan/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/6 w-[300px] h-[300px] bg-cyan/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl w-full relative z-10">
        {/* Terminal-style greeting */}
        <p
          ref={greetingRef}
          className="text-cyan font-mono text-sm md:text-base mb-4 opacity-0"
        >
          {">"} Hi, my name is
        </p>

        {/* Name */}
        <h1
          ref={nameRef}
          className="text-4xl sm:text-5xl md:text-7xl font-bold mb-2 tracking-tight opacity-0 bg-gradient-to-r from-white via-white-bright to-slate-light bg-clip-text text-transparent"
        >
          {personalInfo.name}
        </h1>

        {/* Typing tagline */}
        <h2
          ref={taglineRef}
          className="text-2xl sm:text-3xl md:text-5xl font-bold text-slate/70 mb-6 opacity-0"
        >
          {displayText}
          <span
            className={`inline-block w-[3px] h-[1em] bg-cyan ml-1 align-middle ${
              showCursor ? "opacity-100" : "opacity-0"
            }`}
          />
        </h2>

        {/* Short description */}
        <p
          ref={descRef}
          className="text-slate/80 max-w-xl text-base md:text-lg leading-relaxed mb-8 opacity-0"
        >
          I build scalable systems and full-stack products. Currently
          engineering data pipelines and backend services at{" "}
          <span className="text-cyan font-medium">Nielsen</span>, working with Spark,
          Airflow, and microservices at scale.
        </p>

        {/* CTA buttons */}
        <div ref={buttonsRef} className="flex flex-wrap gap-4 mb-12 opacity-0">
          <a
            href="#projects"
            className="border border-cyan text-cyan px-6 py-3 rounded hover:bg-cyan/10 transition-all text-sm font-mono hover:shadow-[0_0_25px_rgba(100,255,218,0.2)] active:scale-95"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="bg-cyan text-navy font-semibold px-6 py-3 rounded hover:bg-cyan-dark transition-all text-sm font-mono hover:shadow-[0_0_25px_rgba(100,255,218,0.3)] active:scale-95"
          >
            Get In Touch
          </a>
        </div>

        {/* Social links */}
        <div ref={socialsRef} className="flex items-center gap-6 opacity-0">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate hover:text-cyan transition-all text-xl hover:-translate-y-1"
            aria-label="GitHub"
          >
            <FiGithub />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate hover:text-cyan transition-all text-xl hover:-translate-y-1"
            aria-label="LinkedIn"
          >
            <FiLinkedin />
          </a>
          <a
            href={personalInfo.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate hover:text-cyan transition-all text-xl hover:-translate-y-1"
            aria-label="LeetCode"
          >
            <FiExternalLink />
          </a>
        </div>
      </div>
    </section>
  );
}
