import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    // Disable on touch devices
    if ("ontouchstart" in window) return;

    const cursor = cursorRef.current;
    const trail = trailRef.current;
    if (!cursor || !trail) return;

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
      trail.style.transform = `translate(${mouseX - 16}px, ${mouseY - 16}px)`;
    };

    const handleMouseEnterLink = () => {
      trail.style.backgroundColor = "rgba(100, 255, 218, 0.15)";
      trail.style.borderColor = "#64ffda";
      cursor.style.backgroundColor = "#ffffff";
    };

    const handleMouseLeaveLink = () => {
      trail.style.backgroundColor = "transparent";
      trail.style.borderColor = "rgba(100, 255, 218, 0.5)";
      cursor.style.backgroundColor = "#64ffda";
    };

    document.addEventListener("mousemove", handleMouseMove);

    // Add hover effect on interactive elements
    const interactives = document.querySelectorAll("a, button");
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnterLink);
      el.addEventListener("mouseleave", handleMouseLeaveLink);
    });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnterLink);
        el.removeEventListener("mouseleave", handleMouseLeaveLink);
      });
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== "undefined" && "ontouchstart" in window) {
    return null;
  }

  return (
    <>
      {/* Small dot */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-cyan rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
        style={{ transition: "background-color 0.2s ease" }}
      />
      {/* Larger trailing ring */}
      <div
        ref={trailRef}
        className="fixed top-0 left-0 w-8 h-8 border border-cyan/50 rounded-full pointer-events-none z-[9998] hidden md:block"
        style={{ transition: "background-color 0.2s ease, border-color 0.2s ease" }}
      />
    </>
  );
}
