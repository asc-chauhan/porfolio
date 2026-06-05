export default function SectionDivider() {
  return (
    <div className="w-full py-8 flex items-center justify-center overflow-hidden">
      <svg
        width="100%"
        height="40"
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="max-w-4xl mx-auto opacity-30"
      >
        {/* Circuit line pattern */}
        <line x1="0" y1="20" x2="200" y2="20" stroke="#64ffda" strokeWidth="1" />
        <circle cx="200" cy="20" r="3" fill="#64ffda" />
        <line x1="200" y1="20" x2="250" y2="8" stroke="#64ffda" strokeWidth="1" />
        <line x1="250" y1="8" x2="400" y2="8" stroke="#64ffda" strokeWidth="1" />
        <circle cx="400" cy="8" r="3" fill="#64ffda" />
        <line x1="400" y1="8" x2="450" y2="20" stroke="#64ffda" strokeWidth="1" />
        <line x1="450" y1="20" x2="550" y2="20" stroke="#64ffda" strokeWidth="1" />
        <circle cx="550" cy="20" r="4" fill="none" stroke="#64ffda" strokeWidth="1.5" />
        <line x1="554" y1="20" x2="650" y2="20" stroke="#64ffda" strokeWidth="1" />
        <line x1="650" y1="20" x2="700" y2="32" stroke="#64ffda" strokeWidth="1" />
        <line x1="700" y1="32" x2="850" y2="32" stroke="#64ffda" strokeWidth="1" />
        <circle cx="850" cy="32" r="3" fill="#64ffda" />
        <line x1="850" y1="32" x2="900" y2="20" stroke="#64ffda" strokeWidth="1" />
        <line x1="900" y1="20" x2="1000" y2="20" stroke="#64ffda" strokeWidth="1" />
        <circle cx="1000" cy="20" r="3" fill="#64ffda" />
        <line x1="1000" y1="20" x2="1200" y2="20" stroke="#64ffda" strokeWidth="1" />
      </svg>
    </div>
  );
}
